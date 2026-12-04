import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import { OrbitControls, Environment } from '@react-three/drei'
import gsap from 'gsap'
import ShopExterior from './three/ShopExterior'
import ShopInterior from './three/ShopInterior'
import CameraRig from './three/CameraRig'
import Raju from './three/Raju'
import Atmosphere from './three/Atmosphere'
import ExploreControls from './three/ExploreControls'
import UIOverlay from './components/UIOverlay'
import './App.css'

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isInside, setIsInside] = useState(false)
  const [lightsOn, setLightsOn] = useState(false)
  const [isExploring, setIsExploring] = useState(false)
  const [showUI, setShowUI] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const ambienceRef = useRef<HTMLAudioElement | null>(null)
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

  useEffect(() => {
    timelineRef.current = gsap.timeline({
      paused: true,
      onComplete: () => setIsPlaying(false),
    })
    return () => {
      timelineRef.current?.kill()
      ambienceRef.current?.pause()
    }
  }, [])

  const handlePlay = () => {
    if (!hasStarted) {
      setHasStarted(true)
      setIsPlaying(true)
      timelineRef.current?.play(0)
      gsap.delayedCall(4.5, () => {
        setIsInside(true)
        setLightsOn(true)
      })
      return
    }
    if (isPlaying) {
      timelineRef.current?.pause()
      setIsPlaying(false)
    } else {
      timelineRef.current?.play()
      setIsPlaying(true)
    }
  }

  const handleReplay = () => {
    gsap.killTweensOf(setIsInside)
    timelineRef.current?.restart()
    setIsPlaying(true)
    setHasStarted(true)
    setIsInside(false)
    setLightsOn(false)
    setIsExploring(false)
    setShowUI(false)
    gsap.delayedCall(4.5, () => {
      setIsInside(true)
      setLightsOn(true)
    })
  }

  const toggleSound = () => {
    if (!ambienceRef.current) {
      ambienceRef.current = new Audio('/street_ambience.mp3')
      ambienceRef.current.loop = true
      ambienceRef.current.volume = 0.28
    }
    if (soundOn) {
      ambienceRef.current.pause()
      setSoundOn(false)
    } else {
      void ambienceRef.current.play().then(() => setSoundOn(true)).catch(() => setSoundOn(false))
    }
  }

  return (
    <main className="experience">
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 2, 12], fov: 50 }}>
        <color attach="background" args={['#87CEEB']} />
        <fog attach="fog" args={['#b9c7c7', 13,  thirty(38)]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
        <Environment preset="city" background={false} />
        <Atmosphere isPlaying={isPlaying} lightsOn={lightsOn} />
        {!isExploring && <CameraRig timeline={timelineRef} />}
        {isExploring && !isMobile && <ExploreControls enabled={isExploring} onUnlock={() => setIsExploring(false)} />}
        {isExploring && isMobile && <OrbitControls makeDefault target={[0, 1.5, -1]} enableZoom enablePan />}
        <Suspense fallback={null}>
          <ShopExterior isInside={isInside} timeline={timelineRef} />
          <ShopInterior lightsOn={lightsOn} />
          <Raju timeline={timelineRef} />
        </Suspense>
        {!isPlaying && hasStarted && !isExploring && (
          <OrbitControls makeDefault target={[0, 1.5, 0]} enableDamping />
        )}
      </Canvas>

      <header className="brand-bar">
        <div className="brand-mark"><span className="brand-cup">चाय</span><span><strong>RAJU</strong><small>TEA SHOP · KOLKATA</small></span></div>
        <button className="sound-button" onClick={toggleSound} aria-label={soundOn ? 'Mute ambience' : 'Play ambience'}>
          <span>{soundOn ? '♫' : '♪'}</span> {soundOn ? 'SOUND ON' : 'SOUND OFF'}
        </button>
      </header>

      {!showUI && (
        <section className="story-panel">
          <div className="eyebrow"><span className="live-dot" /> A LITTLE CUP OF KOLKATA</div>
          <h1>Every morning<br /><em>begins with chai.</em></h1>
          <p>Step into Raju's tea shop. Watch the shutters rise, the kettle sing, and a familiar Kolkata morning come to life.</p>
          <div className="action-row">
            <button className="primary-action" onClick={handlePlay}>{isPlaying ? 'Ⅱ  PAUSE STORY' : hasStarted ? '▶  RESUME STORY' : '▶  START THE STORY'}</button>
            <button className="quiet-action" onClick={() => setIsExploring(true)}>EXPLORE SHOP ↗</button>
          </div>
          <div className="story-foot"><span>01 — THE MORNING RITUAL</span><span>3D INTERACTIVE EXPERIENCE</span></div>
        </section>
      )}

      <footer className="bottom-bar">
        <span>MADE WITH ♥ IN KOLKATA</span>
        <div>
          {hasStarted && <button onClick={handleReplay}>↺ REPLAY</button>}
          <button onClick={() => setShowUI(true)}>MENU & DETAILS ↗</button>
        </div>
      </footer>

      {showUI && <UIOverlay onClose={() => setShowUI(false)} />}
      {isExploring && (
        <div className="explore-label">
          <span>✥</span> EXPLORE MODE <button onClick={() => setIsExploring(false)}>EXIT ×</button>
        </div>
      )}
    </main>
  )
}

function thirty(value: number) {
  return value
}
