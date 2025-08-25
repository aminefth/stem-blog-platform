'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function AnimatedSphere({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.1, 32, 32]} />
      <meshStandardMaterial
        color="#8b5cf6"
        transparent
        opacity={0.6}
        emissive="#8b5cf6"
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(2000 * 3)
    for (let i = 0; i < 2000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return positions
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.05
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.075
    }
  })

  return (
    <Points ref={pointsRef} positions={particlesPosition} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#a855f7"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  )
}

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      <AnimatedSphere position={[-2, 1, -1]} />
      <AnimatedSphere position={[2, -1, 1]} />
      <AnimatedSphere position={[0, 2, -2]} />
      <AnimatedSphere position={[-1, -2, 0]} />
      
      {/* DNA Helix-like structure */}
      {Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * Math.PI * 4
        const y = (i - 10) * 0.3
        return (
          <group key={i}>
            <mesh position={[Math.cos(angle) * 1.5, y, Math.sin(angle) * 1.5]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial color="#ec4899" transparent opacity={0.7} />
            </mesh>
            <mesh position={[Math.cos(angle + Math.PI) * 1.5, y, Math.sin(angle + Math.PI) * 1.5]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial color="#3b82f6" transparent opacity={0.7} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        
        <ParticleField />
        <FloatingGeometry />
        
        {/* Subtle fog for depth */}
        <fog attach="fog" args={['#000000', 5, 15]} />
      </Canvas>
    </div>
  )
}
