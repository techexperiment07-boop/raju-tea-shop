import { useRef, useEffect } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'

export default function ShopExterior({ isInside, timeline }: { isInside: boolean, timeline: React.MutableRefObject<gsap.core.Timeline | null> }) {
  const shutterRef = useRef<THREE.Group>(null)
  
  // FIXED: Using photo5.jpg
  const billboardTexture = useTexture('/photo5.jpg')

  useEffect(() => {
    if (!timeline.current || !shutterRef.current) return

    timeline.current.to(shutterRef.current.position, {
      y: 3.5, 
      duration: 1.5,
      delay: 0.5,
      ease: 'power2.inOut',
    })
  }, [timeline])

  return (
    <group position={[0, 0, 0]}>
      
      {/* Concrete Base */}
      <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 1.2, 2]} />
        <meshStandardMaterial color="#8a8a8a" roughness={0.9} />
      </mesh>
      
      {/* Stove Blower Fan */}
      <mesh position={[-1.2, 0.4, 1.01]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#444" metalness={0.8} />
      </mesh>

      {/* Interior Walls */}
      <mesh position={[-2, 1.5, -0.5]} receiveShadow>
        <boxGeometry args={[0.2, 3, 3]} />
        <meshStandardMaterial color="#d4c3b3" />
      </mesh>
      <mesh position={[2, 1.5, -0.5]} receiveShadow>
        <boxGeometry args={[0.2, 3, 3]} />
        <meshStandardMaterial color="#d4c3b3" />
      </mesh>
      <mesh position={[0, 1.5, -2]} receiveShadow>
        <boxGeometry args={[4, 3, 0.2]} />
        <meshStandardMaterial color="#d4c3b3" />
      </mesh>

      {/* Blue Rolling Shutter */}
      <group ref={shutterRef} position={[0, 1.5, 0.5]}>
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} position={[0, i * 0.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[4, 0.14, 0.05]} />
            <meshStandardMaterial color="#3b82f6" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Blue Awning */}
      <mesh position={[0, 3, 0.8]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[4.5, 0.1, 1.5]} />
        <meshStandardMaterial color="#2563eb" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Dark Tarp Roof */}
      <mesh position={[0, 3.4, 0.5]} rotation={[-0.1, 0, 0]} castShadow>
        <boxGeometry args={[5, 0.1, 2]} />
        <meshStandardMaterial color="#333333" roughness={1} />
      </mesh>

      {/* Giant Pepsi Billboard */}
      {!isInside && (
        <group>
          <mesh position={[0, 4.5, 0.2]}>
            <boxGeometry args={[4.6, 1.6, 0.1]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh position={[0, 4.5, 0.26]}>
            <planeGeometry args={[4.5, 1.5]} />
            <meshStandardMaterial map={billboardTexture} />
          </mesh>
        </group>
      )}

      {/* Marigold Garlands */}
      <MarigoldGarland position={[-2.1, 2.8, 0.8]} />
      <MarigoldGarland position={[2.1, 2.8, 0.8]} />
      
      {/* Wooden Bench */}
      <group position={[2.5, 0.3, 1.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.1, 0.4]} />
          <meshStandardMaterial color="#5c4033" roughness={0.8} />
        </mesh>
        <mesh position={[-0.6, -0.15, 0]}>
          <boxGeometry args={[0.1, 0.3, 0.3]} />
          <meshStandardMaterial color="#5c4033" />
        </mesh>
        <mesh position={[0.6, -0.15, 0]}>
          <boxGeometry args={[0.1, 0.3, 0.3]} />
          <meshStandardMaterial color="#5c4033" />
        </mesh>
      </group>

      {/* The Counter */}
      <mesh position={[-1, 1.2, 1]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.1, 0.8]} />
        <meshStandardMaterial color="#2d4a3e" roughness={0.3} metalness={0.1} /> 
      </mesh>

      {/* Kettle & Pot */}
      <mesh position={[-1.5, 1.35, 1]}>
        <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
        <meshStandardMaterial color="#a0a0a0" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

function MarigoldGarland({ position }: { position: [number, number, number] }) {
  const colors = ['#ff8c00', '#ffd700', '#ff4500']
  return (
    <group position={position}>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[0, -i * 0.2, 0]} castShadow>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={colors[i % 3]} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}