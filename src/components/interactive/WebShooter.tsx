import * as THREE from 'three';

/**
 * Three.js Web-Shooter 3D filament & wrist emission controller.
 * Always originates from the actual right wrist web-shooter bone world position
 * and attaches cleanly to a fixed destination anchor during each swing.
 */
export class WebShooterSystem {
  public readonly group: THREE.Group;
  private strandMesh: THREE.Mesh;
  private strandGeo: THREE.CylinderGeometry;
  private strandMat: THREE.MeshStandardMaterial;
  private sagLineGeo: THREE.BufferGeometry;
  private sagLineMat: THREE.LineBasicMaterial;
  private sagLine: THREE.Line;
  private wristFlash: THREE.Mesh;
  private anchorRing: THREE.Mesh;
  private readonly segments = 18;
  private readonly upVec = new THREE.Vector3(0, 1, 0);
  private readonly dirVec = new THREE.Vector3();
  private readonly midVec = new THREE.Vector3();
  private readonly quat = new THREE.Quaternion();
  private thicknessScale = 1;
  private lastOrigin = new THREE.Vector3();
  private lastTarget = new THREE.Vector3();
  private lastLength = 0;

  constructor(scene: THREE.Scene, thicknessScale = 1) {
    this.thicknessScale = thicknessScale;
    this.group = new THREE.Group();
    this.group.visible = false;

    // 3D web filament cylinder (visible at all DPIs unlike 1px WebGL lines)
    this.strandGeo = new THREE.CylinderGeometry(0.011, 0.015, 1, 8, 1);
    this.strandMat = new THREE.MeshStandardMaterial({
      color: 0xf4f8ff,
      emissive: 0xbcd8ff,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.05,
      transparent: true,
      opacity: 0.94,
    });
    this.strandMesh = new THREE.Mesh(this.strandGeo, this.strandMat);
    this.strandMesh.frustumCulled = false;
    this.group.add(this.strandMesh);

    // Subtle secondary sagged highlight thread when slack
    this.sagLineGeo = new THREE.BufferGeometry();
    const positions = new Float32Array((this.segments + 1) * 3);
    this.sagLineGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.sagLineMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
    });
    this.sagLine = new THREE.Line(this.sagLineGeo, this.sagLineMat);
    this.sagLine.frustumCulled = false;
    this.group.add(this.sagLine);

    // Small wrist emission flash
    const flashGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
    });
    this.wristFlash = new THREE.Mesh(flashGeo, flashMat);
    this.group.add(this.wristFlash);

    // Clean destination anchor indicator
    const anchorGeo = new THREE.RingGeometry(0.07, 0.115, 24);
    const anchorMat = new THREE.MeshBasicMaterial({
      color: 0xf4f8ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    this.anchorRing = new THREE.Mesh(anchorGeo, anchorMat);
    this.group.add(this.anchorRing);

    scene.add(this.group);
  }

  /**
   * Updates the 3D web filament between wrist origin and destination anchor.
   */
  public update(
    originWorld: THREE.Vector3,
    targetWorld: THREE.Vector3,
    extendProgress: number,
    tautness: number,
    opacity = 0.94
  ) {
    this.group.visible = opacity > 0.01 && extendProgress > 0.01;
    if (!this.group.visible) return;

    const ext = Math.min(1, Math.max(0, extendProgress));
    const tip = new THREE.Vector3().lerpVectors(originWorld, targetWorld, ext);

    this.dirVec.subVectors(tip, originWorld);
    const length = this.dirVec.length();
    if (length < 0.005) {
      this.group.visible = false;
      return;
    }

    // Orient & stretch 3D cylinder filament from wrist to tip
    this.lastOrigin.copy(originWorld);
    this.lastTarget.copy(tip);
    this.lastLength = length;

    this.midVec.addVectors(originWorld, tip).multiplyScalar(0.5);
    this.strandMesh.position.copy(this.midVec);
    this.quat.setFromUnitVectors(this.upVec, this.dirVec.clone().normalize());
    this.strandMesh.quaternion.copy(this.quat);
    const thickness = (0.85 + tautness * 0.35) * this.thicknessScale;
    this.strandMesh.scale.set(thickness, length, thickness);
    this.strandMat.opacity = opacity;
    this.strandMat.emissiveIntensity = 0.42 + tautness * 0.45;

    // Secondary sagged thread (visible during launch/release slack)
    const sagAmount = (1 - tautness) * 0.16;
    const posAttr = this.sagLineGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i <= this.segments; i++) {
      const t = i / this.segments;
      const p = new THREE.Vector3().lerpVectors(originWorld, tip, t);
      p.y -= Math.sin(t * Math.PI) * sagAmount;
      posAttr.setXYZ(i, p.x, p.y, p.z);
    }
    posAttr.needsUpdate = true;
    this.sagLineMat.opacity = opacity * (1 - tautness * 0.55);

    this.wristFlash.position.copy(originWorld);
    const flashScale = (ext < 0.35 ? 1.35 : 0.65) * this.thicknessScale;
    this.wristFlash.scale.setScalar(flashScale);
    (this.wristFlash.material as THREE.MeshBasicMaterial).opacity = opacity * 0.9;

    this.anchorRing.visible = ext >= 0.9;
    this.anchorRing.position.copy(targetWorld);
    this.anchorRing.scale.setScalar(this.thicknessScale);
    this.anchorRing.lookAt(originWorld);
    (this.anchorRing.material as THREE.MeshBasicMaterial).opacity = opacity * 0.95;
  }

  public getDebugState() {
    return {
      visible: this.group.visible,
      anchorRingVisible: this.group.visible && this.anchorRing.visible,
      startPos: this.lastOrigin.clone(),
      endPos: this.lastTarget.clone(),
      length: this.lastLength,
    };
  }

  public hide() {
    this.group.visible = false;
    this.lastLength = 0;
  }

  public dispose() {
    this.strandGeo.dispose();
    this.strandMat.dispose();
    this.sagLineGeo.dispose();
    this.sagLineMat.dispose();
    this.wristFlash.geometry.dispose();
    (this.wristFlash.material as THREE.Material).dispose();
    this.anchorRing.geometry.dispose();
    (this.anchorRing.material as THREE.Material).dispose();
    this.group.removeFromParent();
  }
}
