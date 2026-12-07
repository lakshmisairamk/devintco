import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshPhysicalMaterial } from 'three'
import markSvg from '../../assets/devintco-mark.svg?raw'
import { createMarkGeometry } from './createMarkGeometry'
import { computeLayout, markMotion } from './markLayout'

// Final hero pose (unchanged from Phase 1).
const POSE = [0.05, -0.26, 0]

// Timeline, in seconds from the first rendered frame.
const ENTRANCE_DELAY = 0.1
const ENTRANCE_DURATION = 1.9
const FLOAT_START = 2.0
const FLOAT_RAMP = 0.45
const FLOAT_PERIOD = 5.5
const FLOAT_OMEGA = (Math.PI * 2) / FLOAT_PERIOD

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4)
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3)
const smooth = (x) => x * x * (3 - 2 * x)

export default function LivingMark({ motion = true, quality = 'high', onReady }) {
  const mark = useMemo(() => createMarkGeometry(markSvg), [])

  const materials = useMemo(
    () => [
      // 0: flat caps - mirror silver chrome
      new MeshPhysicalMaterial({
        color: '#f5f8fc',
        metalness: 1,
        roughness: 0.032,
        clearcoat: 0.85,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.15,
        transparent: true,
        opacity: 1,
      }),
      // 1: side walls and bevels - darker titanium
      new MeshPhysicalMaterial({
        color: '#5c6678',
        metalness: 1,
        roughness: 0.14,
        clearcoat: 0.55,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.1,
        transparent: true,
        opacity: 1,
      }),
    ],
    [],
  )

  useEffect(
    () => () => {
      mark.dispose()
      materials.forEach((material) => material.dispose())
    },
    [mark, materials],
  )

  const viewport = useThree((state) => state.viewport)
  const layout = useMemo(() => computeLayout(viewport, mark.size), [viewport, mark.size])
  const layoutRef = useRef(layout)
  layoutRef.current = layout
  markMotion.cx = layout.x
  markMotion.cy = layout.y

  const group = useRef()
  const clock = useRef({ t: 0, frames: 0, ready: false, settled: false })

  // Static / reduced-motion: final pose, fully visible, no animation.
  useEffect(() => {
    if (!motion) {
      materials.forEach((m) => (m.opacity = 1))
      markMotion.reveal = 1
    } else {
      clock.current = { t: 0, frames: 0, ready: false, settled: false }
      markMotion.reveal = 0
      materials.forEach((m) => (m.opacity = 0))
    }
  }, [motion, materials])

  useFrame((_, delta) => {
    const g = group.current
    if (!g || !motion) return
    const c = clock.current
    const L = layoutRef.current

    // Hold the start pose for two frames so shader compilation never eats the entrance.
    c.frames += 1
    if (!c.ready && c.frames >= 3) {
      c.ready = true
      onReady?.()
    }
    if (c.ready) c.t += Math.min(delta, 0.05)
    const t = c.t

    const p = clamp01((t - ENTRANCE_DELAY) / ENTRANCE_DURATION)
    const eRot = easeOutQuart(p)
    const eMove = easeOutCubic(p)
    const eFade = easeOutCubic(clamp01(p / 0.6))
    markMotion.reveal = smooth(clamp01(p * 1.15))

    const calm = L.portrait || quality === 'low' ? 0.55 : 1
    const k = smooth(clamp01((t - FLOAT_START) / FLOAT_RAMP))
    const unit = L.scale
    const floatAngle = Math.max(0, t - FLOAT_START) * FLOAT_OMEGA

    // Stage 2: Subtle horizontal-only sine-wave floating after entrance settles (no Y/Z/rotation drift).
    const fx = 0.1 * calm * Math.sin(floatAngle) * k

    // Stage 1: Gentle ~20deg Y-axis turn into final POSE (X & Z fixed; stops completely when eRot === 1).
    g.rotation.set(
      POSE[0],
      POSE[1] + (1 - eRot) * -0.35,
      POSE[2],
    )
    g.position.set(L.x + (1 - eMove) * -0.55 * unit + fx, L.y, -(1 - eMove) * 1.4)
    g.scale.setScalar(L.scale * (0.9 + 0.1 * eMove))

    if (p < 1 || !c.settled) {
      const opacity = c.ready ? eFade : 0
      materials[0].opacity = opacity
      materials[1].opacity = opacity
      if (p >= 1) c.settled = true
    }
  })

  const staticProps = motion ? {} : { position: [layout.x, layout.y, 0], scale: layout.scale, rotation: POSE }

  return (
    <group ref={group} {...staticProps}>
      {mark.parts.map(({ id, geometry }) => (
        <mesh key={id} name={id} geometry={geometry} material={materials} castShadow />
      ))}
    </group>
  )
}
