import { useTexture } from '@react-three/drei'
// ...
const billboardTexture = useTexture('/raju_shop.jpg')

// Inside the billboard mesh:
<mesh position={[0, 4.5, 0.26]}>
  <planeGeometry args={[4.5, 1.5]} />
  <meshStandardMaterial map={billboardTexture} roughness={0.6} metalness={0.1} />
</mesh>