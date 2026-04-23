import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface CylinderProps {
  position?: [number, number, number]
  color?: string
  radiusTop?: number
  radiusBottom?: number
  height?: number
  onClick?: () => void
}

export function Cylinder({ 
  position = [0, 0, 0], 
  color = '#f7b731',
  radiusTop = 0.5,
  radiusBottom = 0.5,
  height = 1,
  onClick 
}: CylinderProps) {
  const meshRef = useRef<Mesh>(null)
  
  // Rotate the cylinder
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.1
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
      <cylinderGeometry args={[radiusTop, radiusBottom, height, 32]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}