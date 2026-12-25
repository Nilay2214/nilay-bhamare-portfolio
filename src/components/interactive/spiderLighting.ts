import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type LightingPreset = 'cinematic' | 'dramatic' | 'studio';
export type QualityProfile = 'HIGH' | 'BALANCED' | 'MOBILE';

export function detectAdaptiveQuality(): QualityProfile {
  if (typeof window === 'undefined') return 'BALANCED';
  const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
  if (isMobile) return 'MOBILE';
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  return cores >= 8 ? 'HIGH' : 'BALANCED';
}

export interface StudioRig {
  keyLight: THREE.DirectionalLight;
  fillLight: THREE.DirectionalLight;
  rimRed: THREE.DirectionalLight;
  rimBlue: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  dispose: () => void;
}

/**
 * Configures Three.js WebGLRenderer with physically-based ACES tone mapping,
 * sRGB output, and clean shadow mapping.
 */
export function configureSpiderRenderer(
  renderer: THREE.WebGLRenderer,
  isMobile: boolean,
  exposure = 1.18,
  quality: QualityProfile = detectAdaptiveQuality()
): void {
  const maxDpr = quality === 'MOBILE' || isMobile ? 1.25 : quality === 'BALANCED' ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.shadowMap.enabled = quality !== 'MOBILE';
  renderer.shadowMap.type = THREE.PCFShadowMap;
}

/**
 * Builds a subtle PBR environment map + 3-point + dual-rim lighting rig
 * tuned for the FFH Spider-Man suit materials and eye lenses.
 */
export function setupSpiderLighting(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isMobile: boolean,
  preset: LightingPreset = 'cinematic'
): StudioRig {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = preset === 'studio' ? 0.8 : 0.62;

  const hemiLight = new THREE.HemisphereLight(0xdce8fa, 0x080d18, preset === 'studio' ? 0.72 : 0.52);
  scene.add(hemiLight);

  // 1. Key Light (front-right above, reveals rich suit red & web pattern)
  const keyLight = new THREE.DirectionalLight(
    0xfff6ee,
    preset === 'dramatic' ? 2.85 : preset === 'studio' ? 2.45 : 2.55
  );
  keyLight.position.set(2.6, 4.4, 3.8);
  keyLight.castShadow = !isMobile;
  const shadowSize = isMobile ? 512 : detectAdaptiveQuality() === 'HIGH' ? 2048 : 1024;
  keyLight.shadow.mapSize.set(shadowSize, shadowSize);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.left = -2.2;
  keyLight.shadow.camera.right = 2.2;
  keyLight.shadow.camera.top = 3.2;
  keyLight.shadow.camera.bottom = -1.2;
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  // 2. Fill Light (soft cool-blue from opposite side)
  const fillLight = new THREE.DirectionalLight(
    0x5da8ec,
    preset === 'dramatic' ? 0.9 : preset === 'studio' ? 1.35 : 1.15
  );
  fillLight.position.set(-3.2, 2.1, 2.6);
  scene.add(fillLight);

  // 3a. Red Rim Light (behind right)
  const rimRed = new THREE.DirectionalLight(
    0xf04452,
    preset === 'dramatic' ? 1.95 : preset === 'studio' ? 1.15 : 1.5
  );
  rimRed.position.set(2.8, 2.7, -3.2);
  scene.add(rimRed);

  // 3b. Electric-Blue Rim Light (behind left)
  const rimBlue = new THREE.DirectionalLight(
    0x3289d3,
    preset === 'dramatic' ? 1.85 : preset === 'studio' ? 1.1 : 1.4
  );
  rimBlue.position.set(-2.8, 2.5, -3.0);
  scene.add(rimBlue);

  return {
    keyLight,
    fillLight,
    rimRed,
    rimBlue,
    hemiLight,
    dispose: () => {
      scene.remove(hemiLight, keyLight, fillLight, rimRed, rimBlue);
      envTex.dispose();
      pmrem.dispose();
    },
  };
}

/**
 * Preserves original downloaded PBR textures while ensuring proper color space,
 * shadow casting, and crisp eye-lens specular response.
 */
export function refineSpiderMaterials(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    mats.forEach((mat) => {
      if (!mat) return;
      const std = mat as THREE.MeshStandardMaterial;
      if (std.isMeshStandardMaterial) {
        if (std.map) {
          std.map.colorSpace = THREE.SRGBColorSpace;
          std.map.needsUpdate = true;
        }
        std.envMapIntensity = 0.85;
        const nameLower = `${mesh.name} ${std.name}`.toLowerCase();
        if (nameLower.includes('eye') || nameLower.includes('lens')) {
          std.roughness = Math.min(std.roughness, 0.22);
          std.envMapIntensity = 1.25;
        }
        std.needsUpdate = true;
      }
    });
  });
}
