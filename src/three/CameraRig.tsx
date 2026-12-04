import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

export default function CameraRig({ timeline }: { timeline: React.MutableRefObject<any> }) {
  const { camera } = useThree()

  useEffect(() => {
    if (!timeline.current) return
    camera.position.set(0, 2, 12)
    timeline.current.to(camera.position, { z: 5, y: 1.8, duration: 3, ease: 'power2.inOut' })
    timeline.current.to(camera.position, { z: -0.5, y: 1.6, duration: 2, delay: 1.5, ease: 'power2.inOut' })
  }, [camera, timeline])

  return null
}