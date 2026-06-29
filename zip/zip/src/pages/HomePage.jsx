import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero/Hero';
import StatsSection from '../components/Cards/StatsSection';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

const exploreCards = [
  {
    to: '/about',
    title: 'About',
    desc: 'Vision, mission, and department overview',
  },
  {
    to: '/objective',
    title: 'Objectives',
    desc: 'Our academic goals and learning outcomes',
  },
  {
    to: '/faculty',
    title: 'Faculty',
    desc: 'Meet our expert teaching professionals',
  },
  {
    to: '/gallery',
    title: 'Gallery',
    desc: 'Events, workshops, and department activities',
  },
  {
    to: '/batch',
    title: 'Batch Directory',
    desc: 'Student profiles across 5 batch years (2022–2026)',
    badge: 'New',
  },
  {
    to: '/contact',
    title: 'Contact',
    desc: 'Reach out to our department office',
  },
];

const features = [
  'Ethical Hacking & Penetration Testing',
  'Network Security & Defense',
  'Digital Forensics & Incident Response',
  'Cloud Security & Compliance',
  'Industry-Aligned Curriculum',
];

export default function HomePage() {
  useScrollRevealAll();

  useEffect(() => {
    document.title = 'Home | Cyber Security Department';
  }, []);

  return (
    <>
      <Hero />
      <StatsSection />

      {/* Welcome Section */}
      <section className="section-pad" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="welcome-grid">
            <div className="welcome-text reveal">
              <div className="eyebrow">Welcome</div>
              <h2>Welcome to Our Department</h2>
              <p style={{ marginTop: '18px', color: 'var(--text-mid)', fontFamily: 'var(--font-body)', fontSize: '1.05rem', lineHeight: '1.85' }}>
                Welcome to the Department of Cyber Security. Our department provides quality education
                and practical training in ethical hacking, network security, digital forensics, and
                cyber defense technologies.
              </p>
              <p style={{ color: 'var(--text-mid)', fontFamily: 'var(--font-body)', fontSize: '1.05rem', lineHeight: '1.85' }}>
                We are committed to shaping professionals who can protect critical infrastructure,
                respond to emerging cyber threats, and contribute to the growing field of information security.
              </p>
              <div className="welcome-features">
                {features.map((f) => (
                  <div className="feature-item" key={f}>{f}</div>
                ))}
              </div>
              <div style={{ marginTop: '32px' }}>
                <Link to="/about" className="btn btn-primary">
                  Learn More About Us
                </Link>
              </div>
            </div>

            <div className="welcome-visual reveal">
              <div className="cyber-card">
                <div className="cyber-card-title">Department Overview</div>
                <h3>Building Tomorrow's Cyber Defenders</h3>
                <p>
                  Our hands-on lab environment, industry certifications, and expert faculty prepare
                  students for real-world cyber security challenges from day one.
                </p>
                <div className="cyber-tags">
                  {['CEH Prep', 'OSCP Training', 'SOC Operations', 'Malware Analysis', 'VAPT', 'Cryptography'].map((t) => (
                    <span className="cyber-tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '18px' }}>
                <div className="stat-card" style={{ padding: '22px' }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', fontWeight: '700', color: 'var(--blue-primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '7px' }}>
                    Latest
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: '700', color: 'var(--blue-dark)' }}>
                    Workshops &amp; Seminars
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-light)', marginTop: '5px' }}>
                    Regular industry sessions
                  </div>
                </div>
                <div className="stat-card" style={{ padding: '22px' }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', fontWeight: '700', color: 'var(--blue-primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '7px' }}>
                    Focus
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: '700', color: 'var(--blue-dark)' }}>
                    Research &amp; Innovation
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-light)', marginTop: '5px' }}>
                    Cutting-edge projects
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Department Section */}
      <section className="section-pad" style={{ background: 'var(--off-white)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-title reveal">
            <div className="eyebrow">Navigate</div>
            <h2>Explore the Department</h2>
            <p>Navigate through our department's key sections to learn more about our programs, people, and activities.</p>
          </div>
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}
            className="explore-grid"
          >
            {exploreCards.map(({ to, title, desc, badge }) => (
              <Link
                to={to}
                key={to}
                className="obj-card reveal"
                style={{ textDecoration: 'none', cursor: 'pointer', position: 'relative', display: 'block' }}
              >
                {badge && (
                  <span style={{
                    position: 'absolute', top: '16px', right: '16px',
                    background: 'var(--blue-primary)', color: 'white',
                    fontFamily: 'var(--font-body)', fontSize: '0.62rem', fontWeight: '700',
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    padding: '3px 10px', borderRadius: '20px',
                  }}>
                    {badge}
                  </span>
                )}
                <div style={{
                  width: '36px', height: '4px',
                  background: 'linear-gradient(90deg, var(--blue-primary), var(--blue-secondary))',
                  borderRadius: '2px',
                  marginBottom: '18px',
                }} />
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{title}</h3>
                <p style={{ fontSize: '0.89rem', color: 'var(--text-light)', margin: 0 }}>{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .explore-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 16px !important; }
        }
        @media (max-width: 400px) {
          .explore-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
