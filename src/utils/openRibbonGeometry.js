import * as THREE from 'three'

/**
 * Generates a watertight, solid open-ended 3D ribbon BufferGeometry
 * with rotation-minimizing (Bishop) frames, tapered ends, and beveled edges.
 */
export function createOpenRibbonGeometry(config) {
  const {
    controlPoints,
    tension = 0.5,
    pathSegments = 180,
    radialSegments = 20,
    twistStart = -0.3,
    twistTotal = 1.6,
    maxHalfWidth = 0.26,
    minHalfWidth = 0.015,
    taperPower = 0.45,
    maxHalfThickness = 0.032,
    minHalfThickness = 0.008,
    superellipseExponent = 0.34,
  } = config

  const curveVectors = controlPoints.map((pt) =>
    pt instanceof THREE.Vector3 ? pt : new THREE.Vector3(pt[0], pt[1], pt[2]),
  )

  const curve = new THREE.CatmullRomCurve3(
    curveVectors,
    false,
    'catmullrom',
    tension,
  )

  const points = []
  const tangents = []
  for (let i = 0; i <= pathSegments; i++) {
    const t = i / pathSegments
    points.push(curve.getPointAt(t))
    tangents.push(curve.getTangentAt(t).normalize())
  }

  // Rotation-minimizing (Bishop) frames
  const normals = new Array(pathSegments + 1)
  const binormals = new Array(pathSegments + 1)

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

  for (let i = 0; i <= pathSegments; i++) {
    const t = i / pathSegments
    const center = points[i]
    const T = tangents[i]

    const twistAngle = twistStart + twistTotal * t
    const N = normals[i].clone().applyAxisAngle(T, twistAngle)
    const B = binormals[i].clone().applyAxisAngle(T, twistAngle)

    const taper = Math.pow(Math.sin(Math.PI * t), taperPower)
    const halfWidth = minHalfWidth + (maxHalfWidth - minHalfWidth) * taper
    const halfThickness =
      minHalfThickness + (maxHalfThickness - minHalfThickness) * taper

    for (let j = 0; j < radialSegments; j++) {
      const phi = (j / radialSegments) * Math.PI * 2
      const cosP = Math.cos(phi)
      const sinP = Math.sin(phi)

      const u =
        halfWidth *
        Math.sign(cosP) *
        Math.pow(Math.abs(cosP), superellipseExponent)
      const v =
        halfThickness *
        Math.sign(sinP) *
        Math.pow(Math.abs(sinP), superellipseExponent)

      positions.push(
        center.x + N.x * u + B.x * v,
        center.y + N.y * u + B.y * v,
        center.z + N.z * u + B.z * v,
      )
    }
  }

  // Side faces (outward-facing winding)
  for (let i = 0; i < pathSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const nextJ = (j + 1) % radialSegments

      const a = i * radialSegments + j
      const b = i * radialSegments + nextJ
      const c = (i + 1) * radialSegments + j
      const d = (i + 1) * radialSegments + nextJ

      indices.push(a, b, c)
      indices.push(c, b, d)
    }
  }

  // Cap start end (t = 0)
  const startCenterIndex = positions.length / 3
  positions.push(points[0].x, points[0].y, points[0].z)
  for (let j = 0; j < radialSegments; j++) {
    const nextJ = (j + 1) % radialSegments
    indices.push(startCenterIndex, nextJ, j)
  }

  // Cap far end (t = 1)
  const endCenterIndex = positions.length / 3
  const lastRingOffset = pathSegments * radialSegments
  positions.push(
    points[pathSegments].x,
    points[pathSegments].y,
    points[pathSegments].z,
  )
  for (let j = 0; j < radialSegments; j++) {
    const nextJ = (j + 1) % radialSegments
    indices.push(endCenterIndex, lastRingOffset + j, lastRingOffset + nextJ)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()

  return geometry
}
