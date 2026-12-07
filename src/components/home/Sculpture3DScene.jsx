import { Environment, Lightformer } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import LabSculptureMesh from './LabSculptureMesh'

/**
 * Isolated React Three Fiber scene for DEVINTCO's 3D sculptures.
 * Uses a full-sphere studio reflection environment (neutral silver softboxes
 * + subtle cyan/violet accents) so polished chrome reflects broad highlights
 * across its main surfaces while keeping the laboratory background dark.
 */
function Sculpture3DScene({ children }) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [1.85, 1.05, 4.95], fov: 40 }}
        onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Restrained laboratory lighting */}
        <ambientLight intensity={0.35} color="#cbd5e1" />
        <directionalLight
          position={[4, 5, 5]}
          intensity={2.0}
          color="#f8fafc"
        />
        <directionalLight
          position={[-4, -2, 4]}
          intensity={0.9}
          color="#e2e8f0"
        />
        <pointLight
          position={[-3.8, -2.2, 3.0]}
          intensity={10}
          distance={12}
          color="#7c3aed"
        />
        <pointLight
          position={[3.6, 2.2, 3.0]}
          intensity={10}
          distance={12}
          color="#22d3ee"
        />

        {/* Studio cubemap environment for broad silver chrome reflections */}
        <Environment resolution={256}>
          {/* Soft dark-slate ambient dome so chrome never reflects a pure black void */}
          <mesh scale={40}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial color="#1b2436" side={THREE.BackSide} />
          </mesh>

          {/* Broad overhead white/silver studio softbox */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#f8fafc"
            position={[0, 5, 2.5]}
            scale={[12, 6, 1]}
            rotation={[Math.PI / 2.6, 0, 0]}
          />

          {/* Broad front-left silver fill panel (lights main front faces) */}
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#e2e8f0"
            position={[-4.5, 1.5, 5.5]}
            scale={[8, 7, 1]}
            rotation={[0, Math.PI / 4, 0]}
          />

          {/* Broad front-right silver fill panel */}
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#f1f5f9"
            position={[4.5, -0.5, 5.5]}
            scale={[8, 7, 1]}
            rotation={[0, -Math.PI / 4, 0]}
          />

          {/* Lower bounce fill so undersides read as metallic silver */}
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#94a3b8"
            position={[0, -5, 2]}
            scale={[12, 6, 1]}
            rotation={[-Math.PI / 2.4, 0, 0]}
          />

          {/* Restrained cyan rim accent */}
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#22d3ee"
            position={[5.5, 2.2, -1]}
            scale={[3, 7, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />

          {/* Restrained electric violet rim accent */}
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#8b5cf6"
            position={[-5.5, -1.8, -1]}
            scale={[3, 7, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />
        </Environment>

        {children || <LabSculptureMesh />}
      </Canvas>
    </div>
  )
}

export default Sculpture3DScene
