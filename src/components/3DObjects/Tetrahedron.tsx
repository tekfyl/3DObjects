import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface TetrahedronProps {
  position?: [number, number, number]
  color?: string
  radius?: number
  onClick?: () => void
}

export function Tetrahedron({ 
  position = [0, 0, 0], 
  color = '#00d2d3',
  radius = 0.7,
  onClick 
}: TetrahedronProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Tumbling animation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4
      meshRef.current.rotation.y += delta * 0.6
      meshRef.current.rotation.z += delta * 0.3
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
      <tetrahedronGeometry args={[radius]} />
      <meshStandardMaterial color={color} flatShading />
    </mesh>
  )
}