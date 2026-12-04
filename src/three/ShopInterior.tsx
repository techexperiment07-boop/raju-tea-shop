import { useTexture } from '@react-three/drei'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function ShopInterior({ lightsOn }: { lightsOn: boolean }) {
  // Loading your exact filenames (with the double extensions)
  const wallpaperTexture = useTexture('/photo4.jpg.jpg') // Using photo4 as the wallpaper texture
  const p1 = useTexture('/photo1.jpg.jpg')
  const p2 = useTexture('/photo2.jpg.jpg')
  const p3 = useTexture('/photo3.jpg.jpg')
  const p5 = useTexture('/photo5.jpg.jpg')
  const p6 = useTexture('/photo6.jpg.jpg')
  const p7 = useTexture('/photo7.jpg.jpg')

  const fanRef = useRef<THREE.Group>(null)
  const fireLightRef = useRef<THREE.PointLight>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (fanRef.current && lightsOn) fanRef.current.rotation.y += delta * 5
    if (fireLightRef.current) fireLightRef.current.intensity = 1.5 + Math.sin(t * 10) * 0.5
  })

  return (
    <group position={[0, 0, -1]}>
      
      {/* WALLS (Using your wallpaper image) */}
      <mesh position={[-2, 1.5, -1]} receiveShadow>
        <boxGeometry args={[0.1, 3, 3]} />
        <meshStandardMaterial map={wallpaperTexture} />
      </mesh>
      <mesh position={[2, 1.5, -1]} receiveShadow>
        <boxGeometry args={[0.1, 3, 3]} />
        <meshStandardMaterial color="#d4c3b3" />
      </mesh>
      <mesh position={[0, 1.5, -2.5]} receiveShadow>
        <boxGeometry args={[4, 3, 0.1]} />
        <meshStandardMaterial map={wallpaperTexture} />
      </mesh>

      {/* AUTHENTIC PHOTO WALL (Right side) */}
      <group position={[1.9, 1.5, -1]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[-0.6, 0.6, 0]}><planeGeometry args={[0.8, 0.8]} /><meshStandardMaterial map={p1} /></mesh>
        <mesh position={[0.4, 0.6, 0]}><planeGeometry args={[0.8, 0.8]} /><meshStandardMaterial map={p2} /></mesh>
        <mesh position={[-0.6, -0.4, 0]}><planeGeometry args={[0.8, 0.8]} /><meshStandardMaterial map={p3} /></mesh>
        <mesh position={[0.4, -0.4, 0]}><planeGeometry args={[0.8, 0.8]} /><meshStandardMaterial map={p5} /></mesh>
        <mesh position={[-0.1, 1.6, 0]}><planeGeometry args={[1.2, 0.8]} /><meshStandardMaterial map={p6} /></mesh>
        <mesh position={[-0.1, 1.6, 0]}><planeGeometry args={[1.2, 0.8]} /><meshStandardMaterial map={p7} /></mesh>
      </group>

      {/* CEILING & FAN */}
      <mesh position={[0, 3, -1]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial color="#d2b48c" roughness={0.9} />
      </mesh>
      
      <group ref={fanRef} position={[1, 2.8, -1]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[0, -0.1, 0.3]}>
          <boxGeometry args={[0.1, 0.02, 0.6]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        <mesh position={[0, -0.1, -0.3]}>
          <boxGeometry args={[0.1, 0.02, 0.6]} />
          <meshStandardMaterial color="#333" />
        </mesh>
      </group>

      {/* STOVE & COUNTER */}
      <group position={[-1, 1, 0]}>
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2, 0.1, 1]} />
          <meshStandardMaterial color="#2d4a3e" roughness={0.3} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.4, 0]} castShadow>
          <boxGeometry args={[2, 1.1, 1]} />
          <meshStandardMaterial color="#8a8a8a" roughness={0.9} />
        </mesh>
        
        {/* Boiling Pot & Kettle */}
        <mesh position={[0.2, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.2, 0.4, 32]} />
          <meshStandardMaterial color="#222" roughness={0.8} />
        </mesh>
        <mesh position={[-0.4, 0.4, 0.1]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.3, 32]} />
          <meshStandardMaterial color="#a0a0a0" metalness={0.9} roughness={0.2} />
        </mesh>

        <pointLight ref={fireLightRef} position={[0.2, 0.2, 0.2]} color="#ff5500" intensity={1.5} distance={2} castShadow />
      </group>

      {/* INTERIOR LIGHTS */}
      {lightsOn && (
        <>
          <pointLight position={[0, 2.5, -1]} intensity={1} distance={5} castShadow />
          <rectAreaLight 
            width={1.2} height={0.1} position={[-1.5, 2.85, -1]} rotation={[Math.PI / 2, 0, 0]} intensity={3} color="#e0f7fa" 
          />
        </>
      )}
    </group>
  )
}