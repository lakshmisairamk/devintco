import { useEffect, useMemo } from 'react'
import { createTwistedRibbonGeometry } from '../../utils/ribbonGeometry'

const CURRENT_RIBBON_CONFIG = {
  controlPoints: [
    [-1.48, 0.32, -0.44],
    [-0.56, 0.92, 0.64],
    [0.68, 0.74, 0.56],
    [1.46, -0.18, -0.48],
    [0.48, -1.04, -0.36],
    [-0.78, -0.78, -0.62],
  ],
  closed: true,
  curveType: 'catmullrom',
  tension: 0.5,
  pathSegments: 220,
  radialSegments: 20,
  twistTurns: 1,
  twistWaveAmplitude: 0.35,
  twistWaveFrequency: 1,
  baseHalfWidth: 0.17,
  widthWaveAmplitude: 0.05,
  widthWavePhase: 1.1,
  baseHalfThickness: 0.026,
  thicknessWaveAmplitude: 0.006,
  superellipseExponent: 0.34,
  centerGeometry: false,
}

/**
 * "THE CURRENT" — secondary cool silver-cyan ribbon intertwining with ChromeRibbon.
 */
function CurrentRibbon() {
  const geometry = useMemo(
    () => createTwistedRibbonGeometry(CURRENT_RIBBON_CONFIG),
    [],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  return (
    <mesh geometry={geometry} rotation={[-0.18, 0.36, -0.14]} scale={1.04}>
      <meshPhysicalMaterial
        color="#cdeef7"
        metalness={0.92}
        roughness={0.22}
        clearcoat={0.75}
        clearcoatRoughness={0.16}
        envMapIntensity={1.45}
        emissive="#083344"
        emissiveIntensity={0.08}
      />
    </mesh>
  )
}

export default CurrentRibbon
