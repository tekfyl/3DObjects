import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface TorusProps {
  position?: [number, number, number]
  color?: string
  radius?: number
  tube?: number
  onClick?: () => void
}

export function Torus({ 
  position = [0, 0, 0], 
  color = '#a55eea',
  radius = 0.5,
  tube = 0.2,
  onClick 
}: TorusProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Rotate the torus on multiple axes
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5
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
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}