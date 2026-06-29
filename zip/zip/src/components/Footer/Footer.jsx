import { Link } from 'react-router-dom';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Department' },
  { to: '/objective', label: 'Objectives' },
  { to: '/faculty', label: 'Faculty Members' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/batch', label: 'Batch Directory' },
  { to: '/contact', label: 'Contact Us' },
];

const socialLinks = [
  { href: '#', label: 'LinkedIn' },
  { href: '#', label: 'Twitter' },
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      {/* Top accent line */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, transparent, var(--blue-primary), var(--blue-secondary), var(--blue-primary), transparent)' }} />

      <div className="container" style={{ paddingTop: '64px' }}>
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                width: '44px', height: '44px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <img
                  src="images/logo.png"
                  alt="Logo"
                  style={{ width: '100px', height: '60px', objectFit: 'contain' }}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <div>
                <div style={{ fontFamily: "'EB Garamond', Georgia, serif", fontWeight: '700', color: 'white', fontSize: '1.05rem', letterSpacing: '0.01em' }}>
                  Computer Science Dept.
                </div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(160,200,245,0.6)', fontWeight: '500', letterSpacing: '0.04em' }}>
                  Department of Excellence
                </div>
              </div>
            </div>
            <p>
              Providing world-class cyber security education and training to build the next generation of digital defenders.
            </p>
            <div className="social-row">
              {socialLinks.map(({ href, label }) => (
                <a key={label} href={href} className="social-btn" aria-label={label} target="_blank" rel="noopener noreferrer">
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.62rem',
                    fontWeight: '700',
                    letterSpacing: '0.02em',
                    color: 'rgba(255,255,255,0.6)',
                  }}>
                    {label.slice(0, 2).toUpperCase()}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4>Quick Links</h4>
            <div className="footer-links">
              {quickLinks.map(({ to, label }) => (
                <Link key={to} to={to}>{label}</Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4>Contact Info</h4>
            <div className="footer-links">
              <a href="mailto:cybersecurity@college.edu">cybersecurity@college.edu</a>
              <a href="tel:+918667316956">+91 8667316956</a>
            </div>
            <div style={{ marginTop: '18px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', lineHeight: '1.9' }}>
              Cyber Security Department<br />
              Erode Arts and Science College<br />
              Erode, Tamil Nadu — 638009
            </div>
            <div style={{ marginTop: '20px' }}>
              <h4 style={{ marginBottom: '10px' }}>Office Hours</h4>
              <div style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.4)', lineHeight: '1.95' }}>
                Mon – Fri: 9:00 AM – 5:00 PM<br />
                Saturday: 9:00 AM – 1:00 PM
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} <span>Cyber Security Department</span>. All Rights Reserved.</div>
          <div>Built with Care for Digital Excellence</div>
        </div>
      </div>
    </footer>
  );
}
