import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { SpiderAnimationClip, SPIDER_CLIPS, SPIDER_MODELS } from '../../types/spider';
import { WebShooterSystem } from './WebShooter';
import { PendulumSwingEngine } from './swingPhysics';
import {
  configureSpiderRenderer,
  refineSpiderMaterials,
  setupSpiderLighting,
} from './spiderLighting';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SpiderManSceneProps {
  targetId: string;
  targetPose: SpiderAnimationClip;
  travelMode: 'entry' | 'swing' | 'jump';
  isMinimized: boolean;
  isPaused: boolean;
  onLoaded?: () => void;
  onLandingComplete?: (targetId: string) => void;
}

interface ActiveFlight {
  mode: 'entry' | 'swing' | 'jump';
  elapsed: number;
  duration: number;
  from: THREE.Vector3;
  to: THREE.Vector3;
  anchor: THREE.Vector3;
  stageClip: string;
  endPose: SpiderAnimationClip;
}

/**
 * Single shared transparent 3D WebGL overlay for the FFH Spider-Man model.
 * Maps safe DOM element corners into 3D world space and drives web-swinging,
 * jumping, landing, sitting, pointing, greeting, and idle animations.
 */
export const SpiderManScene: React.FC<SpiderManSceneProps> = ({
  targetId,
  targetPose,
  travelMode,
  isMinimized,
  isPaused,
  onLoaded,
  onLandingComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  prefersReducedMotionRef.current = prefersReducedMotion;
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onLandingRef = useRef(onLandingComplete);
  onLandingRef.current = onLandingComplete;
  const latestPropsRef = useRef({ targetId, targetPose, travelMode });
  latestPropsRef.current = { targetId, targetPose, travelMode };
  const [sceneStatus, setSceneStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [sceneLoadProgress, setSceneLoadProgress] = useState(0);
  const [sceneLoadError, setSceneLoadError] = useState('');

  const engineRef = useRef<{
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    renderer?: THREE.WebGLRenderer;
    mixer?: THREE.AnimationMixer;
    actions: Record<string, THREE.AnimationAction>;
    currentAction?: THREE.AnimationAction;
    pathRoot?: THREE.Group;
    orientRoot?: THREE.Group;
    model?: THREE.Object3D;
    rightWrist?: THREE.Object3D;
    webShooter?: WebShooterSystem;
    landingRing?: THREE.Mesh;
    landingRingElapsed: number;
    poseTransitionRemaining: number;
    flight: ActiveFlight | null;
    pendulum: PendulumSwingEngine | null;
    anchoredTargetId: string;
    anchoredWorld: THREE.Vector3;
    isMinimized: boolean;
    isPaused: boolean;
    isLoaded: boolean;
    requestSceneUpdate?: () => void;
    stopLoop?: () => void;
  }>({
    actions: {},
    landingRingElapsed: 99,
    poseTransitionRemaining: 0,
    flight: null,
    pendulum: null,
    anchoredTargetId: targetId,
    anchoredWorld: new THREE.Vector3(2.2, -1.2, 0),
    isMinimized,
    isPaused,
    isLoaded: false,
  });

  engineRef.current.isMinimized = isMinimized;
  engineRef.current.isPaused = isPaused;

  const playClip = (clipName: SpiderAnimationClip, fade = 0.2) => {
    const st = engineRef.current;
    const next = st.actions[clipName];
    if (!next) return;
    const meta = SPIDER_CLIPS.find((c) => c.name === clipName);
    const loop = meta ? meta.loop : true;
    next.reset();
    next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
    next.clampWhenFinished = !loop;
    next.enabled = true;
    if (st.currentAction && st.currentAction !== next) {
      if (fade > 0) {
        st.currentAction.crossFadeTo(next, fade, true);
      } else {
        st.currentAction.stop();
      }
    }
    next.play();
    st.currentAction = next;
    st.poseTransitionRemaining = Math.max(st.poseTransitionRemaining, fade > 0 ? fade + 0.05 : 0);
  };

  /**
   * Projects viewport (clientX, clientY) onto the z = 0 world plane.
   */
  const screenToWorld = (clientX: number, clientY: number): THREE.Vector3 => {
    const cam = engineRef.current.camera;
    if (!cam) return new THREE.Vector3(0, 0, 0);
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const ndcX = (clientX / w) * 2 - 1;
    const ndcY = -(clientY / h) * 2 + 1;
    const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(cam);
    const dir = vec.sub(cam.position).normalize();
    const distance = -cam.position.z / dir.z;
    return cam.position.clone().add(dir.multiplyScalar(distance));
  };

  /**
   * Computes a safe landing screen coordinate near a DOM target without blocking
   * main text/buttons or overflowing outside the viewport.
   */
  const computeSafeScreenTarget = (id: string): { x: number; y: number } => {
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const isMobile = w < 768;

    if (isMobile) {
      // Compact safe perch in bottom-right corner above SpiderInfoCard so hero text & CTAs stay unobstructed
      return { x: Math.max(40, w - 42), y: Math.max(110, h - 148) };
    }

    if (id === 'spider-hero') {
      // Keep hero text & portrait completely unobstructed by perching in the far-right margin
      return { x: w - 88, y: Math.min(Math.max(h * 0.56, 260), h - 180) };
    }

    const el =
      document.querySelector(`[data-spider-id="${id}"]`) || document.getElementById(id);
    if (!el) {
      return { x: w - 130, y: h - 210 };
    }

    const rect = el.getBoundingClientRect();
    // Perch safely outside/beside the right edge of the target so card text is never covered
    const rawX = rect.right + 44 <= w - 65 ? rect.right + 28 : w - 86;
    const clampedX = Math.max(90, Math.min(rawX, w - 76));
    const rawY = Math.min(Math.max(rect.top + 260, 250), h - 180);
    return { x: clampedX, y: rawY };
  };

  // Mount shared Three.js overlay once
  useEffect(() => {
    const mount = mountRef.current;
    const engine = engineRef.current;
    if (!mount) return;

    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0, 0, 12.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch (error) {
      setSceneStatus('error');
      setSceneLoadError(
        error instanceof Error ? error.message : 'WebGL is unavailable in this browser.'
      );
      return;
    }
    const isMobile = w < 768;
    configureSpiderRenderer(renderer, isMobile, 1.18);
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // 3-point + dual-rim + PMREM studio lighting rig for FFH PBR suit
    const studioRig = setupSpiderLighting(scene, renderer, isMobile, 'cinematic');

    // Soft ground contact shadow disc beneath feet
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 6, 64, 64, 60);
      grad.addColorStop(0, 'rgba(3, 6, 14, 0.72)');
      grad.addColorStop(0.55, 'rgba(3, 6, 14, 0.28)');
      grad.addColorStop(1, 'rgba(3, 6, 14, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.22, 0.82),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.9,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.visible = false;
    scene.add(contactShadow);

    // Subtle landing ring / dust pulse
    const ringGeo = new THREE.RingGeometry(0.18, 0.34, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf4f2ec,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const landingRing = new THREE.Mesh(ringGeo, ringMat);
    landingRing.rotation.x = -Math.PI / 2;
    landingRing.visible = false;
    scene.add(landingRing);

    const webShooter = new WebShooterSystem(scene, 2.6);
    engineRef.current.scene = scene;
    engineRef.current.camera = camera;
    engineRef.current.renderer = renderer;
    engineRef.current.webShooter = webShooter;
    engineRef.current.landingRing = landingRing;

    let disposed = false;
    let isUnloading = false;
    const loadAbort = new AbortController();
    let textureLoadError: string | null = null;

    const loadingManager = new THREE.LoadingManager();
    loadingManager.onError = (failedUrl) => {
      if (!disposed && !isUnloading) {
        textureLoadError = `Failed to load 3D asset resource: ${failedUrl}`;
      }
    };

    const dracoLoader = new DRACOLoader(loadingManager);
    dracoLoader.setDecoderPath('/draco/');
    const loader = new GLTFLoader(loadingManager);
    loader.setDRACOLoader(dracoLoader);

    const modelConfig = SPIDER_MODELS.ffh;

    const handleGltfLoaded = (gltf: { scene: THREE.Group; animations: THREE.AnimationClip[] }) => {
      if (disposed || isUnloading) return;
      if (textureLoadError) {
        setSceneStatus('error');
        setSceneLoadError(textureLoadError);
        return;
      }
      const model = gltf.scene;
      // Scale for screen-space clarity across wide desktop, laptop, and mobile
      const scale =
        w >= 1440
          ? 0.72
          : w < 768
          ? modelConfig.overlayMobileScale
          : modelConfig.overlayDesktopScale;
      model.scale.setScalar(scale);
      refineSpiderMaterials(model);

      model.traverse((obj) => {
        if ((obj as THREE.Bone).isBone) {
          if (
            !engineRef.current.rightWrist &&
            modelConfig.rightWristBones.includes(obj.name)
          ) {
            engineRef.current.rightWrist = obj;
          }
        }
      });

      // Scene -> CharacterPathRoot -> CharacterOrientationRoot -> CharacterModel
      const pathRoot = new THREE.Group();
      pathRoot.name = 'CharacterPathRoot';
      const orientRoot = new THREE.Group();
      orientRoot.name = 'CharacterOrientationRoot';
      orientRoot.add(model);
      pathRoot.add(orientRoot);
      scene.add(pathRoot);

      engineRef.current.pathRoot = pathRoot;
      engineRef.current.orientRoot = orientRoot;
      engineRef.current.model = model;
      engineRef.current.isLoaded = true;

      const mixer = new THREE.AnimationMixer(model);
      engineRef.current.mixer = mixer;
      const actions: Record<string, THREE.AnimationAction> = {};
      gltf.animations.forEach((clip) => {
        actions[clip.name] = mixer.clipAction(clip);
      });
      engineRef.current.actions = actions;

      // Initial landing entry
      const latest = latestPropsRef.current;
      const activeTargetId = engineRef.current.anchoredTargetId || latest.targetId;
      const safe = computeSafeScreenTarget(activeTargetId);
      const dest = screenToWorld(safe.x, safe.y);
      engineRef.current.anchoredWorld.copy(dest);
      if (prefersReducedMotionRef.current) {
        pathRoot.position.copy(dest);
        orientRoot.rotation.y = dest.x < 0 ? 0.32 : -0.32;
        playClip(latest.targetPose, 0);
        mixer.update(0);
        engineRef.current.poseTransitionRemaining = 0;
        engineRef.current.flight = null;
        onLandingRef.current?.(activeTargetId);
      } else {
        pathRoot.position.set(dest.x, dest.y + 1.8, 0);
        engineRef.current.flight = {
          mode: 'entry',
          elapsed: 0,
          duration: 1.15,
          from: new THREE.Vector3(dest.x, dest.y + 1.8, 0),
          to: dest.clone(),
          anchor: dest.clone(),
          stageClip: '',
          endPose: latest.targetPose,
        };
      }

      setSceneLoadProgress(100);
      setSceneStatus('ready');
      onLoaded?.();
      engineRef.current.requestSceneUpdate?.();
    };

    const handleGltfError = (error: unknown) => {
      if (disposed || isUnloading) return;
      setSceneStatus('error');
      setSceneLoadError(
        error instanceof Error ? error.message : 'Could not load the Spider-Man GLB or Draco decoder.'
      );
    };

    (async () => {
      try {
        const response = await fetch(modelConfig.url, { signal: loadAbort.signal });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} while loading ${modelConfig.url}`);
        }

        const total = Number(response.headers.get('content-length') || 0);
        let buffer: ArrayBuffer;
        if (response.body && total > 0) {
          const reader = response.body.getReader();
          const chunks: Uint8Array[] = [];
          let loaded = 0;
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (disposed || isUnloading) {
              await reader.cancel().catch(() => {});
              return;
            }
            if (value) {
              chunks.push(value);
              loaded += value.byteLength;
              setSceneLoadProgress(Math.min(99, Math.round((loaded / total) * 100)));
            }
          }
          const combined = new Uint8Array(loaded);
          let offset = 0;
          for (const chunk of chunks) {
            combined.set(chunk, offset);
            offset += chunk.byteLength;
          }
          buffer = combined.buffer;
        } else {
          buffer = await response.arrayBuffer();
        }

        if (disposed || isUnloading) return;
        loader.parse(buffer, '', handleGltfLoaded, handleGltfError);
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        handleGltfError(error);
      }
    })();

    const timer = new THREE.Timer();
    let animId = 0;
    const wristWorld = new THREE.Vector3();

    const needsContinuousFrames = (): boolean => {
      const st = engineRef.current;
      if (!st.isLoaded || !st.model || !st.pathRoot || !st.orientRoot) return false;
      if (st.isMinimized || document.hidden) return false;

      if (!st.isPaused) {
        if (st.pendulum !== null) return true;
        if (st.flight !== null) return true;
        if (st.landingRingElapsed < 0.55) return true;
        if (st.poseTransitionRemaining > 0) return true;
      }

      const targetYaw = st.anchoredWorld.x < 0 ? 0.32 : -0.32;
      const posDistSq = st.pathRoot.position.distanceToSquared(st.anchoredWorld);
      const yawDiff = Math.abs(st.orientRoot.rotation.y - targetYaw);
      return posDistSq > 0.000025 || yawDiff > 0.003;
    };

    const stopLoop = () => {
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const renderNow = () => {
      const st = engineRef.current;
      if (
        disposed ||
        st.isMinimized ||
        document.hidden ||
        !st.isLoaded ||
        !st.model ||
        !st.pathRoot ||
        !st.orientRoot
      ) {
        return;
      }
      contactShadow.visible = true;
      contactShadow.position.set(st.pathRoot.position.x, st.anchoredWorld.y + 0.01, st.pathRoot.position.z);
      renderer.render(scene, camera);
    };

    const scheduleLoop = () => {
      if (disposed || animId !== 0) return;
      if (engineRef.current.isMinimized || document.hidden) return;
      timer.update();
      timer.getDelta();
      animId = window.requestAnimationFrame(loop);
    };

    const requestSceneUpdate = () => {
      if (disposed || engineRef.current.isMinimized || document.hidden) return;
      if (needsContinuousFrames()) {
        scheduleLoop();
      } else {
        renderNow();
      }
    };

    engineRef.current.requestSceneUpdate = requestSceneUpdate;
    engineRef.current.stopLoop = stopLoop;

    const handleResize = () => {
      const nw = window.innerWidth || 1280;
      const nh = window.innerHeight || 720;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      if (engineRef.current.model) {
        engineRef.current.model.scale.setScalar(
          nw >= 1440
            ? 0.72
            : nw < 768
            ? modelConfig.overlayMobileScale
            : modelConfig.overlayDesktopScale
        );
      }
      const st = engineRef.current;
      const safe = computeSafeScreenTarget(st.anchoredTargetId);
      st.anchoredWorld.copy(screenToWorld(safe.x, safe.y));
      if (st.isPaused && st.pathRoot && st.orientRoot) {
        st.pathRoot.position.copy(st.anchoredWorld);
        st.orientRoot.rotation.y = st.anchoredWorld.x < 0 ? 0.32 : -0.32;
      }
      requestSceneUpdate();
    };

    let scrollRaf = 0;
    const handleScroll = () => {
      if (engineRef.current.flight || engineRef.current.pendulum || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const st = engineRef.current;
        const safe = computeSafeScreenTarget(st.anchoredTargetId);
        const dest = screenToWorld(safe.x, safe.y);
        if (st.anchoredWorld.distanceToSquared(dest) > 0.00001) {
          st.anchoredWorld.copy(dest);
          if (st.isPaused && st.pathRoot && st.orientRoot) {
            st.pathRoot.position.copy(dest);
            st.orientRoot.rotation.y = dest.x < 0 ? 0.32 : -0.32;
          }
          requestSceneUpdate();
        }
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
        return;
      }
      const st = engineRef.current;
      if (!st.isLoaded || !st.model || st.isMinimized) return;
      const safe = computeSafeScreenTarget(st.anchoredTargetId);
      st.anchoredWorld.copy(screenToWorld(safe.x, safe.y));
      if (st.isPaused && st.pathRoot && st.orientRoot) {
        st.pathRoot.position.copy(st.anchoredWorld);
        st.orientRoot.rotation.y = st.anchoredWorld.x < 0 ? 0.32 : -0.32;
      }
      timer.update();
      timer.getDelta();
      requestSceneUpdate();
    };

    const handlePageHide = () => {
      isUnloading = true;
      loadAbort.abort();
      stopLoop();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', handlePageHide);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const loop = () => {
      animId = 0;
      if (disposed) return;
      const st = engineRef.current;

      timer.update();
      if (st.isMinimized || document.hidden || !st.isLoaded || !st.model) {
        return;
      }

      const dt = Math.min(timer.getDelta(), 0.05);
      if (!st.isPaused) {
        st.mixer?.update(dt);
        if (st.poseTransitionRemaining > 0) {
          st.poseTransitionRemaining = Math.max(0, st.poseTransitionRemaining - dt);
        }
      }
      const pathRoot = st.pathRoot;
      const orientRoot = st.orientRoot;
      if (!pathRoot || !orientRoot) return;

      contactShadow.visible = true;
      contactShadow.position.set(pathRoot.position.x, st.anchoredWorld.y + 0.01, pathRoot.position.z);

      // Landing ring pulse
      if (st.landingRing && st.landingRingElapsed < 0.55) {
        st.landingRingElapsed += dt;
        const p = st.landingRingElapsed / 0.55;
        st.landingRing.visible = true;
        st.landingRing.scale.setScalar(0.7 + p * 1.4);
        (st.landingRing.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.55;
      } else if (st.landingRing) {
        st.landingRing.visible = false;
      }

      if (st.pendulum && !st.isPaused) {
        if (st.rightWrist) {
          st.rightWrist.getWorldPosition(wristWorld);
        } else {
          wristWorld.copy(pathRoot.position).add(new THREE.Vector3(0.25, 0.75, 0));
        }

        const tel = st.pendulum.step(dt);
        pathRoot.position.copy(tel.characterPos);
        orientRoot.rotation.set(st.pendulum.pitch, st.pendulum.yaw, st.pendulum.roll);

        const curClipName = Object.keys(st.actions).find((k) => st.actions[k] === st.currentAction);
        if (curClipName !== tel.clip) {
          playClip(tel.clip, 0.12);
        }

        if (tel.webOpacity > 0.01) {
          st.webShooter?.update(wristWorld, tel.anchorPos, tel.webExtend, tel.webTautness, tel.webOpacity);
        } else {
          st.webShooter?.hide();
        }

        const dbg = st.webShooter?.getDebugState();
        const win = window as unknown as {
          __spiderDebug?: {
            activeClip: string;
            phase: string;
            webVisible: boolean;
            anchorRingVisible: boolean;
            wristPos: [number, number, number];
            webStart: [number, number, number] | null;
            webEnd: [number, number, number] | null;
            events: { ts: number; stage: string; clip: string; webVisible: boolean }[];
          };
        };
        if (!win.__spiderDebug) {
          win.__spiderDebug = {
            activeClip: tel.clip,
            phase: tel.phase,
            webVisible: Boolean(dbg?.visible),
            anchorRingVisible: Boolean(dbg?.anchorRingVisible),
            wristPos: [wristWorld.x, wristWorld.y, wristWorld.z],
            webStart: dbg?.visible ? [dbg.startPos.x, dbg.startPos.y, dbg.startPos.z] : null,
            webEnd: dbg?.visible ? [dbg.endPos.x, dbg.endPos.y, dbg.endPos.z] : null,
            events: [],
          };
        } else {
          win.__spiderDebug.activeClip = tel.clip;
          win.__spiderDebug.phase = tel.phase;
          win.__spiderDebug.webVisible = Boolean(dbg?.visible);
          win.__spiderDebug.anchorRingVisible = Boolean(dbg?.anchorRingVisible);
          win.__spiderDebug.wristPos = [wristWorld.x, wristWorld.y, wristWorld.z];
          win.__spiderDebug.webStart = dbg?.visible ? [dbg.startPos.x, dbg.startPos.y, dbg.startPos.z] : null;
          win.__spiderDebug.webEnd = dbg?.visible ? [dbg.endPos.x, dbg.endPos.y, dbg.endPos.z] : null;
        }
        const lastEv = win.__spiderDebug.events[win.__spiderDebug.events.length - 1];
        if (!lastEv || lastEv.stage !== tel.stage || lastEv.webVisible !== Boolean(dbg?.visible)) {
          const ts = Math.round(performance.now());
          win.__spiderDebug.events.push({
            ts,
            stage: tel.stage,
            clip: tel.clip,
            webVisible: Boolean(dbg?.visible),
          });
          if (win.__spiderDebug.events.length > 40) win.__spiderDebug.events.shift();

          const emitLifecycle = (event: string) => {
            window.dispatchEvent(
              new CustomEvent('spider:lifecycle', {
                detail: { event, targetId: st.anchoredTargetId, ts },
              })
            );
          };
          if (tel.stage === 'webshoot' && dbg?.anchorRingVisible) emitLifecycle('webAttached');
          if (tel.stage === 'swing' && (!lastEv || lastEv.stage !== 'swing')) emitLifecycle('swingStarted');
          if (tel.stage === 'release' && (!lastEv || lastEv.stage !== 'release')) emitLifecycle('swingReleased');
          if (tel.stage === 'landing' && (!lastEv || lastEv.stage !== 'landing')) emitLifecycle('landingStarted');
          if (tel.stage === 'done') emitLifecycle('landingCompleted');
        }

        if (tel.stage === 'landing' && st.landingRingElapsed > 0.6) {
          st.landingRing?.position.copy(tel.characterPos);
          st.landingRingElapsed = 0;
        }

        if (tel.stage === 'done') {
          st.pendulum = null;
          st.webShooter?.hide();
          orientRoot.rotation.set(0, tel.characterPos.x < 0 ? 0.35 : -0.35, 0);
          playClip(targetPose, 0.22);
          onLandingRef.current?.(st.anchoredTargetId);
        }
      } else if (st.flight && !st.isPaused) {
        const f = st.flight;
        f.elapsed += dt;
        const t = Math.min(1, f.elapsed / f.duration);

        if (st.rightWrist) {
          st.rightWrist.getWorldPosition(wristWorld);
        } else {
          wristWorld.copy(pathRoot.position).add(new THREE.Vector3(0.25, 0.75, 0));
        }

        if (f.mode === 'entry') {
          if (t < 0.65) {
            if (f.stageClip !== 'Landing') {
              f.stageClip = 'Landing';
              playClip('Landing', 0.08);
            }
            const fallT = t / 0.65;
            pathRoot.position.lerpVectors(f.from, f.to, fallT * fallT);
          } else {
            pathRoot.position.copy(f.to);
            if (f.stageClip !== f.endPose) {
              f.stageClip = f.endPose;
              st.landingRing?.position.copy(f.to);
              st.landingRingElapsed = 0;
              playClip(f.endPose, 0.16);
            }
          }
          if (t >= 1) {
            st.flight = null;
            onLandingRef.current?.(st.anchoredTargetId);
          }
        } else if (f.mode === 'jump') {
          if (t < 0.2) {
            if (f.stageClip !== 'JumpStart') {
              f.stageClip = 'JumpStart';
              playClip('JumpStart', 0.08);
            }
          } else if (t < 0.78) {
            if (f.stageClip !== 'Jump') {
              f.stageClip = 'Jump';
              playClip('Jump', 0.1);
            }
            const airT = (t - 0.2) / 0.58;
            pathRoot.position.lerpVectors(f.from, f.to, airT);
            pathRoot.position.y += Math.sin(airT * Math.PI) * 1.35;
          } else {
            pathRoot.position.copy(f.to);
            if (f.stageClip !== 'Landing') {
              f.stageClip = 'Landing';
              st.landingRing?.position.copy(f.to);
              st.landingRingElapsed = 0;
              playClip('Landing', 0.08);
            }
          }
          if (t >= 1) {
            st.flight = null;
            playClip(f.endPose, 0.2);
            onLandingRef.current?.(st.anchoredTargetId);
          }
        }
      } else {
        // Smoothly follow anchored DOM element during scroll, then snap & stop when settled
        const targetYaw = st.anchoredWorld.x < 0 ? 0.32 : -0.32;
        if (st.isPaused) {
          pathRoot.position.copy(st.anchoredWorld);
          orientRoot.rotation.y = targetYaw;
        } else {
          pathRoot.position.lerp(st.anchoredWorld, 0.16);
          orientRoot.rotation.y = THREE.MathUtils.lerp(orientRoot.rotation.y, targetYaw, 0.08);
          if (
            pathRoot.position.distanceToSquared(st.anchoredWorld) <= 0.000025 &&
            Math.abs(orientRoot.rotation.y - targetYaw) <= 0.003
          ) {
            pathRoot.position.copy(st.anchoredWorld);
            orientRoot.rotation.y = targetYaw;
          }
        }
      }

      contactShadow.position.set(pathRoot.position.x, st.anchoredWorld.y + 0.01, pathRoot.position.z);
      renderer.render(scene, camera);

      if (!disposed && needsContinuousFrames()) {
        animId = window.requestAnimationFrame(loop);
      }
    };

    return () => {
      disposed = true;
      loadAbort.abort();
      stopLoop();
      engine.requestSceneUpdate = undefined;
      engine.stopLoop = undefined;
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', handlePageHide);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      studioRig.dispose();
      shadowTex.dispose();
      contactShadow.geometry.dispose();
      (contactShadow.material as THREE.Material).dispose();
      webShooter.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      dracoLoader.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // React to target changes. The page performs the scroll; this scene waits for
  // that scroll to settle before converting the final screen position to world space.
  useEffect(() => {
    const st = engineRef.current;
    st.anchoredTargetId = targetId;
    st.pendulum = null;
    st.flight = null;
    st.webShooter?.hide();

    let settleFrame = 0;
    let timer = 0;
    let attempts = 0;
    let stableFrames = 0;
    let lastTop: number | null = null;

    const beginTravel = () => {
      const safe = computeSafeScreenTarget(targetId);
      const dest = screenToWorld(safe.x, safe.y);
      st.anchoredWorld.copy(dest);

      // If navigation occurs before the model downloads, its initial entry animation
      // will use this latest target and pose once the GLB finishes loading.
      if (!st.model || !st.pathRoot || !st.isLoaded) return;

      if (prefersReducedMotion) {
        st.pendulum = null;
        st.flight = null;
        st.pathRoot.position.copy(dest);
        if (st.orientRoot) {
          st.orientRoot.rotation.y = dest.x < 0 ? 0.32 : -0.32;
        }
        st.webShooter?.hide();
        playClip(targetPose, 0);
        st.mixer?.update(0);
        st.poseTransitionRemaining = 0;
        onLandingRef.current?.(targetId);
        st.requestSceneUpdate?.();
        return;
      }

      if (travelMode === 'swing') {
        const isMob = window.innerWidth < 768;
        const startPos = st.pathRoot.position.clone();
        if (Math.abs(startPos.x - dest.x) < 0.7) {
          startPos.x = dest.x - (isMob ? 0.9 : 1.9);
        }
        const midX = (startPos.x + dest.x) * 0.5;
        const topY = Math.min(3.15, Math.max(startPos.y, dest.y) + (isMob ? 1.55 : 2.1));
        st.pendulum = new PendulumSwingEngine({
          startPos,
          endPos: dest.clone(),
          anchorPos: new THREE.Vector3(midX, topY, 0.35),
          groundY: dest.y,
          endPose: targetPose,
        });
        st.requestSceneUpdate?.();
        return;
      }

      const midX = (st.pathRoot.position.x + dest.x) * 0.5;
      const topY = Math.max(st.pathRoot.position.y, dest.y) + 2.6;
      st.flight = {
        mode: travelMode,
        elapsed: 0,
        duration: 1.35,
        from: st.pathRoot.position.clone(),
        to: dest.clone(),
        anchor: new THREE.Vector3(midX, topY, 0.4),
        stageClip: '',
        endPose: targetPose,
      };
      st.requestSceneUpdate?.();
    };

    const waitForScrollToSettle = () => {
      const el =
        document.querySelector(`[data-spider-id="${targetId}"]`) ||
        document.getElementById(targetId);
      if (!el) {
        beginTravel();
        return;
      }

      const top = el.getBoundingClientRect().top;
      if (lastTop !== null && Math.abs(top - lastTop) < 0.75) stableFrames += 1;
      else stableFrames = 0;
      lastTop = top;
      attempts += 1;

      if (stableFrames >= 2 || attempts >= 90) {
        beginTravel();
      } else {
        settleFrame = window.requestAnimationFrame(waitForScrollToSettle);
      }
    };

    timer = window.setTimeout(waitForScrollToSettle, 70);
    return () => {
      window.clearTimeout(timer);
      if (settleFrame) window.cancelAnimationFrame(settleFrame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId, targetPose, travelMode, prefersReducedMotion]);

  useEffect(() => {
    if (isMinimized) {
      engineRef.current.stopLoop?.();
      return;
    }
    engineRef.current.requestSceneUpdate?.();
  }, [isPaused, isMinimized]);

  if (isMinimized) return null;

  return (
    <>
      <div
        ref={mountRef}
        className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
        aria-hidden="true"
      />
      {sceneStatus === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 z-40 pointer-events-none rounded-md border border-stream-border bg-stream-surface/90 px-3 py-2 font-mono text-[10px] text-stream-muted shadow-lg"
        >
          Loading Spider-Man… {sceneLoadProgress}%
        </div>
      )}
      {sceneStatus === 'error' && (
        <div
          role="alert"
          className="fixed bottom-4 left-4 z-50 max-w-[min(92vw,420px)] rounded-lg border border-stream-red/60 bg-stream-surface px-4 py-3 text-xs text-stream-text shadow-2xl"
        >
          <p className="font-semibold text-stream-red">Spider-Man could not load</p>
          <p className="mt-1 text-stream-muted">
            {sceneLoadError || 'Check WebGL support and the model/decoder network requests.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-2 rounded border border-stream-border px-2.5 py-1.5 font-semibold hover:bg-stream-card"
          >
            Reload scene
          </button>
        </div>
      )}
    </>
  );
};
