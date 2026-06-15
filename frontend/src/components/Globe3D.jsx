import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

/**
 * AnimatedGlobe — Wireframe sphere with glowing edges and orbiting particles.
 */
function AnimatedGlobe() {
  const globeRef = useRef()
  const particlesRef = useRef()

  // Generate random particle positions on a sphere surface
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(200 * 3)
    for (let i = 0; i < 200; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.2 + Math.random() * 0.3
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    return positions
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.15
      globeRef.current.rotation.x = Math.sin(t * 0.1) * 0.1
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.08
    }
  })

  return (
    <group>
      {/* Main wireframe globe */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh ref={globeRef}>
          <sphereGeometry args={[2, 32, 32]} />
          <meshBasicMaterial
            color="#00e5ff"
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>
      </Float>

      {/* Inner glow sphere */}
      <mesh>
        <sphereGeometry args={[1.95, 32, 32]} />
        <meshBasicMaterial
          color="#b44aff"
          transparent
          opacity={0.03}
        />
      </mesh>

      {/* Orbiting particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={200}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00e5ff"
          size={0.03}
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>

      {/* Latitude rings */}
      {[-0.8, 0, 0.8].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[
            Math.sqrt(4 - y * y) - 0.005,
            Math.sqrt(4 - y * y) + 0.005,
            64
          ]} />
          <meshBasicMaterial
            color="#b44aff"
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Globe3D — Canvas wrapper for the 3D globe scene.
 */
function Globe3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <Stars
        radius={50}
        depth={80}
        count={500}
        factor={3}
        fade
        speed={0.5}
      />
      <AnimatedGlobe />
    </Canvas>
  )
}

export default Globe3D
