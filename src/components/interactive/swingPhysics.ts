import * as THREE from 'three';
import { SpiderAnimationClip, SpiderMotionPhase } from '../../types/spider';

export type StudioAnchorId = 'A' | 'B' | 'C';

export const STUDIO_ANCHORS: Record<StudioAnchorId, { label: string; pos: [number, number, number] }> = {
  A: { label: 'Anchor A — Left', pos: [-1.55, 3.35, 0.25] },
  B: { label: 'Anchor B — Center', pos: [0.0, 3.55, 0.35] },
  C: { label: 'Anchor C — Right', pos: [1.55, 3.35, 0.25] },
};

export type SwingStage =
  | 'anticipation'
  | 'launch'
  | 'webshoot'
  | 'swing'
  | 'release'
  | 'landing'
  | 'done';

export interface SwingTelemetry {
  stage: SwingStage;
  phase: SpiderMotionPhase;
  clip: SpiderAnimationClip;
  ropeLength: number;
  angleRad: number;
  angularVelocity: number;
  linearSpeed: number;
  anchorPos: THREE.Vector3;
  characterPos: THREE.Vector3;
  destinationPos: THREE.Vector3;
  webExtend: number;
  webTautness: number;
  webOpacity: number;
}

export interface SwingConfig {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  anchorPos: THREE.Vector3;
  gravity?: number;
  damping?: number;
  releaseAngleRad?: number;
  groundY?: number;
  endPose?: SpiderAnimationClip;
}

/**
 * Physically coherent pendulum web-swing simulation:
 * 1. JumpStart anticipation crouch + turn toward destination
 * 2. Jump initial launch impulse
 * 3. WebShoot wrist extension & fixed-anchor attachment
 * 4. Gravity-driven pendulum arc: alpha = -(g / L) * sin(theta) - damping * omega
 * 5. SwingRelease preserving tangential momentum (v = omega * L) into ballistic flight
 * 6. Controlled Landing & recovery to Idle / target pose
 */
export class PendulumSwingEngine {
  public stage: SwingStage = 'anticipation';
  public readonly pos = new THREE.Vector3();
  public readonly vel = new THREE.Vector3();
  public readonly anchor = new THREE.Vector3();
  public readonly startPos = new THREE.Vector3();
  public readonly endPos = new THREE.Vector3();
  public readonly forwardDir = new THREE.Vector3(1, 0, 0);

  public ropeLength = 2.6;
  public angleRad = -0.65;
  public angularVelocity = 0;
  public yaw = 0;
  public pitch = 0;
  public roll = 0;
  public webExtend = 0;
  public webTautness = 0.7;
  public webOpacity = 0;
  public endPose: SpiderAnimationClip = 'Idle';

  private gravity: number;
  private damping: number;
  private releaseAngleRad: number;
  private groundY: number;
  private stageElapsed = 0;
  private targetYaw = 0;

  constructor(cfg: SwingConfig) {
    this.startPos.copy(cfg.startPos);
    this.endPos.copy(cfg.endPos);
    this.anchor.copy(cfg.anchorPos);
    this.pos.copy(cfg.startPos);
    this.gravity = cfg.gravity ?? 15.5;
    this.damping = cfg.damping ?? 0.06;
    this.releaseAngleRad = cfg.releaseAngleRad ?? 0.44;
    this.groundY = cfg.groundY ?? cfg.endPos.y;
    this.endPose = cfg.endPose ?? 'Idle';

    const horiz = new THREE.Vector3(
      this.endPos.x - this.startPos.x,
      0,
      this.endPos.z - this.startPos.z
    );
    if (horiz.lengthSq() > 0.0001) {
      this.forwardDir.copy(horiz).normalize();
    } else {
      this.forwardDir.set(1, 0, 0);
    }
    this.targetYaw = Math.atan2(this.forwardDir.x, this.forwardDir.z);
    this.yaw = this.targetYaw;
  }

  public step(dtRaw: number): SwingTelemetry {
    const dt = Math.min(Math.max(dtRaw, 0.001), 0.04);
    this.stageElapsed += dt;

    let phase: SpiderMotionPhase = 'Idle';
    let clip: SpiderAnimationClip = 'Idle';

    if (this.stage === 'anticipation') {
      phase = 'Anticipation';
      clip = 'JumpStart';
      this.yaw = THREE.MathUtils.lerp(this.yaw, this.targetYaw, Math.min(1, dt * 14));
      this.webOpacity = 0;
      this.webExtend = 0;
      if (this.stageElapsed >= 0.24) {
        this.stage = 'webshoot';
        this.stageElapsed = 0;
      }
    } else if (this.stage === 'webshoot') {
      phase = 'Shooting Web';
      clip = 'WebShoot';
      // 0..0.30s: raise arm & form wrist gesture -> 0.30..0.54s: shoot filament -> 0.54..0.68s: attach & tension
      if (this.stageElapsed < 0.3) {
        this.webExtend = 0;
        this.webOpacity = 0;
      } else {
        const launchT = Math.min(1, (this.stageElapsed - 0.3) / 0.24);
        this.webExtend = launchT;
        this.webTautness = 0.6 + 0.38 * launchT;
        this.webOpacity = 0.98;
      }

      if (this.stageElapsed >= 0.68) {
        this.stage = 'launch';
        this.stageElapsed = 0;
        this.vel.copy(this.forwardDir).multiplyScalar(2.4);
        this.vel.y = 3.2;
        this.webExtend = 1;
        this.webTautness = 0.92;
        this.webOpacity = 0.98;
      }
    } else if (this.stage === 'launch') {
      phase = 'Airborne';
      clip = 'Jump';
      this.vel.y -= this.gravity * 0.65 * dt;
      this.pos.addScaledVector(this.vel, dt);
      this.pitch = THREE.MathUtils.lerp(this.pitch, -0.14, Math.min(1, dt * 8));
      this.webExtend = 1;
      this.webTautness = 0.95;
      this.webOpacity = 0.98;
      if (this.stageElapsed >= 0.18) {
        this.stage = 'swing';
        this.stageElapsed = 0;
        this.webExtend = 1;
        this.webTautness = 1;

        // Lock rope length & compute initial pendulum angle from anchor
        const rel = new THREE.Vector3().subVectors(this.pos, this.anchor);
        this.ropeLength = THREE.MathUtils.clamp(rel.length(), 1.65, 4.6);
        const horizProj = rel.x * this.forwardDir.x + rel.z * this.forwardDir.z;
        const vertDown = Math.max(0.25, -rel.y);
        this.angleRad = THREE.MathUtils.clamp(Math.atan2(horizProj, vertDown), -1.25, -0.12);

        // Convert current linear velocity into tangential angular velocity omega = v_t / L
        const tangent = new THREE.Vector3(
          this.forwardDir.x * Math.cos(this.angleRad),
          Math.sin(this.angleRad),
          this.forwardDir.z * Math.cos(this.angleRad)
        ).normalize();
        const vTan = this.vel.dot(tangent);
        this.angularVelocity = Math.max(1.35, vTan / this.ropeLength);
      }
    } else if (this.stage === 'swing') {
      phase = 'Swinging';
      clip = 'WebSwing';
      this.webExtend = 1;
      this.webTautness = 1;
      this.webOpacity = 0.98;

      // Substep pendulum integration for smooth, stable arc
      const subSteps = 3;
      const subDt = dt / subSteps;
      for (let i = 0; i < subSteps; i++) {
        const alpha = -(this.gravity / this.ropeLength) * Math.sin(this.angleRad) - this.damping * this.angularVelocity;
        this.angularVelocity += alpha * subDt;
        // Gentle Insomniac-style downswing pump so character carries clean forward momentum
        if (this.angleRad < 0.05 && this.angularVelocity > 0) {
          this.angularVelocity += 0.85 * subDt;
        }
        this.angleRad += this.angularVelocity * subDt;
      }

      // Reconstruct world position on taut rope under fixed anchor
      const sinA = Math.sin(this.angleRad);
      const cosA = Math.cos(this.angleRad);
      this.pos.set(
        this.anchor.x + this.forwardDir.x * (this.ropeLength * sinA),
        this.anchor.y - this.ropeLength * cosA,
        this.anchor.z + this.forwardDir.z * (this.ropeLength * sinA)
      );

      // Tangential velocity vector v = omega * L
      const speed = this.angularVelocity * this.ropeLength;
      this.vel.set(
        this.forwardDir.x * cosA * speed,
        sinA * speed,
        this.forwardDir.z * cosA * speed
      );

      // Dynamic body lean & bank responding to swing velocity
      this.pitch = THREE.MathUtils.clamp(-this.angleRad * 0.42, -0.45, 0.45);
      this.roll = THREE.MathUtils.clamp(this.angularVelocity * 0.06, -0.18, 0.18);

      // Release after passing bottom of arc with upward-forward momentum
      if (this.angleRad >= this.releaseAngleRad && this.angularVelocity > 0) {
        this.stage = 'release';
        this.stageElapsed = 0;
        // Ensure upward lift on release for cinematic Insomniac arc
        this.vel.y = Math.max(this.vel.y, 2.35);
      }
    } else if (this.stage === 'release') {
      phase = 'Release';
      clip = 'SwingRelease';
      const fadeT = Math.min(1, this.stageElapsed / 0.16);
      this.webOpacity = Math.max(0, 1 - fadeT);
      this.webTautness = 0.4;

      // Ballistic momentum-preserving flight under gravity
      this.vel.y -= this.gravity * dt;
      this.pos.addScaledVector(this.vel, dt);

      // Smoothly guide horizontal landing toward destination while preserving arc
      const toEndX = this.endPos.x - this.pos.x;
      const toEndZ = this.endPos.z - this.pos.z;
      this.pos.x += toEndX * Math.min(1, dt * 3.4);
      this.pos.z += toEndZ * Math.min(1, dt * 3.4);

      this.pitch = THREE.MathUtils.lerp(this.pitch, 0.12, Math.min(1, dt * 6));
      this.roll = THREE.MathUtils.lerp(this.roll, 0, Math.min(1, dt * 8));

      if (this.pos.y <= this.groundY + 0.02 && this.vel.y <= 0) {
        this.pos.copy(this.endPos);
        this.pos.y = this.groundY;
        this.vel.set(0, 0, 0);
        this.stage = 'landing';
        this.stageElapsed = 0;
        this.webOpacity = 0;
      }
    } else if (this.stage === 'landing') {
      phase = 'Landing';
      clip = 'Landing';
      this.pos.copy(this.endPos);
      this.pitch = THREE.MathUtils.lerp(this.pitch, 0, Math.min(1, dt * 12));
      this.roll = THREE.MathUtils.lerp(this.roll, 0, Math.min(1, dt * 12));
      this.webOpacity = 0;
      if (this.stageElapsed >= 0.48) {
        this.stage = 'done';
        this.pitch = 0;
        this.roll = 0;
        phase = 'Idle';
        clip = this.endPose;
      }
    } else {
      phase = 'Idle';
      clip = this.endPose;
      this.webOpacity = 0;
    }

    return {
      stage: this.stage,
      phase,
      clip,
      ropeLength: this.ropeLength,
      angleRad: this.angleRad,
      angularVelocity: this.angularVelocity,
      linearSpeed: this.vel.length(),
      anchorPos: this.anchor.clone(),
      characterPos: this.pos.clone(),
      destinationPos: this.endPos.clone(),
      webExtend: this.webExtend,
      webTautness: this.webTautness,
      webOpacity: this.webOpacity,
    };
  }
}
