'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.href = '/login';
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span style={{ fontSize: '2.5rem' }}>✨</span>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--navy)', marginTop: '0.5rem' }}>Create Account</h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>Join Luminara for exclusive benefits</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" placeholder="Min. 8 characters" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required minLength={8} />
          </div>
          {error && <p className="form-error">⚠ {error}</p>}
          <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            {loading ? <span className="spinner" /> : 'Create Account'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--gray-600)', fontSize: '0.9rem' }}>
          Already a member? <Link href="/login" style={{ color: 'var(--gold)', fontWeight: 600 }}>Sign in →</Link>
        </p>
      </div>
      <style jsx>{`
        .auth-page { min-height: 100vh; background: var(--cream); display: flex; align-items: center; justify-content: center; padding: 6rem 1.25rem 3rem; }
        .auth-card { background: white; border-radius: var(--radius-lg); padding: 3rem; width: 100%; max-width: 440px; box-shadow: var(--shadow-lg); }
        .auth-header { text-align: center; margin-bottom: 2rem; }
      `}</style>
    </div>
  );
}
