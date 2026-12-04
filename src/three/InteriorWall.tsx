import { useTexture } from '@react-three/drei'

export default function InteriorWall() {
  const interiorTexture = useTexture('/raju_interior.jpg')
  const chaiTexture = useTexture('/raju_chai.jpg')

  return (
    <group position={[-4, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}>
      {/* Wall Frame for Interior Photo */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[3.2, 2.2, 0.1]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[0, 1, 0.06]}>
        <planeGeometry args={[3, 2]} />
        <meshStandardMaterial map={interiorTexture} />
      </mesh>

      {/* Wall Frame for Chai Photo */}
      <mesh position={[0, -1.5, 0]}>
        <boxGeometry args={[3.2, 2.2, 0.1]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[0, -1.5, 0.06]}>
        <planeGeometry args={[3, 2]} />
        <meshStandardMaterial map={chaiTexture} />
      </mesh>
    </group>
  )
}