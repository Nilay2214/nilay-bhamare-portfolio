import React, { useCallback, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  ArrowUpRight,
  Sliders,
  Layers,
  Activity,
  Box,
  Camera,
  Hand,
  Sun,
} from 'lucide-react';
import {
  SpiderManController,
  SpiderManControllerHandle,
  StudioCameraView,
  StudioTelemetry,
} from '../components/interactive/SpiderManController';
import { STUDIO_ANCHORS, StudioAnchorId } from '../components/interactive/swingPhysics';
import { LightingPreset } from '../components/interactive/spiderLighting';
import { SPIDER_CLIPS, SPIDER_MODELS, SpiderAnimationClip, SpiderMotionPhase } from '../types/spider';

const BACKGROUNDS = [
  { id: 'navy', label: 'Suit Navy', color: '#080D18' },
  { id: 'slate', label: 'Studio Slate', color: '#101B2D' },
  { id: 'neutral', label: 'Dark Studio', color: '#0A0D14' },
];

const CAMERA_VIEWS: { id: StudioCameraView; label: string }[] = [
  { id: 'front', label: 'Front' },
  { id: 'threeQuarter', label: '3/4' },
  { id: 'side', label: 'Side' },
  { id: 'back', label: 'Back' },
  { id: 'reset', label: 'Reset' },
];

const LIGHTING_PRESETS: { id: LightingPreset; label: string }[] = [
  { id: 'studio', label: 'Studio' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'dramatic', label: 'Dramatic' },
];

export const SpiderTestPage: React.FC<{ onReturnPortfolio: () => void }> = ({
  onReturnPortfolio,
}) => {
  const controllerRef = useRef<SpiderManControllerHandle | null>(null);
  const [activeClip, setActiveClip] = useState<SpiderAnimationClip>('Idle');
  const [motionPhase, setMotionPhase] = useState<SpiderMotionPhase>('Idle');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [bgColor, setBgColor] = useState<string>('#080D18');
  const [lightingPreset, setLightingPreset] = useState<LightingPreset>('studio');
  const [activeAnchor, setActiveAnchor] = useState<StudioAnchorId>('B');
  const [showDebugMarkers, setShowDebugMarkers] = useState<boolean>(false);
  const [cameraView, setCameraView] = useState<StudioCameraView>('threeQuarter');
  const [handTestMode, setHandTestMode] = useState<boolean>(false);
  const [telemetry, setTelemetry] = useState<StudioTelemetry | null>(null);
  const [playbackProgress, setPlaybackProgress] = useState<{ ratio: number; time: number; duration: number }>({
    ratio: 0,
    time: 0,
    duration: 1,
  });
  const [modelMeta, setModelMeta] = useState<{ clips: string[]; boneCount: number; meshCount: number } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const activeModel = SPIDER_MODELS.ffh;

  const handleModelLoaded = useCallback((info: { clips: string[]; boneCount: number; meshCount: number }) => {
    setModelMeta(info);
    controllerRef.current?.setCameraView('threeQuarter');
  }, []);

  const handlePhaseChange = useCallback((phase: SpiderMotionPhase) => {
    setMotionPhase(phase);
  }, []);

  const handleClipChange = useCallback((clip: SpiderAnimationClip) => {
    setActiveClip(clip);
  }, []);

  const handleProgress = useCallback((ratio: number, time: number, duration: number) => {
    setPlaybackProgress({ ratio, time, duration });
  }, []);

  const handleTelemetry = useCallback((t: StudioTelemetry) => {
    setTelemetry(t);
  }, []);

  const handleError = useCallback((err: string) => {
    setLoadError(err);
  }, []);

  return (
    <div className="min-h-screen bg-stream-bg text-stream-text flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-stream-border bg-stream-bg/95 backdrop-blur-md px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-stream-red text-stream-text font-display font-extrabold text-xs">
            NB
          </span>
          <div>
            <h1 className="font-display font-bold text-sm sm:text-base text-stream-text">
              Spider-Man 3D Inspection Studio
            </h1>
            <p className="font-mono text-[10px] text-stream-muted">
              /spider-test &bull; {activeModel.url}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReturnPortfolio}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-stream-card hover:bg-stream-card-hover border border-stream-blue/50 text-xs font-mono text-stream-text cursor-pointer"
        >
          <span>Return to Portfolio</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
        </button>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Left: 3D Viewport */}
        <div className="lg:col-span-8 relative min-h-[420px] sm:min-h-[540px] lg:min-h-[calc(100vh-64px)] border-b lg:border-b-0 lg:border-r border-stream-border">
          <SpiderManController
            key={activeModel.id}
            ref={controllerRef}
            modelUrl={activeModel.url}
            rightWristBones={activeModel.rightWristBones}
            leftWristBones={activeModel.leftWristBones}
            modelScale={activeModel.studioScale}
            activeClip={activeClip}
            isPlaying={isPlaying}
            playbackSpeed={speed}
            backgroundColor={bgColor}
            lightingPreset={lightingPreset}
            activeAnchor={activeAnchor}
            showDebugMarkers={showDebugMarkers}
            enableOrbit
            className="w-full h-full min-h-[420px] sm:min-h-[540px]"
            onModelLoaded={handleModelLoaded}
            onPhaseChange={handlePhaseChange}
            onClipChange={handleClipChange}
            onProgress={handleProgress}
            onTelemetry={handleTelemetry}
            onError={handleError}
          />

          {/* Status Overlay */}
          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-stream-border font-mono text-[11px] flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-stream-text">
                <Activity className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
                <span>Clip: <strong>{activeClip}</strong></span>
              </span>
              <span className="text-stream-dim">|</span>
              <span className="text-stream-muted">Phase: <strong className="text-stream-text">{motionPhase}</strong></span>
              {modelMeta && (
                <>
                  <span className="hidden sm:inline text-stream-dim">|</span>
                  <span className="hidden sm:inline text-stream-muted">
                    Meshes: {modelMeta.meshCount} &bull; Bones: {modelMeta.boneCount} &bull; Clips: {modelMeta.clips.length}
                  </span>
                </>
              )}
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-stream-border font-mono text-[10px] text-stream-muted">
              Drag to Orbit &bull; Scroll to Zoom
            </div>
          </div>

          {/* Bottom Playback Progress Bar */}
          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
            <div className="max-w-md px-3.5 py-2 rounded-lg bg-black/70 backdrop-blur-md border border-stream-border space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-stream-muted">
                <span>
                  Playing: <strong className="text-stream-text">{activeClip}</strong>
                  {handTestMode ? ' (Right-Hand Focus)' : ''}
                </span>
                <span>
                  {playbackProgress.time.toFixed(2)}s / {playbackProgress.duration.toFixed(2)}s
                </span>
              </div>
              <div className="h-1 w-full rounded-full bg-stream-surface overflow-hidden">
                <div
                  className="h-full bg-stream-red transition-[width] duration-75"
                  style={{ width: `${Math.round(playbackProgress.ratio * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {!modelMeta && !loadError && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 pointer-events-none">
              <p className="font-mono text-xs text-stream-text px-4 py-2 rounded-md bg-stream-card border border-stream-border">
                Loading {activeModel.name}...
              </p>
            </div>
          )}

          {loadError && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-6">
              <p className="font-mono text-xs text-stream-red">{loadError}</p>
            </div>
          )}
        </div>

        {/* Right: Inspector & Controls */}
        <aside className="lg:col-span-4 p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[calc(100vh-64px)] bg-stream-bg">
          {/* Model Information Panel */}
          <div className="p-4 rounded-xl bg-stream-card border border-stream-border space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stream-red font-semibold">
              <Box className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Model Inspection</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="col-span-2 flex justify-between border-b border-stream-border/60 pb-1.5">
                <span className="text-stream-dim">Model</span>
                <span className="text-stream-text font-semibold">{activeModel.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stream-dim">Status</span>
                <span className="text-stream-text">{modelMeta ? 'Ready' : loadError ? 'Error' : 'Loading'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stream-dim">GLB Size</span>
                <span className="text-stream-text">{activeModel.glbSizeLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stream-dim">Meshes</span>
                <span className="text-stream-text">{modelMeta?.meshCount ?? '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stream-dim">Bones</span>
                <span className="text-stream-text">{modelMeta?.boneCount ?? '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stream-dim">Clips</span>
                <span className="text-stream-text">{modelMeta?.clips.length ?? '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stream-dim">Active</span>
                <span className="text-stream-red font-semibold">{activeClip}</span>
              </div>
            </div>
          </div>

          {/* Camera Angles & Right-Hand Inspection Mode */}
          <div className="p-4 rounded-xl bg-stream-card border border-stream-border space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-stream-blue-highlight flex items-center gap-1.5 font-semibold">
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Studio Camera</span>
              </span>
              <span className="font-mono text-[10px] text-stream-dim uppercase">
                {handTestMode ? 'Right Hand' : cameraView}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {CAMERA_VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setHandTestMode(false);
                    setCameraView(v.id);
                    controllerRef.current?.setCameraView(v.id);
                  }}
                  className={`px-2 py-1.5 rounded font-mono text-[10px] border cursor-pointer transition-colors ${
                    !handTestMode && cameraView === v.id
                      ? 'border-stream-blue-highlight bg-stream-blue/20 text-stream-text'
                      : 'border-stream-border bg-stream-bg text-stream-muted hover:text-stream-text'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-stream-border/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-stream-red flex items-center gap-1.5 font-semibold">
                  <Hand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Right-Hand Test Mode</span>
                </span>
                {handTestMode && (
                  <button
                    type="button"
                    onClick={() => {
                      setHandTestMode(false);
                      setCameraView('threeQuarter');
                      controllerRef.current?.setCameraView('threeQuarter');
                    }}
                    className="font-mono text-[10px] text-stream-muted hover:text-stream-text underline cursor-pointer"
                  >
                    Exit Zoom
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setHandTestMode(true);
                    controllerRef.current?.playClip('Idle');
                    controllerRef.current?.setCameraView('rightHand');
                  }}
                  className={`px-2 py-2 rounded font-mono text-[10px] border cursor-pointer transition-colors ${
                    handTestMode && activeClip === 'Idle'
                      ? 'border-stream-red bg-stream-red/15 text-stream-text'
                      : 'border-stream-border bg-stream-bg text-stream-muted hover:text-stream-text'
                  }`}
                >
                  Resting Hand
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHandTestMode(true);
                    controllerRef.current?.playClip('Greeting');
                    controllerRef.current?.setCameraView('rightHand');
                  }}
                  className={`px-2 py-2 rounded font-mono text-[10px] border cursor-pointer transition-colors ${
                    handTestMode && activeClip === 'Greeting'
                      ? 'border-stream-red bg-stream-red/15 text-stream-text'
                      : 'border-stream-border bg-stream-bg text-stream-muted hover:text-stream-text'
                  }`}
                >
                  Greeting Wave
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHandTestMode(true);
                    controllerRef.current?.playClip('WebShoot');
                    controllerRef.current?.setCameraView('rightHand');
                  }}
                  className={`px-2 py-2 rounded font-mono text-[10px] border cursor-pointer transition-colors ${
                    handTestMode && activeClip === 'WebShoot'
                      ? 'border-stream-red bg-stream-red/15 text-stream-text'
                      : 'border-stream-border bg-stream-bg text-stream-muted hover:text-stream-text'
                  }`}
                >
                  Web-Shoot
                </button>
              </div>
            </div>
          </div>

          {/* Pendulum Swing Physics & Spatial Anchors */}
          <div className="p-4 rounded-xl bg-stream-card border border-stream-border space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-stream-red flex items-center gap-1.5 font-semibold">
                <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pendulum Swing Lab</span>
              </span>
              <span className="font-mono text-[10px] text-stream-blue-highlight">
                {STUDIO_ANCHORS[activeAnchor].label}
              </span>
            </div>

            {/* 3 Spatial Anchors */}
            <div className="grid grid-cols-3 gap-1.5">
              {(['A', 'B', 'C'] as StudioAnchorId[]).map((aid) => (
                <button
                  key={aid}
                  type="button"
                  onClick={() => setActiveAnchor(aid)}
                  className={`px-2 py-1.5 rounded font-mono text-[10px] border cursor-pointer transition-colors ${
                    activeAnchor === aid
                      ? 'border-stream-red bg-stream-red/15 text-stream-text'
                      : 'border-stream-border bg-stream-bg text-stream-muted hover:text-stream-text'
                  }`}
                >
                  {STUDIO_ANCHORS[aid].label}
                </button>
              ))}
            </div>

            {/* Swing Sequence Controls */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => controllerRef.current?.playClip('Idle')}
                className="px-3 py-2 rounded-lg bg-stream-surface hover:bg-stream-card-hover border border-stream-border text-stream-text text-xs font-medium cursor-pointer transition-colors"
              >
                Play Idle
              </button>
              <button
                type="button"
                onClick={() => controllerRef.current?.playClip('JumpStart')}
                className="px-3 py-2 rounded-lg bg-stream-surface hover:bg-stream-card-hover border border-stream-border text-stream-text text-xs font-medium cursor-pointer transition-colors"
              >
                Trigger JumpStart
              </button>
              <button
                type="button"
                onClick={() => controllerRef.current?.triggerWebShootTest(activeAnchor)}
                className="px-3 py-2 rounded-lg bg-stream-surface hover:bg-stream-card-hover border border-stream-border text-stream-text text-xs font-medium cursor-pointer transition-colors"
              >
                Shoot Web
              </button>
              <button
                type="button"
                onClick={() => controllerRef.current?.startSwingPhase(activeAnchor)}
                className="px-3 py-2 rounded-lg bg-stream-blue/20 hover:bg-stream-blue/30 border border-stream-blue-highlight/50 text-stream-text text-xs font-medium cursor-pointer transition-colors"
              >
                Start Swing
              </button>
              <button
                type="button"
                onClick={() => controllerRef.current?.releaseWebPhase()}
                className="px-3 py-2 rounded-lg bg-stream-surface hover:bg-stream-card-hover border border-stream-border text-stream-text text-xs font-medium cursor-pointer transition-colors"
              >
                Release Web
              </button>
              <button
                type="button"
                onClick={() => controllerRef.current?.triggerLanding()}
                className="px-3 py-2 rounded-lg bg-stream-surface hover:bg-stream-card-hover border border-stream-border text-stream-text text-xs font-medium cursor-pointer transition-colors"
              >
                Landing
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveAnchor('A');
                  controllerRef.current?.triggerWebShootTest('A');
                }}
                className="col-span-2 px-4 py-2 rounded-lg bg-stream-blue/25 hover:bg-stream-blue/35 border border-stream-blue-highlight/60 text-stream-text text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors"
              >
                <span>Test WebShoot Only</span>
                <span className="font-mono text-[10px] text-stream-blue-highlight">Anchor A · Wrist → Target</span>
              </button>
              <button
                type="button"
                onClick={() => controllerRef.current?.triggerSwingSequenceTest(activeAnchor)}
                className="col-span-2 px-4 py-2.5 rounded-lg bg-stream-red hover:bg-stream-red-hover text-stream-text text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors"
              >
                <span>Test Full Swing</span>
                <span className="font-mono text-[10px] opacity-90">Crouch → Shoot → Swing → Release → Land</span>
              </button>
              <button
                type="button"
                onClick={() => setShowDebugMarkers((v) => !v)}
                className={`col-span-2 px-3 py-1.5 rounded-lg font-mono text-[10px] border cursor-pointer transition-colors ${
                  showDebugMarkers
                    ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                    : 'border-stream-border bg-stream-bg text-stream-muted hover:text-stream-text'
                }`}
              >
                {showDebugMarkers ? 'Debug Wrist & Anchor Markers: ON' : 'Debug Wrist & Anchor Markers: OFF'}
              </button>
            </div>

            {/* Live Physics Telemetry */}
            {telemetry && (
              <div className="pt-2.5 border-t border-stream-border/60 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-stream-dim">Mixer</span>
                  <span className="text-stream-text">{isPlaying ? 'Active' : 'Paused'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Physics</span>
                  <span className="text-stream-text">{telemetry.stage === 'done' ? 'Standby' : telemetry.stage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Web</span>
                  <span className="text-stream-text">{telemetry.webVisible ? 'Visible' : 'Hidden'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Rope L</span>
                  <span className="text-stream-text">{telemetry.ropeLength.toFixed(2)} m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Angular ω</span>
                  <span className="text-stream-text">{telemetry.angularVelocity.toFixed(2)} rad/s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Anchor</span>
                  <span className="text-stream-text">
                    {telemetry.anchorPos.x.toFixed(1)}, {telemetry.anchorPos.y.toFixed(1)}, {telemetry.anchorPos.z.toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Char Pos</span>
                  <span className="text-stream-text">
                    {telemetry.characterPos.x.toFixed(2)}, {telemetry.characterPos.y.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Wrist</span>
                  <span className="text-stream-text">
                    {telemetry.wristPos.x.toFixed(2)}, {telemetry.wristPos.y.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stream-dim">Dest</span>
                  <span className="text-stream-text">
                    {telemetry.destinationPos.x.toFixed(2)}, {telemetry.destinationPos.y.toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Playback & Environment Controls */}
          <div className="p-4 rounded-xl bg-stream-card border border-stream-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-stream-muted flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
                <span>Playback Controls</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-stream-surface border border-stream-border text-xs font-mono text-stream-text cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5 text-stream-red" /> : <Play className="w-3.5 h-3.5 text-stream-red" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => controllerRef.current?.resetCharacter()}
                  aria-label="Reset model and camera"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-stream-surface border border-stream-border text-xs font-mono text-stream-muted hover:text-stream-text cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] text-stream-muted">
                <span>Speed</span>
                <span>{speed.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.25}
                max={2}
                step={0.25}
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                aria-label="Animation speed"
                className="w-full accent-[#C92135] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <span className="font-mono text-[11px] text-stream-muted flex items-center gap-1.5">
                <Sun className="w-3 h-3 text-stream-blue-highlight" aria-hidden="true" />
                <span>3-Point Lighting Rig</span>
              </span>
              <div className="grid grid-cols-3 gap-2">
                {LIGHTING_PRESETS.map((lp) => (
                  <button
                    key={lp.id}
                    type="button"
                    onClick={() => setLightingPreset(lp.id)}
                    className={`px-2 py-1.5 rounded font-mono text-[10px] border cursor-pointer ${
                      lightingPreset === lp.id
                        ? 'border-stream-blue-highlight text-stream-text bg-stream-blue/20'
                        : 'border-stream-border text-stream-muted bg-stream-bg'
                    }`}
                  >
                    {lp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="font-mono text-[11px] text-stream-muted block">Background</span>
              <div className="grid grid-cols-3 gap-2">
                {BACKGROUNDS.map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => setBgColor(bg.color)}
                    className={`px-2 py-1.5 rounded font-mono text-[10px] border cursor-pointer ${
                      bgColor === bg.color
                        ? 'border-stream-red text-stream-text bg-stream-surface'
                        : 'border-stream-border text-stream-muted bg-stream-bg'
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* All 14 Animation Clips */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stream-muted">
              <Layers className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
              <span>Animation Clips ({SPIDER_CLIPS.length})</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SPIDER_CLIPS.map((clip) => {
                const isSelected = activeClip === clip.name;
                return (
                  <button
                    key={clip.name}
                    type="button"
                    onClick={() => controllerRef.current?.playClip(clip.name)}
                    title={clip.purpose}
                    className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-stream-red/15 border-stream-red text-stream-text'
                        : 'bg-stream-card border-stream-border text-stream-muted hover:text-stream-text'
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold truncate">{clip.name}</p>
                    <p className="font-mono text-[9px] text-stream-dim uppercase mt-0.5">
                      {clip.loop ? 'Loop' : 'One-Shot'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
