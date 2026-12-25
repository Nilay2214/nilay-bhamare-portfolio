export type SpiderAnimationClip =
  | 'Idle'
  | 'Greeting'
  | 'Thinking'
  | 'Pointing'
  | 'Walking'
  | 'Running'
  | 'JumpStart'
  | 'Jump'
  | 'WebShoot'
  | 'WebSwing'
  | 'SwingRelease'
  | 'Landing'
  | 'Sitting'
  | 'Celebrating';

export interface SpiderClipInfo {
  name: SpiderAnimationClip;
  purpose: string;
  loop: boolean;
}

export const SPIDER_CLIPS: SpiderClipInfo[] = [
  { name: 'Idle', purpose: 'Natural breathing, blinking and gentle movement', loop: true },
  { name: 'Greeting', purpose: 'Friendly wave toward the visitor', loop: false },
  { name: 'Thinking', purpose: 'Looking around and scratching the head', loop: true },
  { name: 'Pointing', purpose: 'Pointing toward a section or card', loop: false },
  { name: 'Walking', purpose: 'Short natural walking cycle', loop: true },
  { name: 'Running', purpose: 'Faster movement between sections', loop: true },
  { name: 'JumpStart', purpose: 'Crouch and preparation', loop: false },
  { name: 'Jump', purpose: 'Airborne jump', loop: false },
  { name: 'WebShoot', purpose: 'Extend wrist and shoot a web', loop: false },
  { name: 'WebSwing', purpose: 'Suspended swinging motion', loop: true },
  { name: 'SwingRelease', purpose: 'Release the web', loop: false },
  { name: 'Landing', purpose: 'Dynamic superhero landing', loop: false },
  { name: 'Sitting', purpose: 'Sit on a project card with legs dangling', loop: true },
  { name: 'Celebrating', purpose: 'Small victory animation', loop: false },
];

export type SpiderMotionPhase =
  | 'Idle'
  | 'Anticipation'
  | 'Shooting Web'
  | 'Swinging'
  | 'Release'
  | 'Airborne'
  | 'Landing';

export interface SpiderModelConfig {
  id: 'ffh';
  name: string;
  url: string;
  glbSizeLabel: string;
  rightWristBones: string[];
  leftWristBones: string[];
  studioScale: number;
  overlayDesktopScale: number;
  overlayMobileScale: number;
}

export const FFH_SPIDER_MODEL: SpiderModelConfig = {
  id: 'ffh',
  name: 'Spider-Man (Far From Home Rig)',
  url: '/models/spider-man/spider-man.glb',
  glbSizeLabel: '5.04 MB',
  rightWristBones: ['hand.r', 'forearm_stretch.r'],
  leftWristBones: ['hand.l', 'forearm_stretch.l'],
  studioScale: 1.15,
  overlayDesktopScale: 0.62,
  overlayMobileScale: 0.45,
};

export const SPIDER_MODELS = {
  ffh: FFH_SPIDER_MODEL,
};
