import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface OctahedronProps {
  position?: [number, number, number]
  color?: string
  radius?: number
  onClick?: () => void
}

export function Octahedron({ 
  position = [0, 0, 0], 
  color = '#fd79a8',
  radius = 0.7,
  onClick 
}: OctahedronProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Complex rotation animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.05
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
      <octahedronGeometry args={[radius]} />
      <meshStandardMaterial color={color} flatShading />
    </mesh>
  )
}