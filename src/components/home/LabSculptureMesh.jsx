/**
 * DEVINTCO Gyro-Core 3D sculpture mesh:
 * 1. Central polished chrome sphere (primary focal point)
 * 2. Clear, tinted glass geometric prism around the central core
 * 3. Two intersecting, angled metallic orbital rings with cyan & violet accents
 */
function LabSculptureMesh() {
  return (
    <group position={[0, 0, 0]} scale={0.95}>
      {/* 1. Central polished chrome sphere */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[0.64, 64, 64]} />
        <meshPhysicalMaterial
          color="#eef4fb"
          metalness={1}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={2.2}
        />
      </mesh>

      {/* 2. Clear tinted glass geometric prism around the central core */}
      <mesh rotation={[0.35, 0.55, 0.2]} renderOrder={2}>
        <octahedronGeometry args={[1.18, 0]} />
        <meshPhysicalMaterial
          color="#a5f3fc"
          transparent
          opacity={0.22}
          roughness={0.05}
          metalness={0.08}
          ior={1.45}
          reflectivity={0.95}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={2.1}
          depthWrite={false}
        />
      </mesh>

      {/* Crisp brushed-silver wireframe cage accent around the glass prism */}
      <mesh rotation={[0.35, 0.55, 0.2]} renderOrder={3}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshBasicMaterial
          color="#cbd5e1"
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* 3. First angled orbital ring (Laboratory Cyan) */}
      <group rotation={[-0.55, 0.35, 0.4]}>
        <mesh>
          <torusGeometry args={[1.56, 0.022, 20, 100]} />
          <meshStandardMaterial
            color="#22d3ee"
            metalness={0.85}
            roughness={0.18}
            emissive="#06b6d4"
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh position={[1.56, 0, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#22d3ee"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>

      {/* 4. Second intersecting angled orbital ring (Electric Violet) */}
      <group rotation={[0.65, -0.4, -0.45]}>
        <mesh>
          <torusGeometry args={[1.42, 0.02, 20, 100]} />
          <meshStandardMaterial
            color="#8b5cf6"
            metalness={0.85}
            roughness={0.2}
            emissive="#7c3aed"
            emissiveIntensity={0.75}
          />
        </mesh>
        <mesh position={[-1.42, 0, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#8b5cf6"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>
    </group>
  )
}

export default LabSculptureMesh
