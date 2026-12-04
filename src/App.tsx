import { Canvas } from '@react-three/fiber'
import { Suspense, useRef, useState, useEffect } from 'react'
import { OrbitControls, Environment } from '@react-three/drei'
import gsap from 'gsap'
import ShopExterior from './three/ShopExterior'
import ShopInterior from './three/ShopInterior'
import CameraRig from './three/CameraRig'
import Raju from './three/Raju'
import Atmosphere from './three/Atmosphere'
import ExploreControls from './three/ExploreControls'
import UIOverlay from './components/UIOverlay'

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isInside, setIsInside] = useState(false)
  const [lightsOn, setLightsOn] = useState(false)
  const [isExploring, setIsExploring] = useState(false)
  const [showUI, setShowUI] = useState(false)
  
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

  useEffect(() => {
    timelineRef.current = gsap.timeline({
      paused: true,
      onComplete: () => setIsPlaying(false),
    })
  }, [])

  const handlePlay = () => {
    if (!hasStarted) {
      setHasStarted(true)
      timelineRef.current?.play()
      setIsPlaying(true)
      gsap.delayedCall(4.5, () => {
        setIsInside(true)
        setLightsOn(true)
      })
    } else {
      if (isPlaying) {
        timelineRef.current?.pause()
        setIsPlaying(false)
      } else {
        timelineRef.current?.play()
        setIsPlaying(true)
      }
    }
  }

  const handleReplay = () => {
    timelineRef.current?.restart()
    setIsPlaying(true)
    setHasStarted(true)
    setIsInside(false)
    setLightsOn(false)
    setIsExploring(false)
    setShowUI(false)
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      
      {showUI && <UIOverlay onClose={() => setShowUI(false)} />}

      {!showUI && (
        <div style={{ position: 'absolute', bottom: '20px', left: '20px', zIndex: 10, display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {!isExploring && (
            <>
              <button onClick={handlePlay} style={btnStyle}>
                {isPlaying ? 'Pause' : hasStarted ? 'Resume' : 'Play Sequence'}
              </button>
              <button onClick={handleReplay} style={btnStyle}>Replay</button>
              {hasStarted && !isPlaying && (
                <button onClick={() => setIsExploring(true)} style={{ ...btnStyle, background: '#e63946' }}>
                  Enter Shop
                </button>
              )}
            </>
          )}
          
          {isExploring && (
            <>
              {isMobile && (
                <button onClick={() => setIsExploring(false)} style={{ ...btnStyle, background: '#888' }}>
                  Exit Explore
                </button>
              )}
              <button onClick={() => setShowUI(true)} style={{ ...btnStyle, background: '#2563eb' }}>
                View Website Info
              </button>
            </>
          )}
        </div>
      )}

      <button id="explore-btn" style={{ display: 'none' }}>Explore</button>

      <Canvas shadows camera={{ position: [0, 2, 12], fov: 50 }}>
        <color attach="background" args={['#87CEEB']} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
        <Environment preset="city" background={false} />

        <Atmosphere isPlaying={isPlaying} lightsOn={lightsOn} />
        
        {!isExploring && <CameraRig timeline={timelineRef} />}
        
        {isExploring && !isMobile && (
          <ExploreControls enabled={isExploring} onUnlock={() => setIsExploring(false)} />
        )}
        {isExploring && isMobile && (
          <OrbitControls makeDefault target={[0, 1.5, -1]} enableZoom={true} />
        )}

        <Suspense fallback={null}>
          <ShopExterior isInside={isInside} timeline={timelineRef} />
          <ShopInterior lightsOn={lightsOn} />
          <Raju timeline={timelineRef} />
        </Suspense>
        
        {!isPlaying && hasStarted && !isExploring && (
          <OrbitControls makeDefault target={[0, 1.5, 0]} />
        )}
      </Canvas>
    </div>
  )
}

const btnStyle = { 
  padding: '10px 20px', fontSize: '16px', cursor: 'pointer', 
  background: '#333', color: '#fff', border: 'none', borderRadius: '5px', minWidth: '120px'
}