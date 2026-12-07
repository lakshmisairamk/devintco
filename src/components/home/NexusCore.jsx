import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * Generates ONE continuous, broad, asymmetric chrome sculpture:
 * - Spacious organic central negative-space opening
 * - Lower-left/bottom cradle with fuller depth, curvature, and volume
 * - Sleeker, better-integrated upper-right fold and lower-profile upper-left arc
 * - Smooth 2*PI roll + overlapping front-to-back depth curvature
 */
function createNexusCoreGeometry() {
  const pathSegments = 300
  const radialSegments = 30

  const sampleCurvePoint = (theta) => {
    const x =
      1.04 * Math.cos(theta) +
      0.24 * Math.cos(2 * theta + 0.85) -
      0.09 * Math.sin(3 * theta)
    const y =
      0.84 * Math.sin(theta) -
      0.18 * Math.sin(2 * theta - 0.2) -
      0.06 * Math.cos(theta) +
      0.06 * Math.cos(3 * theta)
    const z =
      0.72 * Math.sin(2 * theta + 0.55) + 0.3 * Math.cos(3 * theta - 0.35)
    return new THREE.Vector3(x, y, z)
  }

  const points = []
  const tangents = []
  const eps = 0.001

  for (let i = 0; i < pathSegments; i++) {
    const theta = (i / pathSegments) * Math.PI * 2
    points.push(sampleCurvePoint(theta))

    const pPrev = sampleCurvePoint(theta - eps)
    const pNext = sampleCurvePoint(theta + eps)
    tangents.push(pNext.sub(pPrev).normalize())
  }

  // Rotation-minimizing (Bishop) frames starting with camera-facing orientation
  const normals = new Array(pathSegments)
  const binormals = new Array(pathSegments)

  const cameraFacingRef = new THREE.Vector3(0.35, 0.2, 0.92).normalize()
  normals[0] = new THREE.Vector3()
    .crossVectors(cameraFacingRef, tangents[0])
    .normalize()
  binormals[0] = new THREE.Vector3()
    .crossVectors(tangents[0], normals[0])
    .normalize()

  for (let i = 1; i < pathSegments; i++) {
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

  // Distribute loop-closure frame mismatch smoothly around the closed loop
  const lastT = tangents[pathSegments - 1]
  const firstT = tangents[0]
  const closedNormal = normals[pathSegments - 1].clone()
  const closeAxis = new THREE.Vector3().crossVectors(lastT, firstT)
  if (closeAxis.lengthSq() > 1e-10) {
    closeAxis.normalize()
    const closeAngle = Math.acos(
      THREE.MathUtils.clamp(lastT.dot(firstT), -1, 1),
    )
    closedNormal.applyAxisAngle(closeAxis, closeAngle)
  }

  let frameMismatch = Math.acos(
    THREE.MathUtils.clamp(closedNormal.dot(normals[0]), -1, 1),
  )
  const mismatchCross = new THREE.Vector3().crossVectors(
    closedNormal,
    normals[0],
  )
  if (mismatchCross.dot(firstT) < 0) {
    frameMismatch = -frameMismatch
  }

  const positions = []
  const indices = []

  for (let i = 0; i < pathSegments; i++) {
    const t = i / pathSegments
    const theta = t * Math.PI * 2
    const center = points[i]
    const T = tangents[i]

    // Continuous 2*PI roll + overlapping secondary surface curvature
    const twistAngle =
      frameMismatch * t + theta + 0.38 * Math.sin(2 * theta + 0.4)
    const N = normals[i].clone().applyAxisAngle(T, twistAngle)
    const B = binormals[i].clone().applyAxisAngle(T, twistAngle)

    // Sleeker upper-right, fuller lower-left & bottom cradle
    const halfWidth =
      0.3 +
      0.075 * Math.sin(theta - 2.45) +
      0.04 * Math.sin(2 * theta + 0.5)
    const halfThickness = 0.048 + 0.01 * Math.cos(theta - 4.0)

    for (let j = 0; j < radialSegments; j++) {
      const phi = (j / radialSegments) * Math.PI * 2
      const cosP = Math.cos(phi)
      const sinP = Math.sin(phi)

      const u = halfWidth * Math.sign(cosP) * Math.pow(Math.abs(cosP), 0.45)
      const v =
        halfThickness * Math.sign(sinP) * Math.pow(Math.abs(sinP), 0.45)

      positions.push(
        center.x + N.x * u + B.x * v,
        center.y + N.y * u + B.y * v,
        center.z + N.z * u + B.z * v,
      )
    }
  }

  // Closed manifold side faces (outward-facing winding)
  for (let i = 0; i < pathSegments; i++) {
    const nextI = (i + 1) % pathSegments
    for (let j = 0; j < radialSegments; j++) {
      const nextJ = (j + 1) % radialSegments

      const a = i * radialSegments + j
      const b = i * radialSegments + nextJ
      const c = nextI * radialSegments + j
      const d = nextI * radialSegments + nextJ

      indices.push(a, b, c)
      indices.push(c, b, d)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  geometry.center()

  return geometry
}

/**
 * Stage B.4E — "CHROME NEXUS CORE"
 * Broad, immersive, asymmetric chrome artifact (static isolated preview).
 */
function NexusCore() {
  const geometry = useMemo(() => createNexusCoreGeometry(), [])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  return (
    <mesh geometry={geometry} rotation={[0.14, -0.24, 0.05]} scale={1.28}>
      <meshPhysicalMaterial
        color="#f4f7fb"
        metalness={0.96}
        roughness={0.14}
        clearcoat={0.92}
        clearcoatRoughness={0.09}
        envMapIntensity={1.85}
      />
    </mesh>
  )
}

export default NexusCore
