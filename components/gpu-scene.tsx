'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const GRAPHITE = '#1d201b'
const TITANIUM = '#b8ab94'
const LIME = '#7ac70c'

function Fan({ position, speed = 1 }: { position: [number, number, number]; speed?: number }) {
  const rotor = useRef<THREE.Group>(null)
  const blades = useMemo(() => Array.from({ length: 9 }, (_, i) => (i / 9) * Math.PI * 2), [])

  useFrame((_, delta) => {
    if (rotor.current) rotor.current.rotation.z -= delta * 6 * speed
  })

  return (
    <group position={position}>
      <mesh>
        <torusGeometry args={[0.92, 0.06, 16, 64]} />
        <meshStandardMaterial color={TITANIUM} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <circleGeometry args={[0.9, 48]} />
        <meshStandardMaterial color="#070806" />
      </mesh>
      <group ref={rotor} position={[0, 0, 0.04]}>
        {blades.map((angle) => (
          <mesh key={angle} rotation={[0.35, 0, angle]} position={[Math.cos(angle) * 0.48, Math.sin(angle) * 0.48, 0]}>
            <boxGeometry args={[0.18, 0.62, 0.02]} />
            <meshStandardMaterial color="#2a2d27" metalness={0.4} roughness={0.5} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.1, 32]} />
          <meshStandardMaterial color={GRAPHITE} metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.051]}>
          <ringGeometry args={[0.1, 0.13, 32]} />
          <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={2} />
        </mesh>
      </group>
    </group>
  )
}

function GraphicsCard() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const scroll = typeof window !== 'undefined' ? window.scrollY / window.innerHeight : 0
    const targetY = state.pointer.x * 0.4 - 0.5 + scroll * 1.4
    const targetX = -state.pointer.y * 0.25 + 0.25
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.06)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.06)
  })

  return (
    <group ref={group}>
      <RoundedBox args={[4.6, 1.9, 0.5]} radius={0.12} smoothness={6}>
        <meshStandardMaterial color={GRAPHITE} metalness={0.7} roughness={0.35} />
      </RoundedBox>

      {/* titanium X-frame across the front shroud */}
      {[0.38, -0.38].map((rot) => (
        <mesh key={rot} position={[-1.05, 0, 0.27]} rotation={[0, 0, rot]}>
          <boxGeometry args={[2.3, 0.08, 0.04]} />
          <meshStandardMaterial color={TITANIUM} metalness={1} roughness={0.2} />
        </mesh>
      ))}

      <Fan position={[1.15, 0, 0.27]} />
      <Fan position={[-1.15, 0, -0.27]} speed={0.8} />

      <mesh position={[0, 0.97, 0]}>
        <boxGeometry args={[4.4, 0.04, 0.52]} />
        <meshStandardMaterial color={LIME} emissive={LIME} emissiveIntensity={1.6} />
      </mesh>

      <mesh position={[-0.6, -1.02, 0]}>
        <boxGeometry args={[2.2, 0.16, 0.06]} />
        <meshStandardMaterial color="#c9a24a" metalness={1} roughness={0.25} />
      </mesh>

      <mesh position={[-2.38, 0.1, 0]}>
        <boxGeometry args={[0.06, 2.4, 0.6]} />
        <meshStandardMaterial color="#8c8f88" metalness={1} roughness={0.3} />
      </mesh>
    </group>
  )
}

export default function GpuScene() {
  return (
    <Canvas camera={{ position: [0, 0.4, 7], fov: 38 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} />
      <pointLight position={[-4, -1, 3]} color={LIME} intensity={30} />
      <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.6}>
        <GraphicsCard />
      </Float>
      <ContactShadows position={[0, -1.8, 0]} opacity={0.6} scale={10} blur={2.6} far={3} color={LIME} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} color={LIME} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[4, 1, 1]} />
      </Environment>
    </Canvas>
  )
}
