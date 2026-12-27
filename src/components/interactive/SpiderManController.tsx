import React, { useEffect, useRef, useImperativeHandle, forwardRef, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { SpiderAnimationClip, SpiderMotionPhase, SPIDER_CLIPS, SPIDER_MODELS } from '../../types/spider';
import { WebShooterSystem } from './WebShooter';
import { PendulumSwingEngine, STUDIO_ANCHORS, StudioAnchorId, SwingTelemetry } from './swingPhysics';
import {
  configureSpiderRenderer,
  LightingPreset,
  refineSpiderMaterials,
  setupSpiderLighting,
  StudioRig,
} from './spiderLighting';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type StudioCameraView = 'front' | 'threeQuarter' | 'side' | 'back' | 'rightHand' | 'reset';

export interface StudioTelemetry extends SwingTelemetry {
  wristPos: THREE.Vector3;
  webVisible: boolean;
  webStartPos: THREE.Vector3;
}

export interface SpiderManControllerHandle {
  playClip: (clip: SpiderAnimationClip) => void;
  triggerWebShootTest: (anchorId?: StudioAnchorId) => void;
  triggerJumpAndLandTest: () => void;
  triggerSwingSequenceTest: (anchorId?: StudioAnchorId) => void;
  startSwingPhase: (anchorId?: StudioAnchorId) => void;
  releaseWebPhase: () => void;
  triggerLanding: () => void;
  setCameraView: (view: StudioCameraView) => void;
  resetCharacter: () => void;
}

interface SpiderManControllerProps {
  modelUrl?: string;
  rightWristBones?: string[];
  leftWristBones?: string[];
  modelScale?: number;
  activeClip?: SpiderAnimationClip;
  isPlaying?: boolean;
  playbackSpeed?: number;
  backgroundColor?: string;
  lightingPreset?: LightingPreset;
  activeAnchor?: StudioAnchorId;
  showDebugMarkers?: boolean;
  enableOrbit?: boolean;
  className?: string;
  onModelLoaded?: (info: { clips: string[]; boneCount: number; meshCount: number }) => void;
  onPhaseChange?: (phase: SpiderMotionPhase) => void;
  onClipChange?: (clip: SpiderAnimationClip) => void;
  onProgress?: (progress: number, time: number, duration: number) => void;
  onTelemetry?: (telemetry: StudioTelemetry) => void;
  onError?: (err: string) => void;
}

interface SequenceState {
  type: 'webshoot' | 'jump' | 'swing';
  elapsed: number;
  duration: number;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  anchorPos: THREE.Vector3;
  stageClip: string;
}

const PROGRESS_UPDATE_INTERVAL_MS = 100; // ~10 updates/sec
const TELEMETRY_UPDATE_INTERVAL_MS = 120; // ~8.3 updates/sec (within 5-10 Hz)

export const SpiderManController = forwardRef<SpiderManControllerHandle, SpiderManControllerProps>(
  (
    {
      modelUrl = SPIDER_MODELS.ffh.url,
      rightWristBones = SPIDER_MODELS.ffh.rightWristBones,
      leftWristBones = SPIDER_MODELS.ffh.leftWristBones,
      modelScale = SPIDER_MODELS.ffh.studioScale,
      activeClip = 'Idle',
      isPlaying = true,
      playbackSpeed = 1,
      backgroundColor = '#080D18',
      lightingPreset = 'studio',
      activeAnchor = 'B',
      showDebugMarkers = false,
      enableOrbit = true,
      className = 'w-full h-full',
      onModelLoaded,
      onPhaseChange,
      onClipChange,
      onProgress,
      onTelemetry,
      onError,
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement | null>(null);
    const onProgressRef = useRef(onProgress);
    onProgressRef.current = onProgress;
    const onTelemetryRef = useRef(onTelemetry);
    onTelemetryRef.current = onTelemetry;
    const onModelLoadedRef = useRef(onModelLoaded);
    onModelLoadedRef.current = onModelLoaded;
    const onPhaseChangeRef = useRef(onPhaseChange);
    onPhaseChangeRef.current = onPhaseChange;
    const onErrorRef = useRef(onError);
    onErrorRef.current = onError;
    const lastProgressEmitAtRef = useRef<number>(0);
    const lastTelemetryEmitAtRef = useRef<number>(0);

    const stateRef = useRef<{
      scene?: THREE.Scene;
      camera?: THREE.PerspectiveCamera;
      renderer?: THREE.WebGLRenderer;
      controls?: OrbitControls;
      studioRig?: StudioRig;
      mixer?: THREE.AnimationMixer;
      actions: Record<string, THREE.AnimationAction>;
      currentAction?: THREE.AnimationAction;
      pathRoot?: THREE.Group;
      orientRoot?: THREE.Group;
      modelRoot?: THREE.Object3D;
      rightWristBone?: THREE.Object3D;
      leftWristBone?: THREE.Object3D;
      webShooter?: WebShooterSystem;
      wristMarker?: THREE.Mesh;
      anchorMeshes: Record<StudioAnchorId, THREE.Mesh | undefined>;
      trajectoryLine?: THREE.Line;
      sequence?: SequenceState | null;
      pendulum?: PendulumSwingEngine | null;
      isPlaying: boolean;
      speed: number;
      activeAnchor: StudioAnchorId;
      showDebugMarkers: boolean;
      isVisible: boolean;
      pendingCommand?: (() => void) | null;
    }>({
      actions: {},
      anchorMeshes: { A: undefined, B: undefined, C: undefined },
      isPlaying,
      speed: playbackSpeed,
      activeAnchor,
      showDebugMarkers,
      isVisible: true,
    });

    stateRef.current.isPlaying = isPlaying;
    stateRef.current.speed = playbackSpeed;
    stateRef.current.activeAnchor = activeAnchor;
    stateRef.current.showDebugMarkers = showDebugMarkers;

    const onClipChangeRef = useRef(onClipChange);
    onClipChangeRef.current = onClipChange;

    const playClipInternal = useCallback((clipName: SpiderAnimationClip, fadeDuration = 0.22) => {
      const st = stateRef.current;
      const next = st.actions[clipName];
      if (!next) return;

      const meta = SPIDER_CLIPS.find((c) => c.name === clipName);
      const isLoop = meta ? meta.loop : true;

      next.reset();
      next.setLoop(isLoop ? THREE.LoopRepeat : THREE.LoopOnce, isLoop ? Infinity : 1);
      next.clampWhenFinished = !isLoop;
      next.enabled = true;

      if (st.currentAction && st.currentAction !== next) {
        st.currentAction.crossFadeTo(next, fadeDuration, true);
      }
      next.play();
      st.currentAction = next;
      onClipChangeRef.current?.(clipName);
      const dur = next.getClip().duration || 1;
      lastProgressEmitAtRef.current = performance.now();
      lastTelemetryEmitAtRef.current = 0;
      onProgressRef.current?.(0, 0, dur);
    }, []);

    const resetInternal = () => {
      const st = stateRef.current;
      st.sequence = null;
      st.pendulum = null;
      st.webShooter?.hide();
      if (st.pathRoot) {
        st.pathRoot.position.set(0, 0, 0);
      }
      if (st.orientRoot) {
        st.orientRoot.rotation.set(0, 0, 0);
      }
      if (st.controls && st.camera) {
        st.camera.position.set(0, 1.55, 4.4);
        st.controls.target.set(0, 1.15, 0);
        st.controls.update();
      }
      onPhaseChangeRef.current?.('Idle');
      lastTelemetryEmitAtRef.current = 0;
      playClipInternal('Idle');
    };

    const startSwingEngine = (
      anchorId: StudioAnchorId = stateRef.current.activeAnchor,
      startStage: 'anticipation' | 'swing' = 'anticipation'
    ) => {
      const st = stateRef.current;
      if (!st.modelRoot) {
        st.pendingCommand = () => startSwingEngine(anchorId, startStage);
        return;
      }
      st.sequence = null;
      st.webShooter?.hide();
      const anchorVec = new THREE.Vector3(...STUDIO_ANCHORS[anchorId].pos);
      const startX = anchorId === 'A' ? 0.25 : anchorId === 'C' ? -1.95 : -1.85;
      const endX = anchorId === 'A' ? -2.25 : anchorId === 'C' ? 2.15 : 1.85;
      const startPos = new THREE.Vector3(startX, 0, 0);
      const endPos = new THREE.Vector3(endX, 0, 0);

      const engine = new PendulumSwingEngine({
        startPos,
        endPos,
        anchorPos: anchorVec,
        endPose: 'Idle',
      });
      if (startStage === 'swing') {
        engine.pos.set(startX * 0.7, 1.45, 0);
        engine.vel.set(endX > startX ? 3.2 : -3.2, -0.4, 0);
        engine.stage = 'webshoot';
      }
      st.pendulum = engine;
      if (st.pathRoot) st.pathRoot.position.copy(engine.pos);
      if (st.orientRoot) st.orientRoot.rotation.set(0, engine.yaw, 0);
      lastTelemetryEmitAtRef.current = 0;
      onPhaseChangeRef.current?.(startStage === 'swing' ? 'Shooting Web' : 'Anticipation');
    };

    useImperativeHandle(ref, () => ({
      playClip: (clip) => {
        const st = stateRef.current;
        st.sequence = null;
        st.pendulum = null;
        st.webShooter?.hide();
        lastTelemetryEmitAtRef.current = 0;
        onPhaseChangeRef.current?.('Idle');
        if (!st.modelRoot) {
          st.pendingCommand = () => playClipInternal(clip);
          return;
        }
        playClipInternal(clip);
      },
      triggerWebShootTest: (anchorId = stateRef.current.activeAnchor) => {
        if (prefersReducedMotion) {
          playClipInternal('WebShoot');
          return;
        }
        const st = stateRef.current;
        if (!st.modelRoot) {
          st.pendingCommand = () => {
            const cur = stateRef.current;
            if (!cur.modelRoot) return;
            cur.pendulum = null;
            cur.webShooter?.hide();
            const anchorVec = new THREE.Vector3(...STUDIO_ANCHORS[anchorId].pos);
            if (cur.pathRoot) cur.pathRoot.position.set(0, 0, 0);
            if (cur.orientRoot) cur.orientRoot.rotation.set(0, Math.atan2(anchorVec.x, anchorVec.z) * 0.45, 0);
            cur.sequence = {
              type: 'webshoot',
              elapsed: 0,
              duration: 1.45,
              startPos: new THREE.Vector3(0, 0, 0),
              endPos: new THREE.Vector3(0, 0, 0),
              anchorPos: anchorVec,
              stageClip: '',
            };
            lastTelemetryEmitAtRef.current = 0;
            onPhaseChangeRef.current?.('Shooting Web');
          };
          return;
        }
        st.pendulum = null;
        st.webShooter?.hide();
        const anchorVec = new THREE.Vector3(...STUDIO_ANCHORS[anchorId].pos);
        if (st.pathRoot) st.pathRoot.position.set(0, 0, 0);
        if (st.orientRoot) st.orientRoot.rotation.set(0, Math.atan2(anchorVec.x, anchorVec.z) * 0.45, 0);
        st.sequence = {
          type: 'webshoot',
          elapsed: 0,
          duration: 1.45,
          startPos: new THREE.Vector3(0, 0, 0),
          endPos: new THREE.Vector3(0, 0, 0),
          anchorPos: anchorVec,
          stageClip: '',
        };
        lastTelemetryEmitAtRef.current = 0;
        onPhaseChangeRef.current?.('Shooting Web');
      },
      triggerJumpAndLandTest: () => {
        if (prefersReducedMotion) {
          playClipInternal('Jump');
          return;
        }
        const st = stateRef.current;
        if (!st.modelRoot) return;
        st.pendulum = null;
        st.webShooter?.hide();
        if (st.pathRoot) st.pathRoot.position.set(-1.3, 0, 0);
        if (st.orientRoot) st.orientRoot.rotation.set(0, Math.PI * 0.4, 0);
        st.sequence = {
          type: 'jump',
          elapsed: 0,
          duration: 2.0,
          startPos: new THREE.Vector3(-1.3, 0, 0),
          endPos: new THREE.Vector3(1.3, 0, 0),
          anchorPos: new THREE.Vector3(0, 2.2, 0),
          stageClip: '',
        };
        lastTelemetryEmitAtRef.current = 0;
        onPhaseChangeRef.current?.('Anticipation');
      },
      triggerSwingSequenceTest: (anchorId = stateRef.current.activeAnchor) => {
        if (prefersReducedMotion) {
          playClipInternal('WebSwing');
          return;
        }
        startSwingEngine(anchorId, 'anticipation');
      },
      startSwingPhase: (anchorId = stateRef.current.activeAnchor) => {
        if (prefersReducedMotion) {
          playClipInternal('WebSwing');
          return;
        }
        startSwingEngine(anchorId, 'swing');
      },
      releaseWebPhase: () => {
        const engine = stateRef.current.pendulum;
        if (!engine) return;
        if (engine.stage === 'swing' || engine.stage === 'webshoot') {
          engine.stage = 'release';
          engine.vel.y = Math.max(engine.vel.y, 2.2);
          lastTelemetryEmitAtRef.current = 0;
          onPhaseChangeRef.current?.('Release');
        }
      },
      triggerLanding: () => {
        const st = stateRef.current;
        st.pendulum = null;
        st.sequence = null;
        st.webShooter?.hide();
        if (st.pathRoot) {
          st.pathRoot.position.y = 0;
        }
        if (st.orientRoot) {
          st.orientRoot.rotation.x = 0;
          st.orientRoot.rotation.z = 0;
        }
        lastTelemetryEmitAtRef.current = 0;
        onPhaseChangeRef.current?.('Landing');
        playClipInternal('Landing', 0.08);
      },
      setCameraView: (view) => {
        const st = stateRef.current;
        if (!st.camera || !st.controls) return;
        if (view === 'rightHand') {
          const target = new THREE.Vector3(-0.38, 1.28, 0.15);
          st.controls.target.copy(target);
          st.camera.position.set(-0.62, 1.44, 1.85);
          st.controls.update();
          return;
        }
        const presets: Record<Exclude<StudioCameraView, 'rightHand'>, [number, number, number]> = {
          front: [0, 1.45, 4.1],
          threeQuarter: [2.35, 1.55, 3.35],
          side: [3.95, 1.4, 0.25],
          back: [0, 1.55, -4.0],
          reset: [0, 1.55, 4.4],
        };
        const [px, py, pz] = presets[view];
        st.camera.position.set(px, py, pz);
        st.controls.target.set(0, 1.12, 0);
        st.controls.update();
      },
      resetCharacter: resetInternal,
    }));

    // Sync activeClip prop changes
    useEffect(() => {
      if (
        stateRef.current.actions[activeClip] &&
        !stateRef.current.sequence &&
        !stateRef.current.pendulum
      ) {
        playClipInternal(activeClip);
      }
    }, [activeClip, playClipInternal]);

    // Sync activeAnchor highlight and trajectory arc preview
    useEffect(() => {
      (['A', 'B', 'C'] as StudioAnchorId[]).forEach((aid) => {
        const mesh = stateRef.current.anchorMeshes[aid];
        if (!mesh) return;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.color.setHex(aid === activeAnchor ? 0xf04452 : 0x3289d3);
        mat.opacity = aid === activeAnchor ? 0.95 : 0.45;
      });
      const traj = stateRef.current.trajectoryLine;
      if (traj) {
        const anchorVec = new THREE.Vector3(...STUDIO_ANCHORS[activeAnchor].pos);
        const posAttr = traj.geometry.getAttribute('position') as THREE.BufferAttribute;
        const L = 2.65;
        for (let i = 0; i < 32; i++) {
          const theta = THREE.MathUtils.lerp(-0.95, 0.55, i / 31);
          const x = anchorVec.x + L * Math.sin(theta);
          const y = Math.max(0.04, anchorVec.y - L * Math.cos(theta));
          posAttr.setXYZ(i, x, y, anchorVec.z);
        }
        posAttr.needsUpdate = true;
      }
    }, [activeAnchor]);

    // Sync showDebugMarkers prop changes even when paused
    useEffect(() => {
      if (stateRef.current.wristMarker) {
        stateRef.current.wristMarker.visible = showDebugMarkers;
      }
    }, [showDebugMarkers]);

    // Sync backgroundColor prop changes
    useEffect(() => {
      if (stateRef.current.scene) {
        stateRef.current.scene.background = new THREE.Color(backgroundColor);
      }
    }, [backgroundColor]);

    // Sync lightingPreset prop changes
    useEffect(() => {
      const rig = stateRef.current.studioRig;
      const scene = stateRef.current.scene;
      if (!rig || !scene) return;
      if (lightingPreset === 'dramatic') {
        rig.keyLight.intensity = 2.85;
        rig.fillLight.intensity = 0.85;
        rig.rimRed.intensity = 1.95;
        rig.rimBlue.intensity = 1.85;
        scene.environmentIntensity = 0.52;
      } else if (lightingPreset === 'studio') {
        rig.keyLight.intensity = 2.45;
        rig.fillLight.intensity = 1.35;
        rig.rimRed.intensity = 1.15;
        rig.rimBlue.intensity = 1.1;
        scene.environmentIntensity = 0.82;
      } else {
        rig.keyLight.intensity = 2.55;
        rig.fillLight.intensity = 1.15;
        rig.rimRed.intensity = 1.5;
        rig.rimBlue.intensity = 1.4;
        scene.environmentIntensity = 0.65;
      }
    }, [lightingPreset]);

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const width = container.clientWidth || 640;
      const height = container.clientHeight || 480;
      const isMobile = (window.innerWidth || width) < 768;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(backgroundColor);

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 1.55, 4.4);

      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      configureSpiderRenderer(renderer, isMobile, 1.18);
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const studioRig = setupSpiderLighting(scene, renderer, isMobile, lightingPreset);
      stateRef.current.studioRig = studioRig;

      // Ground shadow plane + subtle studio grid
      const shadowPlane = new THREE.Mesh(
        new THREE.CircleGeometry(4.5, 48),
        new THREE.ShadowMaterial({ opacity: 0.48 })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = 0.002;
      shadowPlane.receiveShadow = true;
      scene.add(shadowPlane);

      const grid = new THREE.GridHelper(8, 16, 0x293b53, 0x131e31);
      grid.position.y = 0;
      scene.add(grid);

      // Spatial Anchors A (Left), B (Center), C (Right) for swing testing
      (['A', 'B', 'C'] as StudioAnchorId[]).forEach((aid) => {
        const [ax, ay, az] = STUDIO_ANCHORS[aid].pos;
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 16, 16),
          new THREE.MeshBasicMaterial({
            color: aid === activeAnchor ? 0xf04452 : 0x3289d3,
            transparent: true,
            opacity: aid === activeAnchor ? 0.95 : 0.45,
          })
        );
        sphere.position.set(ax, ay, az);
        scene.add(sphere);
        stateRef.current.anchorMeshes[aid] = sphere;
      });

      // Visual swing trajectory preview arc
      const trajGeo = new THREE.BufferGeometry();
      const trajPts = new Float32Array(32 * 3);
      trajGeo.setAttribute('position', new THREE.BufferAttribute(trajPts, 3));
      const trajLine = new THREE.Line(
        trajGeo,
        new THREE.LineBasicMaterial({ color: 0x3289d3, transparent: true, opacity: 0.35 })
      );
      trajLine.frustumCulled = false;
      scene.add(trajLine);
      stateRef.current.trajectoryLine = trajLine;

      let controls: OrbitControls | undefined;
      if (enableOrbit) {
        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.target.set(0, 1.15, 0);
        controls.minDistance = 0.55;
        controls.maxDistance = 8.5;
        controls.maxPolarAngle = Math.PI * 0.52;
        controls.update();
      }

      const webShooter = new WebShooterSystem(scene, 1.45);
      const wristMarker = new THREE.Mesh(
        new THREE.SphereGeometry(0.038, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 })
      );
      wristMarker.visible = showDebugMarkers;
      scene.add(wristMarker);
      stateRef.current.wristMarker = wristMarker;
      stateRef.current.scene = scene;
      stateRef.current.camera = camera;
      stateRef.current.renderer = renderer;
      stateRef.current.controls = controls;
      stateRef.current.webShooter = webShooter;

      // Load rigged GLB with local Draco decoder
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('/draco/');
      const loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);

      let disposed = false;

      loader.load(
        modelUrl,
        (gltf) => {
          if (disposed) return;

          const model = gltf.scene;
          model.scale.setScalar(modelScale);
          refineSpiderMaterials(model);

          // Scene -> CharacterPathRoot -> CharacterOrientationRoot -> CharacterModel
          const pathRoot = new THREE.Group();
          pathRoot.name = 'CharacterPathRoot';
          const orientRoot = new THREE.Group();
          orientRoot.name = 'CharacterOrientationRoot';
          orientRoot.add(model);
          pathRoot.add(orientRoot);
          scene.add(pathRoot);

          stateRef.current.pathRoot = pathRoot;
          stateRef.current.orientRoot = orientRoot;
          stateRef.current.modelRoot = model;

          let boneCount = 0;
          let meshCount = 0;
          model.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              meshCount++;
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
            if ((obj as THREE.Bone).isBone) {
              boneCount++;
              if (!stateRef.current.rightWristBone && rightWristBones.includes(obj.name)) {
                stateRef.current.rightWristBone = obj;
              }
              if (!stateRef.current.leftWristBone && leftWristBones.includes(obj.name)) {
                stateRef.current.leftWristBone = obj;
              }
            }
          });

          const mixer = new THREE.AnimationMixer(model);
          stateRef.current.mixer = mixer;

          const actionsMap: Record<string, THREE.AnimationAction> = {};
          const clipNames: string[] = [];
          gltf.animations.forEach((clip) => {
            clipNames.push(clip.name);
            actionsMap[clip.name] = mixer.clipAction(clip);
          });
          stateRef.current.actions = actionsMap;

          onModelLoadedRef.current?.({ clips: clipNames, boneCount, meshCount });
          if (stateRef.current.pendingCommand) {
            const cmd = stateRef.current.pendingCommand;
            stateRef.current.pendingCommand = null;
            cmd();
          } else {
            playClipInternal(activeClip, 0.05);
          }
        },
        undefined,
        (err) => {
          if (!disposed) {
            onErrorRef.current?.(err instanceof Error ? err.message : 'Failed to load 3D model');
          }
        }
      );

      // Pause rendering when offscreen
      const io = new IntersectionObserver(
        (entries) => {
          stateRef.current.isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const timer = new THREE.Timer();
      let animId = 0;
      const wristWorld = new THREE.Vector3();
      const debugAnchorVec = new THREE.Vector3();
      const enableStudioDebug =
        import.meta.env.DEV || (typeof navigator !== 'undefined' && navigator.webdriver === true);

      const updateSequence = (dt: number, now: number) => {
        const st = stateRef.current;
        const root = st.modelRoot;
        const pathRoot = st.pathRoot;
        const orientRoot = st.orientRoot;
        if (!root || !pathRoot || !orientRoot) return;

        if (st.rightWristBone) {
          st.rightWristBone.getWorldPosition(wristWorld);
        } else {
          wristWorld.copy(pathRoot.position).add(new THREE.Vector3(0.45, 1.15, 0.25));
        }

        if (st.wristMarker) {
          st.wristMarker.visible = st.showDebugMarkers;
          st.wristMarker.position.copy(wristWorld);
        }

        const shouldEmitTelemetry =
          Boolean(onTelemetryRef.current) &&
          now - lastTelemetryEmitAtRef.current >= TELEMETRY_UPDATE_INTERVAL_MS;

        const updateStudioDebug = (stage: string, phase: string, anchorPos: THREE.Vector3) => {
          if (!enableStudioDebug) return;
          const dbg = st.webShooter?.getDebugState();
          const win = window as unknown as {
            __spiderStudioDebug?: {
              modelLoaded: boolean;
              activeAnchor: StudioAnchorId;
              stage: string;
              phase: string;
              webVisible: boolean;
              anchorRingVisible: boolean;
              webLength: number;
              anchorPos: [number, number, number];
              wristPos: [number, number, number];
            };
          };
          win.__spiderStudioDebug = {
            modelLoaded: Boolean(st.modelRoot),
            activeAnchor: st.activeAnchor,
            stage,
            phase,
            webVisible: Boolean(dbg?.visible),
            anchorRingVisible: Boolean(dbg?.anchorRingVisible),
            webLength: dbg?.length ?? 0,
            anchorPos: [anchorPos.x, anchorPos.y, anchorPos.z],
            wristPos: [wristWorld.x, wristWorld.y, wristWorld.z],
          };
        };

        // 1. Real Pendulum Physics Simulation
        if (st.pendulum) {
          const tel = st.pendulum.step(dt);
          pathRoot.position.copy(tel.characterPos);
          orientRoot.rotation.set(st.pendulum.pitch, st.pendulum.yaw, st.pendulum.roll);

          const curClipName = Object.keys(st.actions).find((k) => st.actions[k] === st.currentAction);
          if (curClipName !== tel.clip) {
            onPhaseChangeRef.current?.(tel.phase);
            playClipInternal(tel.clip, 0.12);
          }

          if (tel.webOpacity > 0.01) {
            st.webShooter?.update(wristWorld, tel.anchorPos, tel.webExtend, tel.webTautness, tel.webOpacity);
          } else {
            st.webShooter?.hide();
          }

          updateStudioDebug(tel.stage, tel.phase, tel.anchorPos);

          if (tel.stage === 'done') {
            st.pendulum = null;
            st.webShooter?.hide();
            lastTelemetryEmitAtRef.current = 0;
            onPhaseChangeRef.current?.('Idle');
          } else if (shouldEmitTelemetry) {
            lastTelemetryEmitAtRef.current = now;
            const dbg = st.webShooter?.getDebugState();
            onTelemetryRef.current?.({
              ...tel,
              wristPos: wristWorld.clone(),
              webVisible: Boolean(dbg?.visible),
              webStartPos: dbg?.visible ? dbg.startPos : wristWorld.clone(),
            });
          }
          return;
        }

        const seq = st.sequence;
        if (!seq) {
          const anchorArr = STUDIO_ANCHORS[st.activeAnchor].pos;
          debugAnchorVec.set(anchorArr[0], anchorArr[1], anchorArr[2]);
          updateStudioDebug('done', 'Idle', debugAnchorVec);
          if (shouldEmitTelemetry) {
            lastTelemetryEmitAtRef.current = now;
            const dbg = st.webShooter?.getDebugState();
            onTelemetryRef.current?.({
              stage: 'done',
              phase: 'Idle',
              clip: (Object.keys(st.actions).find((k) => st.actions[k] === st.currentAction) as SpiderAnimationClip) || 'Idle',
              ropeLength: 0,
              angleRad: 0,
              angularVelocity: 0,
              linearSpeed: 0,
              anchorPos: new THREE.Vector3(...STUDIO_ANCHORS[st.activeAnchor].pos),
              characterPos: pathRoot.position.clone(),
              destinationPos: new THREE.Vector3(0, 0, 0),
              webExtend: 0,
              webTautness: 0,
              webOpacity: 0,
              wristPos: wristWorld.clone(),
              webVisible: Boolean(dbg?.visible),
              webStartPos: dbg?.visible ? dbg.startPos : wristWorld.clone(),
            });
          }
          return;
        }

        seq.elapsed += dt;
        const t = Math.min(1, seq.elapsed / seq.duration);

        if (seq.type === 'webshoot') {
          if (seq.stageClip !== 'WebShoot') {
            seq.stageClip = 'WebShoot';
            playClipInternal('WebShoot', 0.12);
          }
          // 0..0.24 arm raises -> 0.24..0.48 filament travels to anchor -> 0.48..0.82 attached -> 0.82..1.0 release
          if (t < 0.24) {
            st.webShooter?.hide();
          } else {
            const extend = Math.min(1, (t - 0.24) / 0.24);
            const fadeOut = t > 0.82 ? 1 - (t - 0.82) / 0.18 : 1;
            st.webShooter?.update(wristWorld, seq.anchorPos, extend, 0.92, fadeOut * 0.98);
          }
          updateStudioDebug('webshoot', 'Shooting Web', seq.anchorPos);
          if (t >= 1) {
            st.sequence = null;
            st.webShooter?.hide();
            lastTelemetryEmitAtRef.current = 0;
            onPhaseChangeRef.current?.('Idle');
            playClipInternal('Idle');
          } else if (shouldEmitTelemetry) {
            lastTelemetryEmitAtRef.current = now;
            const dbg = st.webShooter?.getDebugState();
            onTelemetryRef.current?.({
              stage: 'webshoot',
              phase: 'Shooting Web',
              clip: 'WebShoot',
              ropeLength: wristWorld.distanceTo(seq.anchorPos),
              angleRad: 0,
              angularVelocity: 0,
              linearSpeed: 0,
              anchorPos: seq.anchorPos.clone(),
              characterPos: pathRoot.position.clone(),
              destinationPos: seq.anchorPos.clone(),
              webExtend: t < 0.24 ? 0 : Math.min(1, (t - 0.24) / 0.24),
              webTautness: 0.92,
              webOpacity: t < 0.24 ? 0 : 0.98,
              wristPos: wristWorld.clone(),
              webVisible: Boolean(dbg?.visible),
              webStartPos: dbg?.visible ? dbg.startPos : wristWorld.clone(),
            });
          }
        } else if (seq.type === 'jump') {
          if (t < 0.22) {
            if (seq.stageClip !== 'JumpStart') {
              seq.stageClip = 'JumpStart';
              onPhaseChangeRef.current?.('Anticipation');
              playClipInternal('JumpStart', 0.1);
            }
          } else if (t < 0.76) {
            if (seq.stageClip !== 'Jump') {
              seq.stageClip = 'Jump';
              onPhaseChangeRef.current?.('Airborne');
              playClipInternal('Jump', 0.12);
            }
            const airT = (t - 0.22) / 0.54;
            pathRoot.position.lerpVectors(seq.startPos, seq.endPos, airT);
            pathRoot.position.y = Math.sin(airT * Math.PI) * 1.45;
          } else {
            pathRoot.position.copy(seq.endPos);
            pathRoot.position.y = 0;
            if (seq.stageClip !== 'Landing') {
              seq.stageClip = 'Landing';
              onPhaseChangeRef.current?.('Landing');
              playClipInternal('Landing', 0.08);
            }
          }
          if (t >= 1) {
            st.sequence = null;
            lastTelemetryEmitAtRef.current = 0;
            onPhaseChangeRef.current?.('Idle');
            playClipInternal('Idle');
          }
        }
      };

      const animate = () => {
        animId = window.requestAnimationFrame(animate);
        timer.update();
        if (!stateRef.current.isVisible || document.hidden) {
          return;
        }
        const now = performance.now();
        const delta = Math.min(timer.getDelta(), 0.05);
        if (stateRef.current.isPlaying) {
          const scaledDelta = delta * stateRef.current.speed;
          stateRef.current.mixer?.update(scaledDelta);
          updateSequence(scaledDelta, now);

          const cur = stateRef.current.currentAction;
          if (cur && now - lastProgressEmitAtRef.current >= PROGRESS_UPDATE_INTERVAL_MS) {
            lastProgressEmitAtRef.current = now;
            const dur = cur.getClip().duration || 1;
            const t = cur.time % dur;
            onProgressRef.current?.(Math.min(1, t / dur), t, dur);
          }
        }
        controls?.update();
        renderer.render(scene, camera);
      };

      animId = window.requestAnimationFrame(animate);

      return () => {
        disposed = true;
        if (enableStudioDebug) {
          delete (window as unknown as { __spiderStudioDebug?: unknown }).__spiderStudioDebug;
        }
        window.cancelAnimationFrame(animId);
        window.removeEventListener('resize', handleResize);
        io.disconnect();
        controls?.dispose();
        studioRig.dispose();
        webShooter.dispose();
        dracoLoader.dispose();
        renderer.dispose();
        scene.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.geometry?.dispose();
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((m) => m.dispose());
            } else {
              mesh.material?.dispose();
            }
          }
        });
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [modelUrl, enableOrbit]);

    return <div ref={containerRef} className={className} aria-label="3D Spider-Man Character Viewport" />;
  }
);

SpiderManController.displayName = 'SpiderManController';
