import { useEffect, useMemo } from 'react'
import { createOpenRibbonGeometry } from '../../utils/openRibbonGeometry'

const CORE_CONFIG = {
  controlPoints: [
    [-1.25, -1.05, 0.35],
    [-0.35, -0.15, 0.58],
    [0.95, 0.65, 0.15],
    [0.25, 1.15, -0.52],
    [-0.75, 0.72, -0.45],
  ],
  pathSegments: 220,
  radialSegments: 24,
  twistStart: -0.4,
  twistTotal: 2.35,
  maxHalfWidth: 0.3,
  minHalfWidth: 0.02,
  taperPower: 0.42,
  maxHalfThickness: 0.036,
  minHalfThickness: 0.008,
}

const FLOW_CONFIG = {
  controlPoints: [
    [-1.18, 0.88, -0.32],
    [-0.18, 0.18, -0.64],
    [0.78, -0.42, -0.08],
    [1.28, -0.96, 0.38],
  ],
  pathSegments: 180,
  radialSegments: 20,
  twistStart: 0.3,
  twistTotal: -1.8,
  maxHalfWidth: 0.17,
  minHalfWidth: 0.014,
  taperPower: 0.45,
  maxHalfThickness: 0.024,
  minHalfThickness: 0.006,
}

const ENERGY_CONFIG = {
  controlPoints: [
    [-1.08, -0.78, -0.58],
    [-0.12, 0.28, 0.22],
    [0.52, 0.82, 0.62],
    [1.12, 1.18, 0.22],
  ],
  pathSegments: 160,
  radialSegments: 16,
  twistStart: -0.2,
  twistTotal: 2.6,
  maxHalfWidth: 0.082,
  minHalfWidth: 0.008,
  taperPower: 0.5,
  maxHalfThickness: 0.016,
  minHalfThickness: 0.004,
}

/**
 * Stage B.3 — "THE CONVERGENCE" (Static experimental composition)
 * Unifies three asymmetrical, diagonal flowing ribbons:
 * CORE (wide chrome), FLOW (medium cyan-silver), ENERGY (thin violet-titanium).
 */
function ConvergenceSculpture() {
  const coreGeometry = useMemo(() => createOpenRibbonGeometry(CORE_CONFIG), [])
  const flowGeometry = useMemo(() => createOpenRibbonGeometry(FLOW_CONFIG), [])
  const energyGeometry = useMemo(
    () => createOpenRibbonGeometry(ENERGY_CONFIG),
    [],
  )

  useEffect(() => {
    return () => {
      coreGeometry.dispose()
      flowGeometry.dispose()
      energyGeometry.dispose()
    }
  }, [coreGeometry, flowGeometry, energyGeometry])

  return (
    <group position={[0, -0.04, 0]} scale={0.96}>
      {/* CORE — Wide polished silver chrome */}
      <mesh geometry={coreGeometry}>
        <meshPhysicalMaterial
          color="#f1f5f9"
          metalness={0.96}
          roughness={0.15}
          clearcoat={0.9}
          clearcoatRoughness={0.11}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* FLOW — Medium cyan-silver traveling behind and across CORE */}
      <mesh geometry={flowGeometry}>
        <meshPhysicalMaterial
          color="#cdeef7"
          metalness={0.92}
          roughness={0.21}
          clearcoat={0.75}
          clearcoatRoughness={0.16}
          envMapIntensity={1.45}
          emissive="#083344"
          emissiveIntensity={0.07}
        />
      </mesh>

      {/* ENERGY — Thin violet-titanium diagonal accent */}
      <mesh geometry={energyGeometry}>
        <meshPhysicalMaterial
          color="#ddd6fe"
          metalness={0.9}
          roughness={0.23}
          clearcoat={0.7}
          clearcoatRoughness={0.18}
          envMapIntensity={1.4}
          emissive="#2e1065"
          emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  )
}

export default ConvergenceSculpture
