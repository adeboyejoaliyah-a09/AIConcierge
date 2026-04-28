'use client';
import { useState } from 'react';
import Link from 'next/link';

const ROOMS = [
  { id: 1, type: 'Suite', name: 'Deluxe Ocean View Suite', price: 350, capacity: 2, size: '65 m²', desc: 'Stunning panoramic views of the Atlantic from your private balcony. Furnished with bespoke décor, a king bed, and a marble ensuite.', amenities: ['Ocean View', 'King Bed', 'Mini Bar', 'Jacuzzi', 'WiFi', 'Balcony'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80' },
  { id: 2, type: 'Room', name: 'Executive King Room', price: 220, capacity: 2, size: '45 m²', desc: 'Spacious and elegantly appointed with a dedicated workspace, premium bedding, and city skyline views.', amenities: ['City View', 'King Bed', 'Work Desk', 'Nespresso', 'WiFi', 'Safe'], image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80' },
  { id: 3, type: 'Penthouse', name: 'Grand Penthouse', price: 750, capacity: 4, size: '180 m²', desc: 'The ultimate expression of luxury. Private terrace, butler service, full kitchen, and multi-room layout.', amenities: ['Private Terrace', 'Butler', 'Jacuzzi', 'Kitchen', 'WiFi', 'Living Room'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80' },
  { id: 4, type: 'Room', name: 'Classic Twin Room', price: 160, capacity: 2, size: '35 m²', desc: 'Perfectly suited for two travellers, featuring two premium twin beds and a serene garden view.', amenities: ['Garden View', 'Twin Beds', 'WiFi', 'Safe', 'Minibar'], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80' },
  { id: 5, type: 'Suite', name: 'Honeymoon Suite', price: 480, capacity: 2, size: '80 m²', desc: 'Designed for romance — private plunge pool, champagne service, and breathtaking sunset views.', amenities: ['Plunge Pool', 'Champagne', 'Sunset View', 'King Bed', 'WiFi', 'Butler'], image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80' },
  { id: 6, type: 'Room', name: 'Deluxe Garden Room', price: 195, capacity: 2, size: '40 m²', desc: 'Serene and beautifully decorated, opening directly onto our lush tropical garden courtyard.', amenities: ['Garden Access', 'King Bed', 'WiFi', 'Bathtub', 'Minibar'], image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80' },
];

const TYPES = ['All', 'Room', 'Suite', 'Penthouse'];

export default function RoomsPage() {
  const [filter, setFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [guests, setGuests] = useState(1);

  const filtered = ROOMS.filter(r =>
    (filter === 'All' || r.type === filter) &&
    r.price <= maxPrice &&
    r.capacity >= guests
  );

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Accommodations</span>
          <h1>Rooms & Suites</h1>
          <p>From elegant rooms to magnificent penthouses — each space is a retreat designed to delight your senses.</p>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          {/* Filters */}
          <div className="rooms-filters">
            <div className="filter-types flex gap-2">
              {TYPES.map(t => (
                <button key={t} onClick={() => setFilter(t)} className={`filter-btn ${filter === t ? 'active' : ''}`}>{t}</button>
              ))}
            </div>
            <div className="filter-controls flex gap-4">
              <div className="form-group">
                <label className="form-label">Max Price: ${maxPrice}/night</label>
                <input type="range" min="100" max="1000" step="50" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="price-range" />
              </div>
              <div className="form-group">
                <label className="form-label">Min Guests</label>
                <select className="form-select" value={guests} onChange={e => setGuests(Number(e.target.value))}>
                  {[1,2,3,4].map(n => <option key={n} value={n}>{n}+</option>)}
                </select>
              </div>
            </div>
          </div>

          <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem', marginBottom: '2rem' }}>{filtered.length} room{filtered.length !== 1 ? 's' : ''} found</p>

          {/* Grid */}
          <div className="grid-3">
            {filtered.map(room => (
              <div key={room.id} className="room-card">
                <div className="room-card-image">
                  <img src={room.image} alt={room.name} />
                  <span className="room-card-badge badge badge-gold">{room.type}</span>
                </div>
                <div className="room-card-body">
                  <p className="room-card-type">{room.type} · {room.size}</p>
                  <h3 className="room-card-name">{room.name}</h3>
                  <p className="room-card-desc">{room.desc}</p>
                  <div className="room-card-amenities">
                    {room.amenities.slice(0, 4).map(a => <span key={a} className="amenity-tag">{a}</span>)}
                  </div>
                  <div className="room-card-footer">
                    <div className="room-card-price">
                      <span className="room-price-amount">${room.price}</span>
                      <span className="room-price-label">per night · {room.capacity} guests</span>
                    </div>
                    <Link href={`/rooms/${room.id}`} className="btn btn-navy btn-sm">View & Book</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray-400)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <p>No rooms match your filters. Try adjusting your search.</p>
            </div>
          )}
        </div>
      </section>

      <style jsx>{`
        .rooms-filters {
          background: white;
          border-radius: var(--radius-md);
          padding: 1.75rem 2rem;
          margin-bottom: 2.5rem;
          box-shadow: var(--shadow-sm);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        .filter-btn {
          padding: 0.5rem 1.25rem;
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1.5px solid var(--gray-200);
          color: var(--gray-600);
          background: white;
          cursor: pointer;
          transition: var(--transition);
        }
        .filter-btn.active, .filter-btn:hover {
          background: var(--navy);
          color: white;
          border-color: var(--navy);
        }
        .price-range { width: 180px; accent-color: var(--gold); cursor: pointer; }
      `}</style>
    </>
  );
}
