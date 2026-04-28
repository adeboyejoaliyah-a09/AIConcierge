'use client';
export default function Footer() {
  return (
    <footer className="footer bg-navy">
      <div className="container">
        <div className="grid-4">
          <div className="footer-brand">
            <div className="logo-text">
              <span className="logo-brand text-cream">LUMINARA</span>
              <span className="logo-sub">HOTEL & SPA</span>
            </div>
            <p className="footer-desc">Experience the pinnacle of luxury and hospitality in the heart of the city.</p>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul>
              <li><a href="/rooms">Rooms & Suites</a></li>
              <li><a href="/dining">Fine Dining</a></li>
              <li><a href="/spa">Wellness & Spa</a></li>
              <li><a href="/offers">Exclusive Offers</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Concierge</h4>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/faq">FAQs</a></li>
              <li><a href="/map">Location</a></li>
              <li><a href="/careers">Careers</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-title">Newsletter</h4>
            <p className="footer-desc">Join our list for exclusive invitations and seasonal news.</p>
            <div className="footer-newsletter flex gap-1">
              <input type="email" placeholder="Your email address" className="form-input" />
              <button className="btn btn-gold btn-sm">Join</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Luminara Luxury Hotels. All rights reserved.</p>
          <div className="social-links flex gap-2">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>Twitter</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer { padding: 5rem 0 2rem; border-top: 1px solid rgba(201,169,110,0.2); }
        .footer-brand .logo-brand { font-family: var(--font-serif); font-size: 1.8rem; letter-spacing: 0.1em; }
        .footer-brand .logo-sub { font-size: 0.7rem; letter-spacing: 0.3em; color: var(--gold); display: block; margin-bottom: 1.5rem; }
        .footer-desc { font-size: 0.9rem; color: rgba(250,246,240,0.6); line-height: 1.7; margin-bottom: 1.5rem; }
        .footer-title { color: var(--gold); font-size: 0.9rem; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 1.5rem; }
        .footer-links ul { display: flex; flex-direction: column; gap: 0.8rem; }
        .footer-links a { font-size: 0.9rem; color: rgba(250,246,240,0.8); transition: var(--transition); }
        .footer-links a:hover { color: var(--gold); transform: translateX(5px); display: inline-block; }
        .footer-bottom { margin-top: 4rem; padding-top: 2rem; border-top: 1px solid rgba(250,246,240,0.1); display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; color: rgba(250,246,240,0.4); }
        .footer-newsletter { margin-top: 1rem; }
        .footer-newsletter .form-input { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); color: white; }
      `}</style>
    </footer>
  );
}
