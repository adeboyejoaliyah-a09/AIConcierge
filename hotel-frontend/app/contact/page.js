'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="eyebrow">Get in Touch</span>
          <h1>Contact Us</h1>
          <p>Our team is available around the clock to assist with any enquiry, large or small.</p>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: '5rem', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '2rem', fontSize: '2rem' }}>Send Us a Message</h2>
              {sent ? (
                <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '3rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✉️</div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '0.5rem' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--gray-600)' }}>Thank you, {form.name}. We'll respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input type="text" className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-input" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select className="form-select" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required>
                      <option value="">Select a subject</option>
                      <option>Room Reservation</option>
                      <option>Dining Reservation</option>
                      <option>Spa Booking</option>
                      <option>Events & Weddings</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-textarea" placeholder="How can we help you?" value={form.message} onChange={e => setForm({...form, message: e.target.value})} required style={{ minHeight: '150px' }} />
                  </div>
                  <button type="submit" className="btn btn-gold" style={{ justifyContent: 'center' }}>Send Message</button>
                </form>
              )}
            </div>

            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginBottom: '2rem', fontSize: '2rem' }}>Find Us</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                {[
                  { icon: '📍', label: 'Address', value: '12 Ocean Boulevard, Victoria Island, Lagos, Nigeria' },
                  { icon: '📞', label: 'Phone', value: '+234 800 LUMINARA' },
                  { icon: '✉️', label: 'Email', value: 'reservations@luminara.hotel' },
                  { icon: '🕐', label: 'Front Desk', value: '24 hours / 7 days a week' },
                ].map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{c.icon}</span>
                    <div>
                      <p style={{ fontWeight: 600, color: 'var(--navy)', marginBottom: '0.2rem', fontSize: '0.9rem' }}>{c.label}</p>
                      <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'var(--navy)', borderRadius: 'var(--radius-md)', height: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
                🗺️ Interactive map coming soon
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
