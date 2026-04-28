'use client';
const TREATMENTS = [
  { name: 'Signature Luminara Massage', duration: '90 min', price: 180, icon: '🌿', desc: 'A full-body massage blending Swedish and deep-tissue techniques with warm essential oils.' },
  { name: 'Radiance Facial', duration: '60 min', price: 130, icon: '✨', desc: 'A brightening facial using rare botanical extracts to restore glow and firm the skin.' },
  { name: 'Hydrotherapy Journey', duration: '120 min', price: 220, icon: '💧', desc: 'Immersive water therapy combining hot springs, cold plunge, and steam rituals.' },
  { name: 'Couples Retreat', duration: '120 min', price: 380, icon: '💑', desc: 'A shared sanctuary — dual massage, champagne, and a rose petal bath for two.' },
  { name: 'Detox Body Wrap', duration: '75 min', price: 150, icon: '🌱', desc: 'A purifying wrap using mineral-rich clays and seaweed to detox and hydrate the body.' },
  { name: 'Scalp & Hair Ritual', duration: '45 min', price: 95, icon: '💆', desc: 'A deeply relaxing scalp massage with nourishing oils to restore vitality to hair and mind.' },
];

export default function SpaPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">Wellness & Serenity</span>
          <h1>Serenity Spa</h1>
          <p>A holistic sanctuary where ancient wellness rituals meet modern luxury. Restore balance, renew vitality.</p>
        </div>
      </div>

      <section className="section bg-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '5rem', marginBottom: '6rem' }}>
            <div>
              <span className="eyebrow">Open Daily 8 AM – 9 PM</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', fontSize: '2.5rem', margin: '0.75rem 0 1.25rem' }}>A Journey Into <span className="text-gold">Pure Bliss</span></h2>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, marginBottom: '1.5rem' }}>Serenity Spa is an award-winning retreat spanning 3,000 sq ft of tranquil space. From hydrotherapy pools to private treatment suites, every corner is designed to calm the senses and restore inner harmony.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['6 private treatment rooms', 'Thermal suite with sauna & steam', 'Himalayan salt therapy room', 'Infinity relaxation pool', 'Wellness café with superfood menu'].map(f => (
                  <div key={f} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.95rem', color: 'var(--gray-700)' }}>
                    <span style={{ color: 'var(--gold)', fontWeight: 700 }}>✓</span>{f}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '420px' }}>
              <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=85" alt="Serenity Spa" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          <div className="section-header">
            <span className="eyebrow">Treatment Menu</span>
            <h2>Our Signature Treatments</h2>
            <p>Each treatment is personally curated by our Master Therapists using the finest organic products.</p>
          </div>
          <div className="grid-3">
            {TREATMENTS.map((t, i) => (
              <div key={i} className="card" style={{ padding: '2rem' }}>
                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}>{t.icon}</span>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', fontSize: '1.15rem' }}>{t.name}</h3>
                  <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--gold)', fontSize: '1.1rem', flexShrink: 0, marginLeft: '1rem' }}>${t.price}</span>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 600, marginBottom: '0.75rem' }}>⏱ {t.duration}</p>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.6 }}>{t.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>To book a treatment, chat with our AI Concierge or contact us directly.</p>
            <button onClick={() => document.querySelector('.concierge-btn')?.click()} className="btn btn-gold btn-lg">Book via AI Concierge</button>
          </div>
        </div>
      </section>
    </>
  );
}
