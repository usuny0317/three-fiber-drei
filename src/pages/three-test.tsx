import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Model } from './Scene'
import { useEffect } from 'react'
import * as THREE from 'three'

function TextureSettings() {
  useEffect(() => {
    // 텍스처 필터링 개선 - 기본 anisotropy 증가
    THREE.Texture.DEFAULT_ANISOTROPY = 16
  }, [])
  
  return null
}

export default function View() {
  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      <Canvas 
        camera={{position:[20,5,-8], far: 10000, near: 0.1}} 
        style={{ width: '100%', height: '100%' }}
        gl={{ 
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: "high-performance"
        }}
      >
        <TextureSettings />
        <color attach="background" args={['#000000']} />
        <OrbitControls/>
        <axesHelper args={[200]} />
        <ambientLight intensity={1} />
        <group rotation={[0, -Math.PI / 2, 0]}>
          <Model/>
        </group>
      </Canvas>
    </div>
  )
}
