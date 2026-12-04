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
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Our Menu</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={cardStyle}><h3>Special Masala Chai</h3><p>Authentic ginger & cardamom tea</p><span style={priceStyle}>₹15</span></div>
              <div style={cardStyle}><h3>Kadak Chai</h3><p>Strong, milky tea</p><span style={priceStyle}>₹12</span></div>
              <div style={cardStyle}><h3>Samosa</h3><p>Freshly fried, served with chutney</p><span style={priceStyle}>₹15</span></div>
              <div style={cardStyle}><h3>Biscuits</h3><p>Perfect with your chai</p><span style={priceStyle}>₹10</span></div>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Meet Raju Bhaiya</h2>
            <p style={{ lineHeight: '1.8', fontSize: '1.2rem', color: '#ccc' }}>
              Serving the community with love and authentic chai for over 15 years. 
              Raju Tea Shop is not just a stall, it's a landmark. Every cup is brewed 
              with the perfect blend of spices, milk, and dedication.
            </p>
            <div style={{ marginTop: '40px', padding: '20px', border: '1px solid #333', borderRadius: '10px' }}>
              <h3>Contact Us</h3>
              <p>Phone: 9073720864</p>
              <p>Location: Thakurpukur, Kolkata</p>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Photo Gallery</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
              <img src="/photo1.jpg.jpg" alt="Shop" style={imgStyle} />
              <img src="/photo2.jpg.jpg" alt="Shop" style={imgStyle} />
              <img src="/photo3.jpg.jpg" alt="Shop" style={imgStyle} />
              <img src="/photo4.jpg.jpg" alt="Shop" style={imgStyle} />
              <img src="/photo5.jpg.jpg" alt="Shop" style={imgStyle} />
              <img src="/photo6.jpg.jpg" alt="Shop" style={imgStyle} />
              <img src="/photo7.jpg.jpg" alt="Shop" style={imgStyle} />
            </div>
          </div>
        )}

        {activeTab === 'location' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Visit Us</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>Thakurpukur, Kolkata, West Bengal</p>
            
            <div style={{ 
              width: '250px', height: '250px', background: '#fff', margin: '0 auto 20px', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px',
              padding: '10px'
            }}>
              {/* Using your exact QR code name */}
              <img src="/qr.png.jpeg" alt="Scan to visit" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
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

const cardStyle = {
  background: '#1a1a1a', padding: '20px', borderRadius: '10px', border: '1px solid #333'
}

const priceStyle = {
  color: '#e63946', fontSize: '1.2rem', fontWeight: 'bold' as const
}

const imgStyle = {
  width: '100%', height: '200px', objectFit: 'cover' as const,
  borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
}