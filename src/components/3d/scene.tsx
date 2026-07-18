"use client"

import { Canvas } from "@react-three/fiber"
import { Float, MeshDistortMaterial } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

interface Scene3DProps {
  className?: string
}

function FloatingShape({ position, color, scale }: { position: [number, number, number]; color: string; scale: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <dodecahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color={color}
          speed={1}
          distort={0.2}
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  )
}

function FloatingCard({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      <mesh position={position} rotation={rotation}>
        <boxGeometry args={[1.5, 1, 0.05]} />
        <meshStandardMaterial
          color="#e2e8f0"
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

export function Scene3D({ className }: Scene3DProps) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />

        <FloatingShape position={[-2, 1, 0]} color="#3b82f6" scale={0.6} />
        <FloatingShape position={[2, -0.5, -1]} color="#8b5cf6" scale={0.4} />
        <FloatingShape position={[0, -1.5, 0.5]} color="#06b6d4" scale={0.5} />

        <FloatingCard position={[-1, 0, -1]} rotation={[0.2, 0.3, 0]} />
        <FloatingCard position={[1.5, 0.8, -0.5]} rotation={[-0.1, -0.2, 0.1]} />
      </Canvas>
    </div>
  )
}
