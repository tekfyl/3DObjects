import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Environment } from '@react-three/drei'
import {
  Box,
  Sphere,
  Cylinder,
  Torus,
  Cone,
  Octahedron,
  Tetrahedron,
  TorusKnot
} from './3DObjects'
import './ObjectGallery.css'

interface ObjectType {
  id: string
  name: string
  component: React.ComponentType<any>
  thumbnail: string
  description: string
}

const objects: ObjectType[] = [
  {
    id: 'box',
    name: 'Box/Cube',
    component: Box,
    thumbnail: '📦',
    description: 'A basic cube with rotating animation'
  },
  {
    id: 'sphere',
    name: 'Sphere',
    component: Sphere,
    thumbnail: '🔵',
    description: 'A smooth sphere with floating effect'
  },
  {
    id: 'cylinder',
    name: 'Cylinder',
    component: Cylinder,
    thumbnail: '🥫',
    description: 'A cylinder with tilting animation'
  },
  {
    id: 'torus',
    name: 'Torus',
    component: Torus,
    thumbnail: '🍩',
    description: 'A donut-shaped object with multi-axis rotation'
  },
  {
    id: 'cone',
    name: 'Cone',
    component: Cone,
    thumbnail: '🔺',
    description: 'A cone with wobbling animation'
  },
  {
    id: 'octahedron',
    name: 'Octahedron',
    component: Octahedron,
    thumbnail: '💎',
    description: 'An 8-faced polyhedron with complex rotation'
  },
  {
    id: 'tetrahedron',
    name: 'Tetrahedron',
    component: Tetrahedron,
    thumbnail: '🔻',
    description: 'A 4-faced pyramid with tumbling animation'
  },
  {
    id: 'torusKnot',
    name: 'Torus Knot',
    component: TorusKnot,
    thumbnail: '🪢',
    description: 'A complex knotted torus shape'
  }
]

export function ObjectGallery() {
  const [selectedObject, setSelectedObject] = useState<ObjectType>(objects[0])
  const [previewMode, setPreviewMode] = useState(false)

  const handleObjectSelect = (obj: ObjectType) => {
    setSelectedObject(obj)
    setPreviewMode(false)
  }

  const SelectedComponent = selectedObject.component

  return (
    <div className="object-gallery">
      <div className="gallery-header">
        <h1>3D Object Gallery</h1>
        <p>Explore different 3D objects and their variations</p>
      </div>

      <div className="gallery-container">
        <div className="object-list">
          <h2>Available Objects</h2>
          <div className="object-grid">
            {objects.map((obj) => (
              <div
                key={obj.id}
                className={`object-card ${selectedObject.id === obj.id ? 'selected' : ''}`}
                onClick={() => handleObjectSelect(obj)}
              >
                <div className="object-thumbnail">{obj.thumbnail}</div>
                <h3>{obj.name}</h3>
                <p>{obj.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="preview-area">
          <div className="preview-header">
            <h2>Preview: {selectedObject.name}</h2>
            <button
              className="preview-toggle"
              onClick={() => setPreviewMode(!previewMode)}
            >
              {previewMode ? 'Show Grid' : 'Full Preview'}
            </button>
          </div>
          
          <div className="canvas-container">
            <Canvas
              camera={{ position: [3, 3, 3], fov: 50 }}
              style={{ background: previewMode ? '#1a1a1a' : '#f0f0f0' }}
            >
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <SelectedComponent
                position={[0, 0, 0]}
                onClick={() => console.log(`Clicked on ${selectedObject.name}`)}
              />
              {!previewMode && (
                <Grid
                  args={[10, 10]}
                  cellSize={0.5}
                  cellThickness={0.5}
                  cellColor="#6f6f6f"
                  sectionSize={2}
                  sectionThickness={1}
                  sectionColor="#9d9d9d"
                  fadeDistance={10}
                  fadeStrength={1}
                  followCamera={false}
                  infiniteGrid
                />
              )}
              <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                autoRotate={previewMode}
                autoRotateSpeed={1}
              />
              {previewMode && <Environment preset="city" />}
            </Canvas>
          </div>

          <div className="controls-info">
            <h3>Controls</h3>
            <ul>
              <li>🖱️ Left Click + Drag: Rotate view</li>
              <li>🖱️ Right Click + Drag: Pan view</li>
              <li>🖱️ Scroll: Zoom in/out</li>
              <li>👆 Click on object: Log interaction</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}