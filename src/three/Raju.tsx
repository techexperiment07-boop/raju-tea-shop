import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

export default function Raju({ timeline }: { timeline: React.MutableRefObject<any> }) {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftLegRef = useRef<THREE.Group>(null)
  const rightLegRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (!timeline.current) return

    // Walk in
    if (groupRef.current) {
      timeline.current.fromTo(groupRef.current.position, 
        { x: 3, z: 0 },
        { x: 0, z: -1.5, duration: 2, ease: 'power1.inOut' }, 
        0.5
      )
    }

    // Stir chai
    if (rightArmRef.current) {
      timeline.current.to(rightArmRef.current.rotation, { x: -0.5, duration: 0.5, ease: 'power2.inOut' }, 3)
      timeline.current.to(rightArmRef.current.rotation, { x: 0.2, duration: 0.3, yoyo: true, repeat: 5, ease: 'power1.inOut' })
    }

  }, [timeline])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.1
      headRef.current.rotation.x = Math.sin(t * 1.5) * 0.05
    }
    if (leftArmRef.current) leftArmRef.current.rotation.x = Math.sin(t * 1.5) * 0.05

    // Walking legs
    if (groupRef.current && Math.abs(groupRef.current.position.x) > 0.1) {
      if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(t * 10) * 0.5
      if (rightLegRef.current) rightLegRef.current.rotation.x = Math.sin(t * 10 + Math.PI) * 0.5
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* LEGS */}
      <group position={[0, 0.8, 0]}>
        <group ref={leftLegRef} position={[-0.2, 0, 0]}>
          <mesh position={[0, -0.4, 0]} castShadow><cylinderGeometry args={[0.12, 0.12, 0.8, 16]} /><meshStandardMaterial color="#1e2a38" roughness={0.8} /></mesh>
        </group>
        <group ref={rightLegRef} position={[0.2, 0, 0]}>
          <mesh position={[0, -0.4, 0]} castShadow><cylinderGeometry args={[0.12, 0.12, 0.8, 16]} /><meshStandardMaterial color="#1e2a38" roughness={0.8} /></mesh>
        </group>
      </group>

      {/* TORSO */}
      <group position={[0, 1.3, 0]}>
        <mesh castShadow><boxGeometry args={[0.6, 0.7, 0.35]} /><meshStandardMaterial color="#e63946" roughness={0.7} /></mesh>
        <mesh position={[-0.3, 0.25, 0]}><boxGeometry args={[0.05, 0.1, 0.35]} /><meshStandardMaterial color="#ffffff" /></mesh>
        <mesh position={[0.3, 0.25, 0]}><boxGeometry args={[0.05, 0.1, 0.35]} /><meshStandardMaterial color="#ffffff" /></mesh>
      </group>

      {/* ARMS */}
      <group ref={leftArmRef} position={[-0.4, 1.5, 0]}>
        <mesh position={[0, -0.1, 0]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.25, 16]} /><meshStandardMaterial color="#e63946" /></mesh>
        <mesh position={[0, -0.4, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.4, 16]} /><meshStandardMaterial color="#8d5524" roughness={0.6} /></mesh>
        <mesh position={[0, -0.65, 0]} castShadow><sphereGeometry args={[0.08, 16, 16]} /><meshStandardMaterial color="#8d5524" roughness={0.6} /></mesh>
      </group>

      <group ref={rightArmRef} position={[0.4, 1.5, 0]}>
        <mesh position={[0, -0.1, 0]} castShadow><cylinderGeometry args={[0.1, 0.1, 0.25, 16]} /><meshStandardMaterial color="#e63946" /></mesh>
        <mesh position={[0, -0.4, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.4, 16]} /><meshStandardMaterial color="#8d5524" roughness={0.6} /></mesh>
        <mesh position={[0, -0.65, 0]} castShadow><sphereGeometry args={[0.08, 16, 16]} /><meshStandardMaterial color="#8d5524" roughness={0.6} /></mesh>
      </group>

      {/* HEAD */}
      <group ref={headRef} position={[0, 2.0, 0]}>
        <mesh castShadow><sphereGeometry args={[0.25, 32, 32]} /><meshStandardMaterial color="#8d5524" roughness={0.6} /></mesh>
        <mesh position={[0, 0.1, 0.05]} castShadow><sphereGeometry args={[0.26, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#111111" roughness={0.9} /></mesh>
        <mesh position={[-0.08, 0.05, 0.23]}><sphereGeometry args={[0.02, 16, 16]} /><meshStandardMaterial color="#000000" /></mesh>
        <mesh position={[0.08, 0.05, 0.23]}><sphereGeometry args={[0.02, 16, 16]} /><meshStandardMaterial color="#000000" /></mesh>
      </group>
    </group>
  )
}