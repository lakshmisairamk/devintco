import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { MathUtils, Object3D } from 'three'
import { markMotion } from './markLayout'

const PI = Math.PI
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smoothstep = (edge0, edge1, x) => {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

// Dominant silver/white studio structure preserved across all scroll positions.
const STATIC_PANELS = [
  // Deep dark base so mirror chrome keeps rich metallic contrast
  { color: '#03050c', intensity: 0.35, position: [-3, 0, 18], scale: [44, 30], rotation: [0, PI, 0] },
  // Crisp silver softboxes + razor-thin white key line for mirror chrome highlights
  { color: '#f4f7ff', intensity: 3.3, position: [-8.2, 1, 11.5], scale: [2.2, 18], rotation: [0, PI, 0.35] },
  { color: '#ffffff', intensity: 7.5, position: [-5.2, 1, 11.5], scale: [0.42, 18], rotation: [0, PI, 0.35] },
  { color: '#e2ebff', intensity: 2.6, position: [-2.6, 0, 12.6], scale: [2.4, 18], rotation: [0, PI, 0.35] },
  { color: '#1e3a8a', intensity: 1.0, position: [-1.0, 0, 11.5], scale: [1.8, 18], rotation: [0, PI, 0.35] },
  // Low silver bounce, overhead white softbox and deep blue/indigo floor bounce
  { color: '#cbd5e1', intensity: 1.7, position: [-3, -6, 10], scale: [16, 2.5], rotation: [0, PI, 0] },
  { color: '#ffffff', intensity: 2.8, position: [0, 11, 3], scale: [10, 7], rotation: [PI / 2, 0, 0] },
  { color: '#1d4ed8', intensity: 1.3, position: [0, -10, 4], scale: [14, 5], rotation: [-PI / 2, 0, 0] },
  // Side walls: royal violet left, crisp cyan right
  { color: '#7c3aed', intensity: 2.1, position: [-12, 1, 2], scale: [6, 10], rotation: [0, PI / 2, 0] },
  { color: '#22d3ee', intensity: 2.0, position: [12, 0, 2], scale: [6, 10], rotation: [0, -PI / 2, 0] },
  // Back rim strips for titanium sidewall & bevel contrast
  { color: '#475569', intensity: 0.5, position: [0, 0, -14], scale: [34, 20], rotation: [0, 0, 0] },
  { color: '#ffffff', intensity: 5.0, position: [-5, 3, -11], scale: [1.8, 12], rotation: [0, 0, 0.2] },
  { color: '#22d3ee', intensity: 3.2, position: [6, -1, -11], scale: [1.6, 12], rotation: [0, 0, -0.2] },
]

// Scroll-responsive coloured reflection strips:
// Stage 1 (0–30%): subtle cyan; Stage 2 (30–65%): strong cyan + deep blue + rising violet;
// Stage 3 (65–100%): rich violet/indigo + restrained magenta while silver stays dominant.
const DRIFT_PANELS = [
  {
    key: 'cyan',
    color: '#22d3ee',
    intensity: 2.2,
    base: [-4.1, -0.5, 11.5],
    scale: [0.68, 18],
    rotation: [0, PI, 0.35],
    amp: 1.6,
    speed: 0.24,
    phase: 0,
    scrollShift: 1.1,
    intensityFn: (s) => 0.65 + 0.9 * smoothstep(0.15, 0.45, s) - 0.55 * smoothstep(0.6, 0.95, s),
  },
  {
    key: 'blue',
    color: '#1d4ed8',
    intensity: 1.9,
    base: [-7.2, 1, 12],
    scale: [1.9, 18],
    rotation: [0, PI, 0.35],
    amp: 1.25,
    speed: 0.15,
    phase: 1,
    scrollShift: -0.9,
    intensityFn: (s) => 0.45 + 1.1 * smoothstep(0.2, 0.55, s) - 0.35 * smoothstep(0.7, 1.0, s),
  },
  {
    key: 'violet',
    color: '#7c3aed',
    intensity: 2.1,
    base: [-2.5, -2, 11.5],
    scale: [0.95, 18],
    rotation: [0, PI, 0.35],
    amp: 1.35,
    speed: 0.19,
    phase: 2,
    scrollShift: -1.3,
    intensityFn: (s) => 0.35 + 1.2 * smoothstep(0.28, 0.78, s),
  },
  {
    key: 'indigo',
    color: '#4338ca',
    intensity: 1.6,
    base: [-6.0, -1, 11.8],
    scale: [1.4, 18],
    rotation: [0, PI, 0.35],
    amp: 1.1,
    speed: 0.16,
    phase: 3.1,
    scrollShift: 0.8,
    intensityFn: (s) => 0.25 + 1.15 * smoothstep(0.48, 0.92, s),
  },
  {
    key: 'magenta',
    color: '#d946ef',
    intensity: 0.65,
    base: [-3.2, -3, 11.5],
    scale: [0.38, 18],
    rotation: [0, PI, 0.35],
    amp: 1.8,
    speed: 0.27,
    phase: 4,
    scrollShift: -0.7,
    intensityFn: (s) => 0.15 + 1.15 * smoothstep(0.58, 0.95, s),
  },
]

function DriftPanel({ color, intensity, base, scale, rotation, amp, speed, phase, scrollShift, intensityFn, animate }) {
  const ref = useRef()
  const t = useRef(0)

  useFrame((_, delta) => {
    if (!ref.current) return
    const s = animate ? markMotion.scrollSmooth : 0
    if (animate) t.current += Math.min(delta, 0.05)

    ref.current.position.x =
      base[0] +
      (animate ? Math.sin(t.current * speed + phase) * amp : 0) +
      s * scrollShift
    ref.current.intensity = intensity * intensityFn(s)
  })

  return (
    <Lightformer
      ref={ref}
      form="rect"
      color={color}
      intensity={intensity}
      position={base}
      scale={scale}
      rotation={rotation}
    />
  )
}

// Real Three.js lights: coloured spots wash the studio wall and cast soft offset coloured shadows.
const SPOTS = [
  {
    key: 'cyan',
    color: '#22d3ee',
    offset: [-5.6, 3.2, 7.6],
    intensity: 14,
    shadow: true,
    sx: 1.5,
    sy: 0.75,
    speed: 0.22,
    phase: 0,
    scrollOffsetX: 1.2,
    intensityFn: (s) => 0.8 + 0.55 * smoothstep(0.18, 0.48, s) - 0.5 * smoothstep(0.65, 0.98, s),
  },
  {
    key: 'violet',
    color: '#7c3aed',
    offset: [5.8, -2.8, 7.2],
    intensity: 16,
    shadow: true,
    sx: 1.35,
    sy: 0.85,
    speed: 0.18,
    phase: 2.2,
    scrollOffsetX: -1.4,
    intensityFn: (s) => 0.5 + 0.9 * smoothstep(0.28, 0.82, s),
  },
  {
    key: 'magenta',
    color: '#d946ef',
    offset: [0.6, -5.2, 6.4],
    intensity: 6.5,
    shadow: false,
    sx: 1.8,
    sy: 0.4,
    speed: 0.14,
    phase: 4.1,
    scrollOffsetX: -0.8,
    intensityFn: (s) => 0.2 + 1.0 * smoothstep(0.55, 0.95, s),
  },
]

function Spot({ spot, target, quality, animate }) {
  const ref = useRef()
  const t = useRef(0)
  const map = quality === 'low' ? 512 : 1024

  useFrame((_, delta) => {
    const light = ref.current
    if (!light) return
    const s = animate ? markMotion.scrollSmooth : 0
    if (animate) t.current += Math.min(delta, 0.05)

    const w = animate ? t.current * spot.speed + spot.phase : spot.phase
    const a = animate ? 1 : 0
    const cx = markMotion.cx
    const cy = markMotion.cy

    light.position.set(
      cx + spot.offset[0] + Math.sin(w) * spot.sx * a + s * spot.scrollOffsetX,
      cy + spot.offset[1] + Math.sin(w * 1.3 + 1) * spot.sy * a,
      spot.offset[2],
    )
    light.intensity =
      spot.intensity *
      spot.intensityFn(s) *
      markMotion.reveal *
      (quality === 'low' ? 0.78 : 1)
  })

  return (
    <spotLight
      ref={ref}
      color={spot.color}
      angle={0.62}
      penumbra={1}
      decay={2}
      castShadow={spot.shadow && !(quality === 'low' && spot.key === 'violet')}
      shadow-mapSize={[map, map]}
      shadow-bias={-0.0004}
      shadow-radius={6}
      shadow-camera-near={2}
      shadow-camera-far={30}
      target={target}
    />
  )
}

export default function LivingMarkLighting({ motion = true, quality = 'high' }) {
  const target = useMemo(() => new Object3D(), [])
  const animateEnv = motion && quality !== 'low'

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    markMotion.scrollSmooth = motion
      ? MathUtils.damp(markMotion.scrollSmooth, markMotion.scrollTarget, 4.5, dt)
      : 0

    target.position.set(markMotion.cx, markMotion.cy, -1.9)
    target.updateMatrixWorld()
  })

  return (
    <>
      <Environment
        frames={animateEnv ? Infinity : 1}
        resolution={animateEnv ? 384 : quality === 'low' ? 256 : 512}
        environmentIntensity={1}
      >
        <color attach="background" args={['#04060d']} />
        {STATIC_PANELS.map((panel, index) => (
          <Lightformer key={index} form="rect" {...panel} />
        ))}
        {DRIFT_PANELS.map(({ key, ...panel }) => (
          <DriftPanel key={key} {...panel} animate={animateEnv} />
        ))}
      </Environment>
      <primitive object={target} />
      {SPOTS.map((spot) => (
        <Spot key={spot.key} spot={spot} target={target} quality={quality} animate={motion} />
      ))}
    </>
  )
}
