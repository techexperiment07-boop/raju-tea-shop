import { useRef, useEffect } from 'react'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

export default function Atmosphere({ isPlaying, lightsOn }: { isPlaying: boolean, lightsOn: boolean }) {
  const ambientAudio = useRef<HTMLAudioElement | null>(null)
  const boilingAudio = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Matching your exact double extensions
    ambientAudio.current = new Audio('/street_ambience.mp3.mp3')
    ambientAudio.current.loop = true
    ambientAudio.current.volume = 0.3

    boilingAudio.current = new Audio('/chai_boiling.mp3.mp3')
    boilingAudio.current.loop = true
    boilingAudio.current.volume = 0.6

    return () => {
      ambientAudio.current?.pause()
      boilingAudio.current?.pause()
    }
  }, [])

  useEffect(() => {
    if (isPlaying) {
      ambientAudio.current?.play().catch(() => console.log("Click required to play audio"))
      
      if (lightsOn) {
        boilingAudio.current?.play().catch(() => console.log("Click required to play audio"))
      } else {
        boilingAudio.current?.pause()
      }
    } else {
      ambientAudio.current?.pause()
      boilingAudio.current?.pause()
    }
  }, [isPlaying, lightsOn])

  return (
    <EffectComposer>
      <Bloom luminanceThreshold={0.8} luminanceSmoothing={0.9} intensity={0.5} mipmapBlur />
    </EffectComposer>
  )
}