import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface ConeProps {
  position?: [number, number, number]
  color?: string
  radius?: number
  height?: number
  onClick?: () => void
}

export function Cone({ 
  position = [0, 0, 0], 
  color = '#26de81',
  radius = 0.5,
  height = 1,
  onClick 
}: ConeProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Wobble animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime) * 0.2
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
      <coneGeometry args={[radius, height, 32]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}