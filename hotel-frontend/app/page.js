'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const ROOMS_PREVIEW = [
  {
    id: 1,
    type: 'Suite',
    name: 'Deluxe Ocean View Suite',
    price: 350,
    capacity: 2,
    desc: 'Stunning panoramic views of the Atlantic from your private balcony. Furnished with bespoke décor.',
    amenities: ['Ocean View', 'King Bed', 'Mini Bar', 'Jacuzzi'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    type: 'Room',
    name: 'Executive King Room',
    price: 220,
    capacity: 2,
    desc: 'Spacious and elegantly appointed with a dedicated workspace and premium bedding.',
    amenities: ['City View', 'King Bed', 'Work Desk', 'Nespresso'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    type: 'Penthouse',
    name: 'Grand Penthouse',
    price: 750,
    capacity: 4,
    desc: 'The ultimate expression of luxury. Private terrace, butler service, and multi-room layout.',
    amenities: ['Private Terrace', 'Butler', 'Jacuzzi', 'Kitchen'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
  },
];

const TESTIMONIALS = [
  { name: 'Isabella M.', location: 'New York, USA', text: 'The most memorable stay of my life. The AI concierge is a game-changer — it knew exactly what I needed before I even asked.', stars: 5 },
  { name: 'James O.', location: 'London, UK', text: 'Impeccable service from check-in to check-out. The ocean view suite was breathtaking. We will absolutely return.', stars: 5 },
  { name: 'Sophia L.', location: 'Paris, France', text: 'The spa treatments were divine, the food extraordinary. Luminara sets a new standard in luxury hospitality.', stars: 5 },
];

const AMENITIES = [
  { icon: '🌊', name: 'Rooftop Pool', desc: 'Infinity pool with panoramic city and ocean views, open daily 7 AM – 10 PM.' },
  { icon: '🌿', name: 'Serenity Spa', desc: 'Award-winning spa offering massages, facials, hydrotherapy and holistic treatments.' },
  { icon: '🍽️', name: 'The Orchid', desc: 'Fine dining restaurant serving contemporary cuisine crafted by our Michelin-starred chef.' },
  { icon: '🏋️', name: 'Fitness Center', desc: '24/7 fully equipped gym with personal trainers available on request.' },
  { icon: '🤖', name: 'AI Concierge', desc: 'Instant answers, service requests, and local recommendations — available 24/7.' },
  { icon: '🚗', name: 'Valet Parking', desc: 'Complimentary valet service for all hotel guests with secure underground parking.' },
  { icon: '✈️', name: 'Airport Transfer', desc: 'Seamless luxury transfers to and from the airport in our premium fleet.' },
  { icon: '🎭', name: 'Events & Meetings', desc: 'Elegant conference facilities and bespoke event planning for up to 300 guests.' },
];

export default function Home() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSearch = (e) => {
    e.preventDefault();
    window.location.href = `/rooms?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-c6a4d14cebea?auto=format&fit=crop&w=1920&q=85)',
        }} />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="eyebrow" style={{ color: 'var(--gold-light)', marginBottom: '1rem', display: 'block' }}>
            ✦ &nbsp;Five-Star Luxury in the Heart of the City&nbsp; ✦
          </span>
          <h1 className="hero-title">
            Where Every Moment<br />Becomes <span className="text-gold">Unforgettable</span>
          </h1>
          <p className="hero-subtitle">
            Immerse yourself in bespoke luxury, world-class dining, and personalised service — guided by our 24/7 AI concierge.
          </p>
          <div className="hero-actions flex gap-3 flex-center">
            <Link href="/rooms" className="btn btn-gold btn-lg">Reserve a Room</Link>
            <Link href="/about" className="btn btn-white btn-lg">Discover More</Link>
          </div>
        </div>

        {/* Booking Bar */}
        <div className="container" style={{ position: 'relative', zIndex: 20 }}>
          <form onSubmit={handleSearch} className="booking-bar">
            <div className="form-group">
              <label className="form-label">Check-in Date</label>
              <input type="date" className="form-input" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
            </div>
            <div className="booking-bar-divider" />
            <div className="form-group">
              <label className="form-label">Check-out Date</label>
              <input type="date" className="form-input" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
            </div>
            <div className="booking-bar-divider" />
            <div className="form-group">
              <label className="form-label">Guests</label>
              <select className="form-select" value={guests} onChange={e => setGuests(e.target.value)}>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
            <button type="submit" className="btn btn-gold">Check Availability</button>
          </form>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-navy" style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="grid-4">
            {[
              { n: '24', l: 'Years of Luxury' },
              { n: '120+', l: 'Rooms & Suites' },
              { n: '4.9★', l: 'Guest Rating' },
              { n: '24/7', l: 'AI Concierge' },
            ].map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-number">{s.n}</span>
                <span className="stat-label">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ROOMS ── */}
      <section className="section bg-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Accommodations</span>
            <h2>Rooms & Suites</h2>
            <p>Each room is a sanctuary of calm, with hand-selected furnishings, premium linens, and views that inspire.</p>
          </div>
          <div className="grid-3">
            {ROOMS_PREVIEW.map(room => (
              <div key={room.id} className="room-card">
                <div className="room-card-image">
                  <img src={room.image} alt={room.name} />
                  <span className="room-card-badge badge badge-gold">{room.type}</span>
                </div>
                <div className="room-card-body">
                  <p className="room-card-type">{room.type}</p>
                  <h3 className="room-card-name">{room.name}</h3>
                  <p className="room-card-desc">{room.desc}</p>
                  <div className="room-card-amenities">
                    {room.amenities.map(a => <span key={a} className="amenity-tag">{a}</span>)}
                  </div>
                  <div className="room-card-footer">
                    <div className="room-card-price">
                      <span className="room-price-amount">${room.price}</span>
                      <span className="room-price-label">per night</span>
                    </div>
                    <Link href={`/rooms/${room.id}`} className="btn btn-navy btn-sm">Book Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/rooms" className="btn btn-outline-gold btn-lg">View All Rooms</Link>
          </div>
        </div>
      </section>

      {/* ── AI CONCIERGE HIGHLIGHT ── */}
      <section className="section bg-navy">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '5rem' }}>
            <div>
              <span className="eyebrow">Powered by AI</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--cream)', fontSize: 'clamp(2rem, 3.5vw, 3rem)', margin: '1rem 0' }}>
                Meet <span className="text-gold">Velour</span>,<br />Your Personal Concierge
              </h2>
              <p style={{ color: 'rgba(250,246,240,0.75)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Velour is our 24/7 AI-powered concierge that handles everything from room service requests to local restaurant recommendations — instantly, in any language.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                {['Instant answers to any hotel question', 'Smart service routing to the right team', 'Local recommendations & bookings', 'Multilingual support — 50+ languages'].map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(250,246,240,0.85)', fontSize: '0.95rem' }}>
                    <span style={{ color: 'var(--gold)', fontWeight: 700 }}>✓</span> {f}
                  </div>
                ))}
              </div>
              <button
                onClick={() => document.querySelector('.concierge-btn')?.click()}
                className="btn btn-gold btn-lg"
              >
                Chat with Velour →
              </button>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(201,169,110,0.2)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              backdropFilter: 'blur(10px)',
            }}>
              {[
                { role: 'user', text: 'Can I get extra towels and what time does the pool close?' },
                { role: 'ai', text: "Of course! I've requested extra towels — they'll arrive in 15 min. 🏊 The pool closes at 10:00 PM. Anything else?" },
                { role: 'user', text: 'Also, any good restaurants nearby?' },
                { role: 'ai', text: "Absolutely! I recommend The Ocean Grill (5 min walk, excellent seafood) and Bella Vita (Italian, 10 min). Want me to make a reservation?" },
              ].map((msg, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-end' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: msg.role === 'ai' ? 'linear-gradient(135deg, var(--gold), var(--gold-dark))' : 'rgba(255,255,255,0.2)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'white' }}>
                    {msg.role === 'ai' ? 'V' : '👤'}
                  </div>
                  <div style={{ padding: '0.7rem 1rem', borderRadius: 12, fontSize: '0.85rem', lineHeight: 1.6, maxWidth: '80%', background: msg.role === 'ai' ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, var(--gold), var(--gold-dark))', color: 'rgba(255,255,255,0.9)', borderBottomLeftRadius: msg.role === 'ai' ? 2 : 12, borderBottomRightRadius: msg.role === 'user' ? 2 : 12 }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── AMENITIES ── */}
      <section className="section bg-navy">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">World-Class Facilities</span>
            <h2>Everything You Could Desire</h2>
            <p>From the rooftop infinity pool to our award-winning spa, every facility at Luminara exceeds expectations.</p>
          </div>
          <div className="grid-4">
            {AMENITIES.map((a, i) => (
              <div key={i} className="amenity-card">
                <span className="amenity-icon">{a.icon}</span>
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Guest Stories</span>
            <h2>What Our Guests Say</h2>
            <p>Thousands of guests have made lifelong memories at Luminara. Here are a few of their stories.</p>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name[0]}</div>
                  <div>
                    <p className="testimonial-name">{t.name}</p>
                    <p className="testimonial-location">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container">
          <span className="eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Book Your Stay</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--white)', fontSize: 'clamp(2rem,4vw,3.5rem)', marginBottom: '1.25rem' }}>
            Your Perfect Escape Awaits
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '2.5rem', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto 2.5rem' }}>
            Reserve today and experience the Luminara difference — every detail considered, every moment cherished.
          </p>
          <div className="flex gap-3 flex-center">
            <Link href="/rooms" className="btn btn-gold btn-lg">Reserve a Room</Link>
            <Link href="/contact" className="btn btn-outline-gold btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          position: relative;
          height: 100vh;
          min-height: 700px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transform: scale(1.05);
          animation: heroZoom 20s ease-in-out infinite alternate;
        }
        @keyframes heroZoom {
          from { transform: scale(1.0); }
          to { transform: scale(1.08); }
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(13,27,42,0.7) 0%, rgba(13,27,42,0.5) 50%, rgba(13,27,42,0.8) 100%);
        }
        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          padding-bottom: 5rem;
        }
        .hero-title {
          font-family: var(--font-serif);
          font-size: clamp(2.8rem, 6vw, 5.5rem);
          color: var(--white);
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }
        .hero-subtitle {
          color: rgba(255,255,255,0.8);
          font-size: 1.15rem;
          max-width: 580px;
          margin: 0 auto 2.5rem;
          line-height: 1.7;
        }
        .booking-bar {
          position: relative;
          z-index: 20;
          margin-top: -2rem;
          margin-bottom: 0;
        }
      `}</style>
    </>
  );
}
