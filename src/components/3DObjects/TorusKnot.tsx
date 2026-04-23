import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface TorusKnotProps {
  position?: [number, number, number]
  color?: string
  radius?: number
  tube?: number
  onClick?: () => void
}

export function TorusKnot({ 
  position = [0, 0, 0], 
  color = '#ee5a6f',
  radius = 0.5,
  tube = 0.15,
  onClick 
}: TorusKnotProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Smooth rotation animation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y += delta * 0.3
    }
  })
  
  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={onClick}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}
    >
      <torusKnotGeometry args={[radius, tube, 100, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}