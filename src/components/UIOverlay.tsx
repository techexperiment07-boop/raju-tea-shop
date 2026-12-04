import { useState } from 'react'

export default function UIOverlay({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'menu' | 'about' | 'gallery' | 'location'>('menu')

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(15, 15, 15, 0.98)', zIndex: 100,
      display: 'flex', flexDirection: 'column', color: '#fff', fontFamily: 'sans-serif'
    }}>
      {/* Top Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 40px', borderBottom: '1px solid #333', alignItems: 'center' }}>
        <h1 style={{ margin: 0, color: '#e63946', letterSpacing: '2px' }}>RAJU TEA SHOP</h1>
        
        <div style={{ display: 'flex', gap: '20px' }}>
          <button onClick={() => setActiveTab('menu')} style={tabStyle(activeTab === 'menu')}>Menu</button>
          <button onClick={() => setActiveTab('about')} style={tabStyle(activeTab === 'about')}>About</button>
          <button onClick={() => setActiveTab('gallery')} style={tabStyle(activeTab === 'gallery')}>Gallery</button>
          <button onClick={() => setActiveTab('location')} style={tabStyle(activeTab === 'location')}>Location</button>
        </div>

        <button onClick={onClose} style={{ background: 'transparent', border: '1px solid #fff', color: '#fff', padding: '10px 20px', cursor: 'pointer', borderRadius: '5px' }}>
          Close & Return to 3D
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        
        {activeTab === 'menu' && (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
             {/* ... (Keep the Menu code from before) ... */}
          </div>
        )}

        {activeTab === 'about' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
             {/* ... (Keep the About code from before) ... */}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
             {/* ... (Keep the Gallery code from before) ... */}
          </div>
        )}

        {activeTab === 'location' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Visit Us</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>Thakurpukur, Kolkata, West Bengal</p>
            
            {/* QR Code Placeholder */}
            <div style={{ 
              width: '200px', height: '200px', background: '#fff', margin: '0 auto 20px', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px'
            }}>
              <span style={{ color: '#000', fontWeight: 'bold' }}>QR CODE HERE</span>
            </div>
            <p style={{ color: '#aaa' }}>Scan to open on Google Maps</p>
          </div>
        )}

      </div>
    </div>
  )
}

const tabStyle = (isActive: boolean) => ({
  background: 'transparent', border: 'none', color: isActive ? '#e63946' : '#888',
  fontSize: '1.1rem', cursor: 'pointer', borderBottom: isActive ? '2px solid #e63946' : 'none', paddingBottom: '5px'
})