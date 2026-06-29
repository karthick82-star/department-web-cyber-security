import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/objective', label: 'Objective' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/batch', label: 'Batch', matchPrefix: '/batch' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          transition: 'all 0.3s ease',
          background: scrolled
            ? 'rgba(2,12,71,0.98)'
            : 'linear-gradient(to bottom, rgba(2,12,71,0.96), rgba(2,12,71,0.78))',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(10px)',
          borderBottom: scrolled
            ? '1px solid rgba(32,120,207,0.25)'
            : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 28px rgba(0,0,0,0.25)' : 'none',
        }}
        role="navigation"
        aria-label="Main Navigation"
      >
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 28px',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Brand */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }} aria-label="Department Home">
            <div style={{
              width: '44px', height: '44px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <img
                src="images/logo.png"
                alt="Logo"
                style={{ width: '100px', height: '60px', objectFit: 'contain' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{
                fontFamily: "'EB Garamond', Georgia, serif",
                fontSize: '1rem',
                fontWeight: '700',
                color: 'white',
                letterSpacing: '0.02em',
                lineHeight: '1.2',
              }}>
                Computer Science
              </span>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.62rem',
                color: 'rgba(160,200,245,0.7)',
                letterSpacing: '0.04em',
                fontWeight: '500',
              }}>
                Dept. of Computer Science &amp; Cyber Security
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            listStyle: 'none',
            margin: 0, padding: 0,
          }} className="desktop-nav">
            {navLinks.map(({ to, label, matchPrefix }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={!matchPrefix}
                  style={({ isActive }) => {
                    const active = isActive || (matchPrefix && location.pathname.startsWith(matchPrefix));
                    return {
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.82rem',
                      fontWeight: active ? '600' : '500',
                      letterSpacing: '0.03em',
                      padding: '8px 15px',
                      borderRadius: '6px',
                      color: active ? '#9BC4F0' : 'rgba(255,255,255,0.78)',
                      background: active ? 'rgba(32,120,207,0.16)' : 'transparent',
                      borderBottom: active ? '2px solid rgba(32,120,207,0.7)' : '2px solid transparent',
                      transition: 'all 0.2s ease',
                      textDecoration: 'none',
                      display: 'block',
                    };
                  }}
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.style.color.includes('196')) {
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    const isActive = e.currentTarget.getAttribute('aria-current') === 'page';
                    e.currentTarget.style.color = isActive ? '#9BC4F0' : 'rgba(255,255,255,0.78)';
                    e.currentTarget.style.background = isActive ? 'rgba(32,120,207,0.16)' : 'transparent';
                  }}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            style={{
              display: 'none',
              flexDirection: 'column',
              gap: '5px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
            }}
            className="hamburger-btn"
          >
            {[0, 1, 2].map((i) => (
              <span key={i} style={{
                display: 'block',
                width: '24px', height: '2px',
                background: 'rgba(255,255,255,0.85)',
                borderRadius: '2px',
                transition: 'all 0.3s ease',
                transform: mobileOpen
                  ? i === 0 ? 'translateY(7px) rotate(45deg)'
                  : i === 2 ? 'translateY(-7px) rotate(-45deg)'
                  : 'scaleX(0)'
                  : 'none',
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.55)',
            zIndex: 998,
            backdropFilter: 'blur(4px)',
          }}
        />
      )}

      {/* Mobile Menu */}
      <div
        style={{
          position: 'fixed',
          top: '72px', left: 0, right: 0,
          background: 'rgba(2,12,71,0.99)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(32,120,207,0.25)',
          zIndex: 999,
          padding: '20px 24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          transform: mobileOpen ? 'translateY(0)' : 'translateY(-110%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
        }}
        className="mobile-menu"
      >
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9rem',
              fontWeight: '600',
              letterSpacing: '0.03em',
              padding: '13px 16px',
              borderRadius: '8px',
              color: isActive ? '#9BC4F0' : 'rgba(255,255,255,0.78)',
              background: isActive ? 'rgba(32,120,207,0.14)' : 'transparent',
              borderLeft: `3px solid ${isActive ? 'rgba(32,120,207,0.7)' : 'transparent'}`,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            })}
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Spacer */}
      <div style={{ height: '72px' }} />

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (min-width: 901px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </>
  );
}
