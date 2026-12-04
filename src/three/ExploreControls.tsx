import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import { PointerLockControls } from '@react-three/drei'

export default function ExploreControls({ enabled, onUnlock }: { enabled: boolean, onUnlock: () => void }) {
  const { camera } = useThree()
  
  useEffect(() => {
    if (enabled) {
      camera.position.set(0, 1.6, 1.5) // Stand in front of the counter
    }
  }, [enabled, camera])

  if (!enabled) return null

  return (
    <PointerLockControls 
      selector="#explore-btn" 
      makeDefault 
      onUnlock={onUnlock}
    />
  )
}