// Inside your Canvas:
<Canvas shadows camera={{ position: [0, 2, 12], fov: 50 }}>
  <color attach="background" args={['#87CEEB']} />
  
  {/* Softer ambient light */}
  <ambientLight intensity={0.2} />
  
  {/* The Sun */}
  <directionalLight 
    position={[10, 10, 5]} 
    intensity={1.5} 
    castShadow 
    shadow-mapSize={[2048, 2048]}
    shadow-bias={-0.0001} // Fixes shadow acne
  />

  {/* New Environment Map for realistic reflections */}
  <Environment preset="sunset" background={false} />

  <Atmosphere isPlaying={isPlaying} lightsOn={lightsOn} />
  
  {/* ... rest of your scene */}
</Canvas>