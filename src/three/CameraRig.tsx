import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import gsap from 'gsap'

export default function CameraRig({ timeline }: { timeline: React.MutableRefObject<gsap.core.Timeline | null> }) {
  const { camera } = useThree()

  useEffect(() => {
    if (!timeline.current) return

    // 1. Start far away
    camera.position.set(0, 2, 12)

    // 2. Move towards the shop
    timeline.current.to(camera.position, {
      z: 5,
      y: 1.8,
      duration: 3,
      ease: 'power2.inOut',
    })

    // 3. Move inside the shop (after the shutter opens)
    timeline.current.to(camera.position, {
      z: -0.5,
      y: 1.6,
      duration: 2,
      delay: 1.5,
      ease: 'power2.inOut',
    })

    return () => {
      timeline.current?.kill()
    }
  }, [camera, timeline])

  return null
}