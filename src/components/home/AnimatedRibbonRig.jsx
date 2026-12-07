import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Wraps a 3D sculpture in a controlled cinematic rig providing:
 * 1. Gentle oscillating Y-axis sway (±8° around the approved viewing angle)
 * 2. Subtle sine-wave vertical floating
 * 3. Restrained pointer parallax with frame-rate-independent damping
 * Respects `prefers-reduced-motion` and uses refs to avoid per-frame React re-renders.
 */
function AnimatedRibbonRig({ children }) {
  const rigRef = useRef(null)
  const elapsedRef = useRef(0)
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotionRef.current = mediaQuery.matches

    function handleChange(event) {
      reducedMotionRef.current = event.matches
      if (event.matches && rigRef.current) {
        rigRef.current.position.set(0, 0, 0)
        rigRef.current.rotation.set(0, 0, 0)
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  useFrame((state, delta) => {
    const rig = rigRef.current
    if (!rig || reducedMotionRef.current) return

    // Clamp delta to prevent large jumps when returning to an inactive browser tab
    const dt = Math.min(delta, 0.05)
    elapsedRef.current += dt

    // 1. Gentle oscillating Y-axis sway (±0.14 rad ≈ ±8° around preferred angle)
    const swayY = Math.sin(elapsedRef.current * 0.45) * 0.14

    // 2. Subtle sine-wave floating motion
    rig.position.y = Math.sin(elapsedRef.current * 0.85) * 0.05

    // 3. Restrained pointer parallax (limited so sculpture never turns edge-on)
    const targetTiltX = -state.pointer.y * 0.08
    const targetTiltZ = -state.pointer.x * 0.05
    const targetY = swayY + state.pointer.x * 0.09

    rig.rotation.x = THREE.MathUtils.damp(rig.rotation.x, targetTiltX, 3.5, dt)
    rig.rotation.y = THREE.MathUtils.damp(rig.rotation.y, targetY, 3.5, dt)
    rig.rotation.z = THREE.MathUtils.damp(rig.rotation.z, targetTiltZ, 3.5, dt)
  })

  return <group ref={rigRef}>{children}</group>
}

export default AnimatedRibbonRig
