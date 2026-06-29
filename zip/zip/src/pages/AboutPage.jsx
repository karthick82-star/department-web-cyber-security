import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/UI/PageHero';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

const highlights = [
  {
    title: 'Advanced Security Labs',
    desc: 'Three dedicated labs equipped with penetration testing tools, SIEM platforms, and forensic workstations.',
  },
  {
    title: 'Expert Faculty',
    desc: 'Highly qualified faculty with specializations in ethical hacking, digital forensics, cloud security, and network defense.',
  },
  {
    title: 'Industry Events',
    desc: 'Regular workshops, seminars, CTF competitions, and guest lectures from top cybersecurity professionals.',
  },
  {
    title: 'Placement Support',
    desc: 'Dedicated placement training, mock interviews, and industry connections to help students launch successful careers.',
  },
  {
    title: 'Research Culture',
    desc: 'Students are encouraged to publish research, participate in national competitions, and contribute to open-source projects.',
  },
  {
    title: 'Ethical Foundation',
    desc: 'We build not just technical skills but a strong ethical compass — producing responsible security professionals.',
  },
];

export default function AboutPage() {
  useScrollRevealAll();
  useEffect(() => { document.title = 'About | Cyber Security Department'; }, []);

  return (
    <>
      <PageHero title="About the Department" />

      {/* Intro */}
      <section className="section-pad">
        <div className="container">
          <div className="welcome-grid">
            <div className="welcome-text reveal">
              <div className="eyebrow">Our Story</div>
              <h2>Who We Are</h2>
              <p style={{ marginTop: '16px', color: 'var(--text-mid)', fontFamily: "var(--font-body)", fontSize: '1.05rem', lineHeight: '1.85' }}>
                The Department of Cyber Security focuses on developing skilled cybersecurity professionals
                with strong technical knowledge and ethical values. Students gain practical knowledge
                through workshops, seminars, projects, and laboratory training.
              </p>
              <p style={{ color: 'var(--text-mid)' }}>
                Our department was established with a clear purpose: to address the growing demand for
                cybersecurity talent in India and globally. We combine rigorous academic coursework with
                industry-level practical training to ensure our graduates are job-ready from day one.
              </p>
              <p style={{ color: 'var(--text-mid)' }}>
                With state-of-the-art labs, dedicated faculty, and strong industry partnerships, we provide
                an environment where curiosity meets technical expertise, and students grow into ethical
                cybersecurity professionals.
              </p>
              <div className="welcome-features" style={{ marginTop: '24px' }}>
                {[
                  'Recognized by leading industry bodies',
                  'Strong placement record across top IT firms',
                  'Regular industry expert guest lectures',
                  'National-level symposium organized annually',
                ].map((f) => (
                  <div className="feature-item" key={f}>{f}</div>
                ))}
              </div>
            </div>

            <div className="welcome-visual reveal">
              <div className="cyber-card">
                <div className="cyber-card-title">Department Profile</div>
                <h3>Established with Purpose</h3>
                <p>
                  Since our founding, we have maintained a commitment to academic excellence,
                  ethical standards, and practical relevance in every program we deliver.
                </p>
                <div style={{ marginTop: '28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', position: 'relative', zIndex: 1 }}>
                  {[
                    { val: '4+', lbl: 'Years Active' },
                    { val: '240+', lbl: 'Students Trained' },
                    { val: '3', lbl: 'Cyber Labs' },
                    { val: '15+', lbl: 'Events / Year' },
                  ].map(({ val, lbl }) => (
                    <div key={lbl} style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: '700', color: '#9BC4F0' }}>{val}</div>
                      <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Vision / Mission */}
          <div className="vm-grid">
            <div className="vm-card vision reveal">
              <div style={{
                width: '36px', height: '4px',
                background: 'linear-gradient(90deg, var(--blue-primary), var(--blue-secondary))',
                borderRadius: '2px',
                marginBottom: '20px',
              }} />
              <h3>Our Vision</h3>
              <p>
                To be a nationally recognized center of excellence in Cyber Security education,
                producing technically proficient, ethically grounded professionals who safeguard
                the digital infrastructure of tomorrow's world.
              </p>
              <ul style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: 0 }}>
                {['Excellence in academic research and teaching', 'Global recognition in cyber security education', 'Nurturing innovation and entrepreneurship'].map((i) => (
                  <li className="feature-item" key={i}>{i}</li>
                ))}
              </ul>
            </div>

            <div className="vm-card mission reveal">
              <div style={{
                width: '36px', height: '4px',
                background: 'linear-gradient(90deg, var(--blue-secondary), var(--blue-dark))',
                borderRadius: '2px',
                marginBottom: '20px',
              }} />
              <h3>Our Mission</h3>
              <p>
                To impart quality education in Cyber Security through an innovative curriculum,
                practical laboratory sessions, and industry collaboration — empowering students to
                meet the evolving demands of the digital security landscape.
              </p>
              <ul style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: 0 }}>
                {['Delivering industry-aligned education', 'Fostering research and development culture', 'Building ethical security professionals'].map((i) => (
                  <li className="feature-item" key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-pad" style={{ background: 'var(--off-white)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>What Sets Us Apart</h2>
            <p>We go beyond textbooks to deliver a transformative learning experience rooted in real-world security challenges.</p>
          </div>
          <div className="objectives-grid">
            {highlights.map(({ title, desc }) => (
              <div className="obj-card reveal" key={title}>
                <div style={{
                  width: '36px', height: '4px',
                  background: 'linear-gradient(90deg, var(--blue-primary), var(--blue-secondary))',
                  borderRadius: '2px',
                  marginBottom: '18px',
                }} />
                <h3 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>{title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-mid)', margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="reveal">
            <h2 style={{ marginBottom: '16px' }}>Ready to Join Us?</h2>
            <p style={{ color: 'var(--text-mid)', maxWidth: '520px', margin: '0 auto 28px' }}>
              Take the first step toward a rewarding career in cyber security. Reach out to our department today.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
              <Link to="/faculty" className="btn btn-secondary">
                Meet Faculty
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
