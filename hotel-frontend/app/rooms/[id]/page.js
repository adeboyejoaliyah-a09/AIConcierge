'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const ROOMS = {
  1: { id: 1, type: 'Suite', name: 'Deluxe Ocean View Suite', price: 350, capacity: 2, size: '65 m²', desc: 'Wake to breathtaking Atlantic panoramas from your private balcony. This suite features a bespoke king bed, marble en-suite with soaking tub, a dedicated lounge area, and a curated mini-bar. Butler service available on request.', amenities: ['Ocean View', 'King Bed', 'Jacuzzi', 'Mini Bar', 'Balcony', 'WiFi', 'Butler Service', 'Room Service 24/7', 'Smart TV', 'Safe'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85' },
  2: { id: 2, type: 'Room', name: 'Executive King Room', price: 220, capacity: 2, size: '45 m²', desc: 'Elegantly appointed for the discerning business or leisure traveller. Features a dedicated workstation, city skyline views, Nespresso machine, and plush premium bedding. Everything you need for an exceptional stay.', amenities: ['City View', 'King Bed', 'Work Desk', 'Nespresso', 'WiFi', 'Smart TV', 'Room Service 24/7', 'Safe', 'Minibar'], image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85' },
  3: { id: 3, type: 'Penthouse', name: 'Grand Penthouse', price: 750, capacity: 4, size: '180 m²', desc: 'The pinnacle of luxury. Spanning the entire top floor, the Grand Penthouse boasts a private rooftop terrace, dedicated butler, fully equipped kitchen, separate living and dining rooms, and a private Jacuzzi with panoramic views.', amenities: ['Private Terrace', 'Butler', 'Jacuzzi', 'Kitchen', 'WiFi', 'Living Room', 'Dining Room', 'Smart TV', 'Laundry', 'Airport Transfer'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85' },
  4: { id: 4, type: 'Room', name: 'Classic Twin Room', price: 160, capacity: 2, size: '35 m²', desc: 'Perfectly suited for two travellers. Features two premium twin beds, a serene garden view, and all essential amenities for a comfortable and restful stay.', amenities: ['Garden View', 'Twin Beds', 'WiFi', 'Safe', 'Minibar', 'Smart TV'], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85' },
  5: { id: 5, type: 'Suite', name: 'Honeymoon Suite', price: 480, capacity: 2, size: '80 m²', desc: 'Designed exclusively for romance. Includes a private plunge pool, champagne-on-arrival service, rose petal turndown, king bed with Egyptian cotton linens, and sunset views that take your breath away.', amenities: ['Plunge Pool', 'Champagne', 'Sunset View', 'King Bed', 'WiFi', 'Butler', 'Rose Petal Turndown', 'Couples Spa Package'], image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85' },
  6: { id: 6, type: 'Room', name: 'Deluxe Garden Room', price: 195, capacity: 2, size: '40 m²', desc: 'Open your doors directly onto our lush tropical garden courtyard. A serene retreat featuring a king bed, freestanding bathtub, and natural garden ambiance that soothes the senses.', amenities: ['Garden Access', 'King Bed', 'WiFi', 'Bathtub', 'Minibar', 'Smart TV'], image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85' },
};

export default function RoomDetailPage() {
  const params = useParams();
  const room = ROOMS[params.id];
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState('');

  if (!room) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '3rem' }}>🔍</p>
        <h2 style={{ fontFamily: 'var(--font-serif)' }}>Room not found</h2>
        <Link href="/rooms" className="btn btn-gold" style={{ marginTop: '1rem' }}>Browse Rooms</Link>
      </div>
    </div>
  );

  const nights = checkIn && checkOut ? Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000)) : 1;
  const total = room.price * nights;

  const handleBook = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) { window.location.href = '/login'; return; }
    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ room_id: room.id, check_in: checkIn, check_out: checkOut, guests, total_price: total }),
      });
      if (!res.ok) throw new Error('Booking failed');
      setBooked(true);
    } catch { setError('Could not complete booking. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <>
      <div style={{ height: '60vh', minHeight: 400, position: 'relative', overflow: 'hidden', marginTop: '-1px' }}>
        <img src={room.image} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,27,42,0.7) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', bottom: '2.5rem', left: 0, right: 0 }}>
          <div className="container">
            <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>{room.type}</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', color: 'white', fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '0.5rem' }}>{room.name}</h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>Up to {room.capacity} guests · {room.size}</p>
          </div>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '4rem', alignItems: 'start' }}>
            {/* Room Details */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '1.25rem', fontSize: '1.75rem' }}>About This Room</h2>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '1.02rem' }}>{room.desc}</p>

              <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '1.25rem' }}>Room Amenities</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '3rem' }}>
                {room.amenities.map(a => (
                  <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--gray-700)', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--gold)', fontWeight: 700 }}>✓</span> {a}
                  </div>
                ))}
              </div>

              <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '2rem', border: '1px solid var(--gray-200)' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '1rem' }}>Hotel Policies</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--gray-600)' }}>
                  <p>🕒 <strong>Check-in:</strong> 3:00 PM &nbsp;|&nbsp; <strong>Check-out:</strong> 11:00 AM</p>
                  <p>🚭 Non-smoking rooms available</p>
                  <p>🐾 Pet-friendly rooms available on request</p>
                  <p>❌ Free cancellation up to 48 hours before check-in</p>
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '2rem', boxShadow: 'var(--shadow-lg)', position: 'sticky', top: '6rem', border: '1px solid var(--gray-200)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700, color: 'var(--navy)' }}>${room.price}</span>
                <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}> / night</span>
              </div>

              {booked ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>🎉</div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '0.5rem' }}>Booking Confirmed!</h3>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Your reservation has been received. Check your email for details.</p>
                  <Link href="/dashboard" className="btn btn-navy" style={{ width: '100%', justifyContent: 'center' }}>View My Bookings</Link>
                </div>
              ) : (
                <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Check-in</label>
                    <input type="date" className="form-input" value={checkIn} onChange={e => setCheckIn(e.target.value)} min={new Date().toISOString().split('T')[0]} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Check-out</label>
                    <input type="date" className="form-input" value={checkOut} onChange={e => setCheckOut(e.target.value)} min={checkIn || new Date().toISOString().split('T')[0]} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Guests</label>
                    <select className="form-select" value={guests} onChange={e => setGuests(Number(e.target.value))}>
                      {Array.from({length: room.capacity}, (_, i) => i + 1).map(n => (
                        <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>

                  {checkIn && checkOut && (
                    <div style={{ background: 'var(--cream)', borderRadius: 'var(--radius-sm)', padding: '1rem', fontSize: '0.88rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', color: 'var(--gray-600)' }}>
                        <span>${room.price} × {nights} night{nights > 1 ? 's' : ''}</span>
                        <span>${room.price * nights}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--navy)', borderTop: '1px solid var(--gray-200)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
                        <span>Total</span>
                        <span>${total}</span>
                      </div>
                    </div>
                  )}

                  {error && <p className="form-error">{error}</p>}
                  <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                    {loading ? <span className="spinner" /> : 'Reserve Now'}
                  </button>
                  <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--gray-400)' }}>Free cancellation · No credit card fees</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
