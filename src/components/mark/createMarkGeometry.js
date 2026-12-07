import { Box3, ExtrudeGeometry, Vector3 } from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export const MARK_HEIGHT = 4.5

const DEFAULTS = {
  height: MARK_HEIGHT,
  depth: 0.45,
  steps: 1,
  bevelThickness: 0.035,
  bevelSize: 0.025,
  bevelSegments: 4,
  curveSegments: 16,
  creaseAngle: (32 * Math.PI) / 180,
}

function parseParts(svgText) {
  const { paths } = new SVGLoader().parse(svgText)
  const parts = []
  paths.forEach((path, index) => {
    // SVGLoader.createShapes() is deprecated since r185; ShapePath.toShapes() honours fill-rule.
    const shapes = typeof path.toShapes === 'function' ? path.toShapes() : SVGLoader.createShapes(path)
    if (!shapes.length) return
    parts.push({ id: path.userData?.node?.id || `part-${index}`, shapes })
  })
  return parts
}

function measureHeight(parts, curveSegments) {
  let minY = Infinity
  let maxY = -Infinity
  for (const { shapes } of parts) {
    for (const shape of shapes) {
      for (const point of shape.getPoints(curveSegments)) {
        if (point.y < minY) minY = point.y
        if (point.y > maxY) maxY = point.y
      }
    }
  }
  return maxY - minY
}

// SVG is Y-down. Mirror Y, then swap two vertices per triangle so faces stay outward-facing.
function flipYAndRewind(geometry) {
  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i++) position.setY(i, -position.getY(i))

  for (const name of ['position', 'uv']) {
    const attribute = geometry.attributes[name]
    if (!attribute) continue
    const { array, itemSize } = attribute
    for (let v = 0; v < attribute.count; v += 3) {
      for (let k = 0; k < itemSize; k++) {
        const a = (v + 1) * itemSize + k
        const b = (v + 2) * itemSize + k
        const tmp = array[a]
        array[a] = array[b]
        array[b] = tmp
      }
    }
    attribute.needsUpdate = true
  }
}

// Caps must stay perfectly flat, otherwise chrome reflections swim across the faces.
function flattenCaps(geometry) {
  const caps = geometry.groups.find((group) => group.materialIndex === 0)
  if (!caps) return
  geometry.computeBoundingBox()
  const midZ = (geometry.boundingBox.min.z + geometry.boundingBox.max.z) / 2
  const position = geometry.attributes.position
  const normal = geometry.attributes.normal
  for (let i = caps.start; i < caps.start + caps.count; i++) {
    normal.setXYZ(i, 0, 0, position.getZ(i) > midZ ? 1 : -1)
  }
  normal.needsUpdate = true
}

/**
 * Builds one ExtrudeGeometry per SVG path (d, k, dot), centred and normalised
 * to `height` world units tall. Material groups: 0 = flat caps, 1 = walls + bevels.
 */
export function createMarkGeometry(svgText, overrides = {}) {
  const o = { ...DEFAULTS, ...overrides }
  const parts = parseParts(svgText)
  if (!parts.length) throw new Error('createMarkGeometry: SVG contained no fillable paths')

  // Extrusion settings are authored in world units; shapes live in SVG units.
  const toSvg = measureHeight(parts, o.curveSegments) / o.height

  const built = parts.map(({ id, shapes }) => {
    const geometry = new ExtrudeGeometry(shapes, {
      depth: o.depth * toSvg,
      steps: o.steps,
      curveSegments: o.curveSegments,
      bevelEnabled: true,
      bevelThickness: o.bevelThickness * toSvg,
      bevelSize: o.bevelSize * toSvg,
      // Pull the front/back caps in so the side wall sits exactly on the SVG outline.
      bevelOffset: -o.bevelSize * toSvg,
      bevelSegments: o.bevelSegments,
    })
    flipYAndRewind(geometry)
    const smooth = toCreasedNormals(geometry, o.creaseAngle)
    flattenCaps(smooth)
    return { id, geometry: smooth }
  })

  const box = new Box3()
  for (const { geometry } of built) {
    geometry.computeBoundingBox()
    box.union(geometry.boundingBox)
  }
  const center = box.getCenter(new Vector3())
  const scale = o.height / (box.max.y - box.min.y)

  for (const { geometry } of built) {
    geometry.translate(-center.x, -center.y, -center.z)
    geometry.scale(scale, scale, scale)
    geometry.computeBoundingBox()
    geometry.computeBoundingSphere()
  }

  const size = box.getSize(new Vector3()).multiplyScalar(scale)

  return {
    parts: built,
    size,
    dispose() {
      built.forEach(({ geometry }) => geometry.dispose())
    },
  }
}
