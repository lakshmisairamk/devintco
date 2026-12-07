import { useEffect, useMemo } from 'react'
import { AddEquation, CustomBlending, OneFactor, WebGLCubeRenderTarget, ZeroFactor } from 'three'

// Invisible "studio wall" that only catches coloured light and the mark's coloured shadows.
// Blended additively onto the page (alpha untouched), so unlit areas stay perfectly transparent
// and the CSS atmosphere behind the canvas shows through.
export default function LivingMarkBackdrop() {
  // scene.environment would otherwise flood the wall with flat light. A black 1px cube map
  // assigned to the material overrides it, so only the coloured spot lights reach the wall.
  const blackEnv = useMemo(() => new WebGLCubeRenderTarget(1), [])
  useEffect(() => () => blackEnv.dispose(), [blackEnv])

  return (
    <mesh position={[0, 0, -1.9]} receiveShadow renderOrder={-1}>
      <planeGeometry args={[70, 70]} />
      <meshLambertMaterial
        color="#9aa6c8"
        reflectivity={0}
        envMap={blackEnv.texture}
        envMapIntensity={0}
        transparent
        depthWrite={false}
        blending={CustomBlending}
        blendEquation={AddEquation}
        blendSrc={OneFactor}
        blendDst={OneFactor}
        blendSrcAlpha={ZeroFactor}
        blendDstAlpha={OneFactor}
      />
    </mesh>
  )
}
