'use client'

import { useState, useEffect } from 'react'

const COLORWAYS = [
  { name: 'Nike Red', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', bg: '#fff0f0' },
  { name: 'Puma White', img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80', bg: '#f5f5f5' },
  { name: 'Nike Volt', img: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80', bg: '#f5ffe0' },
  { name: 'New Balance Olive', img: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80', bg: '#f0f0e8' },
]

const SIZES_LIST = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12]

const FEATURES = [
  { icon: '🌿', title: 'Recycled Upper', desc: 'Made from 60% recycled materials' },
  { icon: '⚡', title: 'Energy Return', desc: 'Responsive foam midsole' },
  { icon: '🔒', title: 'Locked Fit', desc: 'Adaptive lacing system' },
  { icon: '🌧', title: 'Water Resistant', desc: 'DWR treated outer' },
]

const REVIEWS_LIST = [
  { name: 'Alex M.', size: '9.5', rating: 5, text: "Most comfortable shoe I've ever worn. True to size, incredible cushioning.", date: 'Dec 2024' },
  { name: 'Jordan K.', size: '8', rating: 5, text: 'The colorway is even better in person. Wore them straight out of the box.', date: 'Nov 2024' },
  { name: 'Sam P.', size: '10', rating: 4, text: 'Great daily trainer. Goes with everything. Would size up half.', date: 'Nov 2024' },
]

export default function Home() {
  const [activeColor, setActiveColor] = useState(0)
  const [activeSize, setActiveSize] = useState<number | null>(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [wishlist, setWishlist] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [mounted, setMounted] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [sizeError, setSizeError] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const handleAdd = () => {
    if (!activeSize) { setSizeError(true); setTimeout(() => setSizeError(false), 2000); return }
    setAdded(true); setCartCount(c => c + qty)
    setTimeout(() => setAdded(false), 2500)
  }

  if (!mounted) return null
  const cw = COLORWAYS[activeColor]

  return (
    <div style={{ minHeight: '100vh', background: '#fafaf8', fontFamily: 'system-ui, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 75%{transform:translateX(6px)} }
        body { font-family: 'DM Sans', system-ui, sans-serif; }
        .thumb:hover { opacity: 0.85; transform: scale(1.03); }
      `}</style>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(250,250,248,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #e8e4dc', padding: '0 40px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 28 }}>
          {['Men', 'Women', 'Kids', 'Sale'].map(l => <a key={l} href="#" style={{ fontSize: 13, fontWeight: 500, color: '#6b6560', textDecoration: 'none' }}>{l}</a>)}
        </div>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 28, letterSpacing: '4px', color: '#1a1a1a' }}>VELO</div>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          {['Search', 'Account'].map(l => <a key={l} href="#" style={{ fontSize: 13, color: '#6b6560', textDecoration: 'none' }}>{l}</a>)}
          <div style={{ position: 'relative' }}>
            <a href="#" style={{ fontSize: 13, color: '#1a1a1a', textDecoration: 'none', fontWeight: 600 }}>Bag</a>
            {cartCount > 0 && <span style={{ position: 'absolute', top: -8, right: -12, background: '#e63946', color: 'white', width: 16, height: 16, borderRadius: '50%', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{cartCount}</span>}
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 40px 80px', display: 'grid', gridTemplateColumns: '55fr 45fr', gap: 60, alignItems: 'start' }}>

        {/* LEFT — Images */}
        <div>
          {/* Main image */}
          <div style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', background: cw.bg, aspectRatio: '4/3', transition: 'background 0.4s ease', border: '1px solid rgba(0,0,0,0.06)' }}>
            <img
              src={cw.img}
              alt="VELO Stride Pro V3"
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s ease' }}
            />
            <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 8 }}>
              <span style={{ background: '#1a1a1a', color: 'white', fontSize: 10, fontWeight: 700, padding: '5px 12px', borderRadius: 100, letterSpacing: '0.5px' }}>NEW DROP</span>
              <span style={{ background: '#e63946', color: 'white', fontSize: 10, fontWeight: 700, padding: '5px 12px', borderRadius: 100 }}>LIMITED</span>
            </div>
            <button onClick={() => setWishlist(!wishlist)} style={{ position: 'absolute', top: 16, right: 16, background: 'white', border: '1px solid #e8e4dc', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>{wishlist ? '♥' : '♡'}</button>
          </div>

          {/* Thumbnails */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 12 }}>
            {COLORWAYS.map((c, i) => (
              <div key={i} className="thumb" onClick={() => setActiveColor(i)} style={{ aspectRatio: '1', borderRadius: 10, overflow: 'hidden', cursor: 'pointer', border: activeColor === i ? '2px solid #1a1a1a' : '2px solid transparent', transition: 'all 0.2s', boxShadow: activeColor === i ? '0 0 0 1px #1a1a1a' : 'none' }}>
                <img src={c.img} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 8, fontSize: 12, color: '#6b6560', fontWeight: 500 }}>{cw.name}</div>
        </div>

        {/* RIGHT — Info */}
        <div style={{ paddingTop: 8 }}>
          <div style={{ fontSize: 11, color: '#a09890', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Velo / Running / Performance</div>
          <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 56, letterSpacing: '2px', lineHeight: 1, marginBottom: 12, color: '#1a1a1a' }}>
            STRIDE PRO<br /><span style={{ fontSize: 40, color: '#6b6560' }}>V3 — 2025</span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[1,2,3,4,5].map(s => <span key={s} style={{ color: s <= 4 ? '#f59e0b' : '#e8e4dc', fontSize: 14 }}>★</span>)}
            </div>
            <span style={{ fontSize: 12, color: '#6b6560' }}>4.8 · 2,341 reviews</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 28, padding: '16px 0', borderTop: '1px solid #e8e4dc', borderBottom: '1px solid #e8e4dc' }}>
            <span style={{ fontSize: 36, fontWeight: 700, color: '#1a1a1a' }}>$139</span>
            <span style={{ fontSize: 16, color: '#a09890', textDecoration: 'line-through' }}>$175</span>
            <span style={{ background: '#fef3c7', color: '#92400e', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 6 }}>SAVE $36</span>
          </div>

          {/* Size */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a' }}>SELECT SIZE {activeSize && <span style={{ color: '#6b6560', fontWeight: 400 }}>— US {activeSize}</span>}</span>
              <span style={{ fontSize: 12, color: '#6b6560', cursor: 'pointer', textDecoration: 'underline' }}>Size guide</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, animation: sizeError ? 'shake 0.3s ease' : 'none' }}>
              {SIZES_LIST.map(s => {
                const oos = [7, 9.5, 11].includes(s)
                return <button key={s} onClick={() => !oos && setActiveSize(s)} style={{ padding: '10px 4px', fontSize: 12, fontWeight: 500, border: activeSize === s ? '2px solid #1a1a1a' : '1px solid #e8e4dc', borderRadius: 8, cursor: oos ? 'not-allowed' : 'pointer', background: activeSize === s ? '#1a1a1a' : oos ? '#f5f5f5' : 'white', color: activeSize === s ? 'white' : oos ? '#c8c4bc' : '#1a1a1a', textDecoration: oos ? 'line-through' : 'none', transition: 'all 0.15s' }}>{s}</button>
              })}
            </div>
            {sizeError && <div style={{ marginTop: 8, fontSize: 12, color: '#e63946', fontWeight: 500 }}>⚠ Please select a size</div>}
          </div>

          {/* Add to bag */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e8e4dc', borderRadius: 10, overflow: 'hidden' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 44, height: 54, border: 'none', background: 'none', cursor: 'pointer', fontSize: 20 }}>−</button>
              <span style={{ width: 36, textAlign: 'center', fontSize: 14, fontWeight: 600 }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ width: 44, height: 54, border: 'none', background: 'none', cursor: 'pointer', fontSize: 20 }}>+</button>
            </div>
            <button onClick={handleAdd} style={{ flex: 1, height: 54, background: added ? '#22c55e' : '#1a1a1a', color: 'white', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 700, letterSpacing: '0.05em', transition: 'all 0.3s' }}>
              {added ? '✓ ADDED TO BAG' : 'ADD TO BAG'}
            </button>
          </div>

          <button style={{ width: '100%', height: 54, background: 'white', border: '1.5px solid #1a1a1a', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#1a1a1a', marginBottom: 24, letterSpacing: '0.05em', transition: 'background 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#f5f5f0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'white' }}
          >⚡ BUY NOW — EXPRESS</button>

          {/* Features */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{ padding: '14px', background: '#f5f5f0', borderRadius: 10 }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{f.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 2 }}>{f.title}</div>
                <div style={{ fontSize: 11, color: '#6b6560' }}>{f.desc}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ borderBottom: '1px solid #e8e4dc', display: 'flex', marginBottom: 20 }}>
            {['overview', 'reviews', 'shipping'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '10px 18px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 12, fontWeight: activeTab === tab ? 700 : 400, color: activeTab === tab ? '#1a1a1a' : '#a09890', borderBottom: activeTab === tab ? '2px solid #1a1a1a' : '2px solid transparent', marginBottom: -1, textTransform: 'capitalize', transition: 'all 0.2s' }}>{tab}</button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div style={{ fontSize: 13, color: '#6b6560', lineHeight: 1.8 }}>
              <p style={{ marginBottom: 12 }}>The Stride Pro V3 is engineered for runners who demand both performance and style. A redesigned midsole delivers 35% more energy return than its predecessor.</p>
              <p>The upper is constructed from recycled knit materials that adapt to your foot shape over time, providing a custom-like fit without a break-in period.</p>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div>
              {REVIEWS_LIST.map(r => (
                <div key={r.name} style={{ padding: '14px 0', borderBottom: '1px solid #e8e4dc' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div><span style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</span><span style={{ fontSize: 11, color: '#a09890', marginLeft: 8 }}>Size {r.size}</span></div>
                    <span style={{ fontSize: 11, color: '#a09890' }}>{r.date}</span>
                  </div>
                  <div style={{ color: '#f59e0b', fontSize: 12, marginBottom: 6 }}>{'★'.repeat(r.rating)}</div>
                  <p style={{ fontSize: 13, color: '#6b6560', lineHeight: 1.6 }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'shipping' && (
            <div style={{ fontSize: 13, color: '#6b6560', lineHeight: 2 }}>
              <div>🚚 Free standard shipping on orders over $75</div>
              <div>⚡ Express delivery available (2-3 days)</div>
              <div>↩ Free returns within 30 days</div>
              <div>📦 Ships within 24 hours on weekdays</div>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid #e8e4dc', padding: '28px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 20, letterSpacing: '3px' }}>VELO</span>
        <span style={{ fontSize: 12, color: '#a09890' }}>© 2025 Velo Footwear · All rights reserved</span>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy', 'Terms', 'Contact'].map(l => <a key={l} href="#" style={{ fontSize: 12, color: '#a09890', textDecoration: 'none' }}>{l}</a>)}
        </div>
      </footer>
    </div>
  )
}
