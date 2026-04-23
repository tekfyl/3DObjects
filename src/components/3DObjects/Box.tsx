import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface BoxProps {
  position?: [number, number, number]
  color?: string
  size?: [number, number, number]
  onClick?: () => void
}

export function Box({ 
  position = [0, 0, 0], 
  color = '#ff6b6b',
  size = [1, 1, 1],
  onClick 
}: BoxProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Rotate the box every frame
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5
      meshRef.current.rotation.y += delta * 0.5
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
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}