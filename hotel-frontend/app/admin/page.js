'use client';
import { useState, useEffect } from 'react';

export default function AdminPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/login'; return; }
    fetch('http://localhost:5000/api/admin/bookings', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json()).then(data => {
      setBookings(Array.isArray(data) ? data : []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    revenue: bookings.reduce((s, b) => s + (b.total_price || 0), 0),
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: '7rem' }}>
      <div className="container">
        <div style={{ marginBottom: '3rem' }}>
          <span className="eyebrow">Hotel Management</span>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', fontSize: '2.5rem', marginTop: '0.5rem' }}>Admin Dashboard</h1>
        </div>

        <div className="grid-4" style={{ marginBottom: '3rem' }}>
          {[
            { label: 'Total Bookings', value: stats.total, icon: '📅', color: 'var(--navy)' },
            { label: 'Pending', value: stats.pending, icon: '⏳', color: '#e67e22' },
            { label: 'Confirmed', value: stats.confirmed, icon: '✅', color: 'var(--success)' },
            { label: 'Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: '💰', color: 'var(--gold-dark)' },
          ].map((s, i) => (
            <div key={i} style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '1.75rem', boxShadow: 'var(--shadow-sm)', borderTop: `4px solid ${s.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.75rem' }}>{s.icon}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)', marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '1.75rem', fontSize: '1.5rem' }}>All Reservations</h2>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray-400)' }}>Loading...</div>
          ) : bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray-400)' }}>No bookings yet.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--gray-200)' }}>
                    {['Guest', 'Room', 'Check-in', 'Check-out', 'Guests', 'Total', 'Status'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '0.75rem 1rem', color: 'var(--gray-400)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id} style={{ borderBottom: '1px solid var(--gray-100)' }}>
                      <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--navy)' }}>{b.user_name}</td>
                      <td style={{ padding: '1rem', color: 'var(--gray-600)' }}>{b.room_name}</td>
                      <td style={{ padding: '1rem', color: 'var(--gray-600)' }}>{b.check_in}</td>
                      <td style={{ padding: '1rem', color: 'var(--gray-600)' }}>{b.check_out}</td>
                      <td style={{ padding: '1rem', color: 'var(--gray-600)' }}>{b.guests}</td>
                      <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--navy)' }}>${b.total_price}</td>
                      <td style={{ padding: '1rem' }}>
                        <span className={`badge ${b.status === 'confirmed' ? 'badge-success' : b.status === 'cancelled' ? 'badge-error' : 'badge-navy'}`}>{b.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
