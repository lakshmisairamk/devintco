import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * Generates an organic, broad open ribbon BufferGeometry with:
 * - Camera-aware Bishop frames (prevents flat/edge-on stretches)
 * - Gradual asymmetrical width variation along the path
 * - Smooth multi-ring hemispherical end caps for sculptural rounded ends
 */
function createBroadSculptedRibbon({
  controlPoints,
  maxHalfWidth,
  minHalfWidth,
  widthWave = 0.03,
  widthPhase = 0.4,
  maxHalfThickness,
  minHalfThickness,
  twistStart,
  twistTotal,
  pathSegments = 220,
  radialSegments = 28,
}) {
  const curveVectors = controlPoints.map(
    ([x, y, z]) => new THREE.Vector3(x, y, z),
  )
  const curve = new THREE.CatmullRomCurve3(
    curveVectors,
    false,
    'catmullrom',
    0.55,
  )

  const points = []
  const tangents = []
  for (let i = 0; i <= pathSegments; i++) {
    const t = i / pathSegments
    points.push(curve.getPointAt(t))
    tangents.push(curve.getTangentAt(t).normalize())
  }

  // Camera-aware Bishop frames keep broad surfaces facing the [1.85, 1.05, 4.95] view
  const normals = new Array(pathSegments + 1)
  const binormals = new Array(pathSegments + 1)

  const cameraFacingRef = new THREE.Vector3(0.35, 0.2, 0.92).normalize()
  normals[0] = new THREE.Vector3()
    .crossVectors(cameraFacingRef, tangents[0])
    .normalize()
  binormals[0] = new THREE.Vector3()
    .crossVectors(tangents[0], normals[0])
    .normalize()

  for (let i = 1; i <= pathSegments; i++) {
    const prevT = tangents[i - 1]
    const currT = tangents[i]
    const prevN = normals[i - 1].clone()

    const rotAxis = new THREE.Vector3().crossVectors(prevT, currT)
    if (rotAxis.lengthSq() > 1e-10) {
      rotAxis.normalize()
      const angle = Math.acos(THREE.MathUtils.clamp(prevT.dot(currT), -1, 1))
      prevN.applyAxisAngle(rotAxis, angle)
    }

    normals[i] = prevN.normalize()
    binormals[i] = new THREE.Vector3()
      .crossVectors(currT, normals[i])
      .normalize()
  }

  const positions = []
  const indices = []

  const getProfileAt = (t) => {
    const envelope = Math.pow(Math.sin(Math.PI * t), 0.28)
    const organicSwell = widthWave * Math.sin(Math.PI * 2 * t + widthPhase)
    const halfWidth = Math.max(
      minHalfWidth,
      minHalfWidth + (maxHalfWidth - minHalfWidth + organicSwell) * envelope,
    )
    const halfThickness =
      minHalfThickness + (maxHalfThickness - minHalfThickness) * envelope
    return { halfWidth, halfThickness }
  }

  const pushCrossSectionRing = (center, N, B, halfWidth, halfThickness) => {
    for (let j = 0; j < radialSegments; j++) {
      const phi = (j / radialSegments) * Math.PI * 2
      const cosP = Math.cos(phi)
      const sinP = Math.sin(phi)

      const u = halfWidth * Math.sign(cosP) * Math.pow(Math.abs(cosP), 0.48)
      const v =
        halfThickness * Math.sign(sinP) * Math.pow(Math.abs(sinP), 0.48)

      positions.push(
        center.x + N.x * u + B.x * v,
        center.y + N.y * u + B.y * v,
        center.z + N.z * u + B.z * v,
      )
    }
  }

  const startFrames = []
  for (let i = 0; i <= pathSegments; i++) {
    const t = i / pathSegments
    const center = points[i]
    const T = tangents[i]

    const twistAngle =
      twistStart + twistTotal * t + 0.18 * Math.sin(Math.PI * 2 * t)
    const N = normals[i].clone().applyAxisAngle(T, twistAngle)
    const B = binormals[i].clone().applyAxisAngle(T, twistAngle)
    const { halfWidth, halfThickness } = getProfileAt(t)

    if (i === 0 || i === pathSegments) {
      startFrames.push({ center, T, N, B, halfWidth, halfThickness })
    }

    pushCrossSectionRing(center, N, B, halfWidth, halfThickness)
  }

  const connectRings = (ringAOffset, ringBOffset) => {
    for (let j = 0; j < radialSegments; j++) {
      const nextJ = (j + 1) % radialSegments
      const a = ringAOffset + j
      const b = ringAOffset + nextJ
      const c = ringBOffset + j
      const d = ringBOffset + nextJ

      indices.push(a, b, c)
      indices.push(c, b, d)
    }
  }

  for (let i = 0; i < pathSegments; i++) {
    connectRings(i * radialSegments, (i + 1) * radialSegments)
  }

  // Multi-ring hemispherical dome caps for naturally rounded sculptural ends
  const domeSteps = 3
  const domeLength = 0.085

  // Start cap (t = 0, extending along -T)
  const s0 = startFrames[0]
  let prevStartOffset = 0
  for (let s = 1; s <= domeSteps; s++) {
    const frac = s / (domeSteps + 1)
    const scale = Math.cos(frac * (Math.PI / 2))
    const offsetDist = Math.sin(frac * (Math.PI / 2)) * domeLength
    const capCenter = s0.center.clone().addScaledVector(s0.T, -offsetDist)
    const ringOffset = positions.length / 3
    pushCrossSectionRing(
      capCenter,
      s0.N,
      s0.B,
      s0.halfWidth * scale,
      s0.halfThickness * scale,
    )
    connectRings(ringOffset, prevStartOffset)
    prevStartOffset = ringOffset
  }
  const startTip = s0.center.clone().addScaledVector(s0.T, -domeLength)
  const startTipIdx = positions.length / 3
  positions.push(startTip.x, startTip.y, startTip.z)
  for (let j = 0; j < radialSegments; j++) {
    const nextJ = (j + 1) % radialSegments
    indices.push(startTipIdx, prevStartOffset + nextJ, prevStartOffset + j)
  }

  // End cap (t = 1, extending along +T)
  const s1 = startFrames[1]
  let prevEndOffset = pathSegments * radialSegments
  for (let s = 1; s <= domeSteps; s++) {
    const frac = s / (domeSteps + 1)
    const scale = Math.cos(frac * (Math.PI / 2))
    const offsetDist = Math.sin(frac * (Math.PI / 2)) * domeLength
    const capCenter = s1.center.clone().addScaledVector(s1.T, offsetDist)
    const ringOffset = positions.length / 3
    pushCrossSectionRing(
      capCenter,
      s1.N,
      s1.B,
      s1.halfWidth * scale,
      s1.halfThickness * scale,
    )
    connectRings(prevEndOffset, ringOffset)
    prevEndOffset = ringOffset
  }
  const endTip = s1.center.clone().addScaledVector(s1.T, domeLength)
  const endTipIdx = positions.length / 3
  positions.push(endTip.x, endTip.y, endTip.z)
  for (let j = 0; j < radialSegments; j++) {
    const nextJ = (j + 1) % radialSegments
    indices.push(endTipIdx, prevEndOffset + j, prevEndOffset + nextJ)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()

  return geometry
}

// 1. Primary — Dominant broad polished silver chrome
const PRIMARY_SWEEP = {
  controlPoints: [
    [-1.54, -0.58, 0.3],
    [-0.48, 0.66, 0.62],
    [0.56, 0.78, -0.36],
    [1.58, 0.1, -0.52],
  ],
  maxHalfWidth: 0.36,
  minHalfWidth: 0.13,
  widthWave: 0.045,
  widthPhase: 0.3,
  maxHalfThickness: 0.052,
  minHalfThickness: 0.022,
  twistStart: -0.35,
  twistTotal: 1.25,
}

// 2. Secondary — Flowing cyan-silver counter-sweep
const SECONDARY_COUNTER = {
  controlPoints: [
    [-1.42, 0.72, -0.44],
    [-0.46, 0.14, -0.58],
    [0.48, -0.68, 0.56],
    [1.42, -0.38, 0.24],
  ],
  maxHalfWidth: 0.21,
  minHalfWidth: 0.08,
  widthWave: 0.03,
  widthPhase: 1.2,
  maxHalfThickness: 0.034,
  minHalfThickness: 0.016,
  twistStart: 0.25,
  twistTotal: -1.1,
}

// 3. Tertiary — Narrower violet-accented structural weaver
const TERTIARY_WEAVER = {
  controlPoints: [
    [-1.18, -0.18, -0.62],
    [-0.32, -0.84, -0.22],
    [0.86, 0.16, 0.64],
    [1.28, 0.82, 0.14],
  ],
  maxHalfWidth: 0.115,
  minHalfWidth: 0.045,
  widthWave: 0.02,
  widthPhase: 0.8,
  maxHalfThickness: 0.024,
  minHalfThickness: 0.012,
  twistStart: -0.2,
  twistTotal: 1.35,
}

/**
 * Stage B.4G — Refined Horizon Nexus Sculpture:
 * Larger footprint, clear 3-tier hierarchy, spacious organic negative space,
 * and naturally rounded sculptural ends.
 */
function HorizonNexusSculpture() {
  const primaryGeo = useMemo(
    () => createBroadSculptedRibbon(PRIMARY_SWEEP),
    [],
  )
  const secondaryGeo = useMemo(
    () => createBroadSculptedRibbon(SECONDARY_COUNTER),
    [],
  )
  const tertiaryGeo = useMemo(
    () => createBroadSculptedRibbon(TERTIARY_WEAVER),
    [],
  )

  useEffect(() => {
    return () => {
      primaryGeo.dispose()
      secondaryGeo.dispose()
      tertiaryGeo.dispose()
    }
  }, [primaryGeo, secondaryGeo, tertiaryGeo])

  return (
    <group position={[0, -0.02, 0]} scale={1.14}>
      {/* 1. Primary — Dominant Broad Polished Silver Chrome */}
      <mesh geometry={primaryGeo}>
        <meshPhysicalMaterial
          color="#f4f7fb"
          metalness={0.97}
          roughness={0.12}
          clearcoat={0.95}
          clearcoatRoughness={0.08}
          envMapIntensity={1.9}
        />
      </mesh>

      {/* 2. Secondary — Flowing Cyan-Silver */}
      <mesh geometry={secondaryGeo}>
        <meshPhysicalMaterial
          color="#d4f0f8"
          metalness={0.93}
          roughness={0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.14}
          envMapIntensity={1.5}
          emissive="#083344"
          emissiveIntensity={0.06}
        />
      </mesh>

      {/* 3. Tertiary — Narrower Violet-Titanium Accent */}
      <mesh geometry={tertiaryGeo}>
        <meshPhysicalMaterial
          color="#e0d9fa"
          metalness={0.9}
          roughness={0.24}
          clearcoat={0.72}
          clearcoatRoughness={0.18}
          envMapIntensity={1.35}
          emissive="#2e1065"
          emissiveIntensity={0.07}
        />
      </mesh>
    </group>
  )
}

export default HorizonNexusSculpture
