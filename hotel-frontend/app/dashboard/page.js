'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/login'; return; }
    setUser(u);

    fetch('http://localhost:5000/api/my-bookings', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(data => {
      setBookings(Array.isArray(data) ? data : []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const statusColor = (s) => s === 'confirmed' ? 'badge-success' : s === 'cancelled' ? 'badge-error' : 'badge-navy';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: '7rem' }}>
      <div className="container">
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', fontSize: '2.5rem' }}>My Dashboard</h1>
          {user && <p style={{ color: 'var(--gray-600)', marginTop: '0.5rem' }}>Welcome back, <strong>{user.name}</strong> 👋</p>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { label: 'Total Bookings', value: bookings.length, icon: '📅' },
            { label: 'Upcoming', value: bookings.filter(b => b.status !== 'cancelled' && new Date(b.check_in) >= new Date()).length, icon: '🏨' },
            { label: 'Completed', value: bookings.filter(b => new Date(b.check_out) < new Date()).length, icon: '✅' },
          ].map((s, i) => (
            <div key={i} style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '1.75rem', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <span style={{ fontSize: '2.5rem' }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700, color: 'var(--navy)' }}>{s.value}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', fontSize: '1.5rem' }}>My Reservations</h2>
            <Link href="/rooms" className="btn btn-gold btn-sm">+ New Booking</Link>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray-400)' }}>Loading...</div>
          ) : bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
              <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛏️</p>
              <p style={{ color: 'var(--gray-400)', marginBottom: '1.5rem' }}>No bookings yet. Start planning your perfect stay.</p>
              <Link href="/rooms" className="btn btn-navy">Explore Rooms</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {bookings.map(b => (
                <div key={b.id} style={{ border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '0.4rem' }}>{b.room_name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)' }}>📅 {b.check_in} → {b.check_out} &nbsp;·&nbsp; 👥 {b.guests} guest{b.guests > 1 ? 's' : ''}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--navy)' }}>${b.total_price}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Total</div>
                    </div>
                    <span className={`badge ${statusColor(b.status)}`}>{b.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
