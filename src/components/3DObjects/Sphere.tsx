import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface SphereProps {
  position?: [number, number, number]
  color?: string
  radius?: number
  onClick?: () => void
}

export function Sphere({ 
  position = [0, 0, 0], 
  color = '#4ecdc4',
  radius = 0.5,
  onClick 
}: SphereProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Animate the sphere with a floating effect
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1
      meshRef.current.rotation.y += 0.01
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
      <sphereGeometry args={[radius, 32, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}