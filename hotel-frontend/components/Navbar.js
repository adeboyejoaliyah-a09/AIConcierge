'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check auth
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (token) {
      setIsLoggedIn(true);
      setUserName(user.name);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container flex-between">
        <Link href="/" className="nav-logo">
          <span className="logo-icon">🛎️</span>
          <div className="logo-text">
            <span className="logo-brand">LUMINARA</span>
            <span className="logo-sub">HOTEL & SPA</span>
          </div>
        </Link>

        <div className="nav-links flex gap-4">
          <Link href="/rooms" className="nav-link">Rooms</Link>
          <Link href="/dining" className="nav-link">Dining</Link>
          <Link href="/spa" className="nav-link">Wellness</Link>
          <Link href="/about" className="nav-link">About</Link>
        </div>

        <div className="nav-actions flex gap-3">
          {isLoggedIn ? (
            <div className="user-menu flex gap-2">
              <span className="user-name">Hello, {userName}</span>
              <button onClick={handleLogout} className="btn-sm btn-outline-gold">Logout</button>
            </div>
          ) : (
            <>
              <Link href="/login" className="nav-link">Sign In</Link>
              <Link href="/register" className="btn btn-gold btn-sm">Join Now</Link>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 90px;
          display: flex;
          align-items: center;
          z-index: 1000;
          transition: var(--transition);
          background: transparent;
        }
        .navbar.scrolled {
          height: 70px;
          background: rgba(13, 27, 42, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-md);
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--white);
        }
        .logo-icon { font-size: 1.8rem; }
        .logo-text { display: flex; flex-direction: column; }
        .logo-brand { font-family: var(--font-serif); font-size: 1.4rem; font-weight: 700; letter-spacing: 0.1em; line-height: 1; }
        .logo-sub { font-size: 0.6rem; letter-spacing: 0.3em; color: var(--gold); font-weight: 600; }
        .nav-link {
          color: var(--white);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          transition: var(--transition);
          opacity: 0.8;
        }
        .nav-link:hover { opacity: 1; color: var(--gold); }
        .user-name { color: var(--white); font-size: 0.85rem; }
      `}</style>
    </nav>
  );
}
