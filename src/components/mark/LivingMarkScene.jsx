import { Canvas } from '@react-three/fiber'
import LivingMark from './LivingMark'
import LivingMarkBackdrop from './LivingMarkBackdrop'
import LivingMarkLighting from './LivingMarkLighting'
import { detectLowQuality } from './markLayout'

const QUALITY = detectLowQuality() ? 'low' : 'high'

// frameloop: 'always' while animating and on screen, 'never' when scrolled away, 'demand' for static/reduced motion.
export default function LivingMarkScene({ onContextLost, onReady, motion = true, active = true }) {
  return (
    <Canvas
      frameloop={motion ? (active ? 'always' : 'never') : 'demand'}
      shadows="percentage"
      dpr={QUALITY === 'low' ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0, 9.2], fov: 35, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault()
          onContextLost?.()
        })
      }}
    >
      <LivingMarkLighting motion={motion} quality={QUALITY} />
      <LivingMarkBackdrop />
      <LivingMark motion={motion} quality={QUALITY} onReady={onReady} />
    </Canvas>
  )
}
