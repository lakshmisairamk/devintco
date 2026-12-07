import { useEffect, useMemo } from 'react'
import { createTwistedRibbonGeometry } from '../../utils/ribbonGeometry'

const CHROME_RIBBON_CONFIG = {
  controlPoints: [
    [-1.24, -0.62, 0.52],
    [-0.96, 0.78, 0.34],
    [0.22, 1.12, -0.58],
    [1.28, 0.42, -0.24],
    [0.96, -0.86, 0.54],
    [-0.18, -0.22, -0.82],
  ],
  closed: true,
  curveType: 'catmullrom',
  tension: 0.5,
  pathSegments: 280,
  radialSegments: 24,
  twistTurns: 2,
  twistWaveAmplitude: 0.45,
  twistWaveFrequency: 1,
  baseHalfWidth: 0.29,
  widthWaveAmplitude: 0.095,
  widthWavePhase: 0.4,
  baseHalfThickness: 0.036,
  thicknessWaveAmplitude: 0.008,
  superellipseExponent: 0.34,
  centerGeometry: true,
}

/**
 * "The Chrome Continuum" — continuous, flowing, twisted metallic ribbon sculpture.
 */
function ChromeRibbon() {
  const geometry = useMemo(
    () => createTwistedRibbonGeometry(CHROME_RIBBON_CONFIG),
    [],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  return (
    <mesh geometry={geometry} rotation={[0.26, -0.44, 0.12]} scale={1.06}>
      <meshPhysicalMaterial
        color="#f1f5f9"
        metalness={0.96}
        roughness={0.16}
        clearcoat={0.85}
        clearcoatRoughness={0.12}
        envMapIntensity={1.65}
      />
    </mesh>
  )
}

export default ChromeRibbon
