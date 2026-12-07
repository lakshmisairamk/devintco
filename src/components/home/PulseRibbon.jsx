import { useEffect, useMemo } from 'react'
import { createTwistedRibbonGeometry } from '../../utils/ribbonGeometry'

const PULSE_RIBBON_CONFIG = {
  controlPoints: [
    [-1.58, -0.22, 0.14],
    [-0.88, -1.06, 0.24],
    [0.18, -0.68, 0.86],
    [1.36, -0.52, 0.16],
    [1.08, 0.86, -0.74],
    [-0.24, 1.22, -0.16],
  ],
  closed: true,
  curveType: 'catmullrom',
  tension: 0.5,
  pathSegments: 180,
  radialSegments: 16,
  twistTurns: 1,
  twistWaveAmplitude: 0.25,
  twistWaveFrequency: 1,
  baseHalfWidth: 0.085,
  widthWaveAmplitude: 0.025,
  widthWavePhase: 0.8,
  baseHalfThickness: 0.017,
  thicknessWaveAmplitude: 0.004,
  superellipseExponent: 0.34,
  centerGeometry: false,
}

/**
 * "THE PULSE" — thin accent ribbon with cool titanium-violet reflections
 * weaving around the outer silhouette of ChromeRibbon and CurrentRibbon.
 */
function PulseRibbon() {
  const geometry = useMemo(
    () => createTwistedRibbonGeometry(PULSE_RIBBON_CONFIG),
    [],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  return (
    <mesh geometry={geometry} rotation={[0.12, 0.24, -0.28]} scale={1.02}>
      <meshPhysicalMaterial
        color="#ddd6fe"
        metalness={0.9}
        roughness={0.24}
        clearcoat={0.7}
        clearcoatRoughness={0.18}
        envMapIntensity={1.4}
        emissive="#2e1065"
        emissiveIntensity={0.08}
      />
    </mesh>
  )
}

export default PulseRibbon
