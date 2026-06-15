import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Nebula — Soft glowing cloud using transparent spheres to simulate nebula/galaxy.
 */
function Nebula({ position, color, scale = 1, speed = 0.3 }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (ref.current) {
      ref.current.rotation.z = t * speed * 0.1
      ref.current.scale.setScalar(scale + Math.sin(t * speed) * 0.05)
    }
  })

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.04} side={THREE.BackSide} />
    </mesh>
  )
}

/**
 * GalaxySpiral — Spiral particle system resembling a galaxy.
 */
function GalaxySpiral({ position = [0, 0, -10], count = 3000, size = 0.02, radius = 5 }) {
  const ref = useRef()

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const colorInner = new THREE.Color('#00e5ff')
    const colorOuter = new THREE.Color('#b44aff')
    const colorTip = new THREE.Color('#ff4a8d')

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const armAngle = (i % 3) * ((2 * Math.PI) / 3)
      const dist = Math.random() * radius
      const spinAngle = dist * 2.5
      const randomness = 0.3

      pos[i3] = Math.cos(armAngle + spinAngle) * dist + (Math.random() - 0.5) * randomness * dist
      pos[i3 + 1] = (Math.random() - 0.5) * 0.4 * (1 - dist / radius)
      pos[i3 + 2] = Math.sin(armAngle + spinAngle) * dist + (Math.random() - 0.5) * randomness * dist

      const mixRatio = dist / radius
      const mixedColor = colorInner.clone()
      if (mixRatio < 0.5) {
        mixedColor.lerp(colorOuter, mixRatio * 2)
      } else {
        mixedColor.copy(colorOuter).lerp(colorTip, (mixRatio - 0.5) * 2)
      }
      col[i3] = mixedColor.r
      col[i3 + 1] = mixedColor.g
      col[i3 + 2] = mixedColor.b
    }
    return { positions: pos, colors: col }
  }, [count, radius])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.05
    }
  })

  return (
    <group position={position} rotation={[0.8, 0, 0.3]}>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={size} vertexColors transparent opacity={0.8} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  )
}

/**
 * ShootingStar — A single streak that flies across the viewport.
 */
function ShootingStar() {
  const ref = useRef()
  const speed = useMemo(() => 0.5 + Math.random() * 1.5, [])
  const startPos = useMemo(() => [
    (Math.random() - 0.5) * 40,
    10 + Math.random() * 10,
    -15 - Math.random() * 20,
  ], [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = (clock.getElapsedTime() * speed) % 8
    ref.current.position.x = startPos[0] + t * 4
    ref.current.position.y = startPos[1] - t * 3
    ref.current.position.z = startPos[2]
    ref.current.material.opacity = t < 1 ? t : t > 6 ? Math.max(0, 1 - (t - 6) / 2) : 0.7
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.02, 6, 6]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0} />
    </mesh>
  )
}

/**
 * FloatingDust — Ambient tiny particles drifting slowly.
 */
function FloatingDust({ count = 500 }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40
    }
    return pos
  }, [count])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.01
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.02) * 0.02
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#8888ff" size={0.015} transparent opacity={0.4} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/**
 * StarfieldBackground — Full-screen persistent 3D starfield with galaxies and nebulae.
 * Renders behind all page content.
 */
function StarfieldBackground() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 0,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#06060f']} />

        {/* Dense star layers */}
        <Stars radius={80} depth={100} count={6000} factor={4} fade speed={0.4} />
        <Stars radius={50} depth={60} count={3000} factor={6} fade speed={0.2} />
        <Stars radius={30} depth={40} count={1500} factor={2} fade speed={0.8} />

        {/* Galaxy spirals */}
        <GalaxySpiral position={[-8, 4, -25]} count={4000} radius={6} size={0.018} />
        <GalaxySpiral position={[12, -5, -30]} count={2500} radius={4} size={0.015} />

        {/* Nebula clouds */}
        <Nebula position={[-5, 3, -15]} color="#00e5ff" scale={2.5} speed={0.2} />
        <Nebula position={[6, -2, -20]} color="#b44aff" scale={3} speed={0.15} />
        <Nebula position={[0, 5, -18]} color="#ff4a8d" scale={2} speed={0.25} />
        <Nebula position={[-8, -4, -12]} color="#4a6aff" scale={1.8} speed={0.3} />

        {/* Floating ambient dust */}
        <FloatingDust count={600} />

        {/* Shooting stars */}
        {Array.from({ length: 4 }).map((_, i) => (
          <ShootingStar key={i} />
        ))}
      </Canvas>
    </div>
  )
}

export default StarfieldBackground
