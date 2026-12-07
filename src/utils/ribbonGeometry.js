import * as THREE from 'three'

/**
 * Generates a closed, watertight 3D twisted ribbon BufferGeometry
 * using rotation-minimizing (Bishop) frames and a beveled superellipse profile.
 * All geometric parameters are passed explicitly via `config`.
 */
export function createTwistedRibbonGeometry(config) {
  const {
    controlPoints,
    closed,
    curveType,
    tension,
    pathSegments,
    radialSegments,
    twistTurns,
    twistWaveAmplitude,
    twistWaveFrequency,
    baseHalfWidth,
    widthWaveAmplitude,
    widthWavePhase,
    baseHalfThickness,
    thicknessWaveAmplitude,
    superellipseExponent,
    centerGeometry,
  } = config

  const curveVectors = controlPoints.map((pt) =>
    pt instanceof THREE.Vector3 ? pt : new THREE.Vector3(pt[0], pt[1], pt[2]),
  )

  const curve = new THREE.CatmullRomCurve3(
    curveVectors,
    closed,
    curveType,
    tension,
  )

  // Sample curve points and tangents
  const points = []
  const tangents = []
  for (let i = 0; i < pathSegments; i++) {
    const t = i / pathSegments
    points.push(curve.getPointAt(t))
    tangents.push(curve.getTangentAt(t).normalize())
  }

  // Build rotation-minimizing (Bishop) frames to avoid Frenet twisting artifacts
  const normals = new Array(pathSegments)
  const binormals = new Array(pathSegments)

  const initialRef =
    Math.abs(tangents[0].y) < 0.9
      ? new THREE.Vector3(0, 1, 0)
      : new THREE.Vector3(1, 0, 0)
  normals[0] = new THREE.Vector3()
    .crossVectors(initialRef, tangents[0])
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

  // Close the frame loop smoothly so start and end align with zero seam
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

  // Build vertices around each cross-section
  const positions = []
  const indices = []

  for (let i = 0; i < pathSegments; i++) {
    const t = i / pathSegments
    const center = points[i]
    const T = tangents[i]

    const twistAngle =
      frameMismatch * t +
      Math.PI * 2 * twistTurns * t +
      twistWaveAmplitude * Math.sin(Math.PI * 2 * twistWaveFrequency * t)

    const N = normals[i].clone().applyAxisAngle(T, twistAngle)
    const B = binormals[i].clone().applyAxisAngle(T, twistAngle)

    const halfWidth =
      baseHalfWidth +
      widthWaveAmplitude * Math.sin(Math.PI * 2 * t + widthWavePhase)
    const halfThickness =
      baseHalfThickness + thicknessWaveAmplitude * Math.cos(Math.PI * 2 * t)

    for (let j = 0; j < radialSegments; j++) {
      const phi = (j / radialSegments) * Math.PI * 2
      const cosP = Math.cos(phi)
      const sinP = Math.sin(phi)

      // Superellipse profile gives smoothly beveled edges
      const u =
        halfWidth *
        Math.sign(cosP) *
        Math.pow(Math.abs(cosP), superellipseExponent)
      const v =
        halfThickness *
        Math.sign(sinP) *
        Math.pow(Math.abs(sinP), superellipseExponent)

      const vx = center.x + N.x * u + B.x * v
      const vy = center.y + N.y * u + B.y * v
      const vz = center.z + N.z * u + B.z * v

      positions.push(vx, vy, vz)
    }
  }

  // Connect adjacent rings into a closed manifold (outward-facing winding)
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

  if (centerGeometry) {
    geometry.center()
  }

  return geometry
}
