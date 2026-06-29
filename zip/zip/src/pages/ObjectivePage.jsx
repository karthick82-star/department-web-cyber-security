import { useEffect } from 'react';
import PageHero from '../components/UI/PageHero';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

const objectives = [
  {
    title: 'Quality Education',
    desc: 'Provide quality education in ethical hacking, network security, digital forensics, and cyber defense technologies to meet industry standards.',
    color: 'var(--blue-primary)',
  },
  {
    title: 'Industry-Ready Graduates',
    desc: 'Develop technically proficient graduates capable of addressing real-world cybersecurity challenges from day one of their career.',
    color: 'var(--blue-dark)',
  },
  {
    title: 'Research & Innovation',
    desc: 'Foster research culture and encourage students to contribute to the field of information security through projects and publications.',
    color: 'var(--blue-secondary)',
  },
  {
    title: 'Ethical Professionals',
    desc: 'Build ethical security professionals grounded in legal and compliance standards — professionals who protect, not exploit.',
    color: 'var(--blue-navy)',
  },
  {
    title: 'Evolving Curriculum',
    desc: 'Ensure industry-aligned curriculum continuously updated with emerging threats, tools, and cybersecurity technologies.',
    color: 'var(--blue-primary)',
  },
  {
    title: 'Certification Support',
    desc: 'Support students in obtaining recognized certifications (CEH, OSCP, CompTIA Security+, AWS Security) with guidance and resources.',
    color: 'var(--blue-secondary)',
  },
  {
    title: 'Practical Labs',
    desc: 'Provide state-of-the-art lab infrastructure for hands-on learning in penetration testing, SIEM, forensics, and network security.',
    color: 'var(--blue-dark)',
  },
  {
    title: 'Industry Collaboration',
    desc: 'Establish and maintain strong industry partnerships to facilitate guest lectures, internships, and placement opportunities.',
    color: 'var(--blue-navy)',
  },
  {
    title: 'Community Awareness',
    desc: 'Contribute to society through cybersecurity awareness programs, workshops, and drug-free/cyber-crime awareness campaigns.',
    color: 'var(--blue-secondary)',
  },
];

const programs = [
  {
    name: 'B.Sc Computer Science (Cyber Security)',
    duration: '3 Years',
    eligibility: '+2 (Any Stream) with 55% aggregate',
    desc: 'A comprehensive undergraduate program covering all aspects of cyber security from fundamentals to advanced topics.',
  },
];

export default function ObjectivePage() {
  useScrollRevealAll();
  useEffect(() => { document.title = 'Objectives | Cyber Security Department'; }, []);

  return (
    <>
      <PageHero title="Objectives" subtitle="Our academic goals and learning outcomes" />

      {/* Objectives Grid */}
      <section className="section-pad">
        <div className="container">
          <div className="section-title reveal">
            <h2>Department Objectives</h2>
            <p>Our core objectives guide every aspect of how we teach, research, and prepare students for the cybersecurity industry.</p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
            }}
            className="obj-grid"
          >
            {objectives.map(({ num, title, desc, color }) => (
              <div
                key={num}
                className="obj-card reveal"
                style={{ position: 'relative', overflow: 'hidden' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '-10px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '4rem',
                    fontWeight: '900',
                    color: `${color}10`,
                    lineHeight: 1,
                    letterSpacing: '-0.04em',
                    pointerEvents: 'none',
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    width: '36px',
                    height: '4px',
                    background: color,
                    borderRadius: '2px',
                    marginBottom: '16px',
                  }}
                />
                <h3 style={{ fontSize: '1.05rem', marginBottom: '10px', color: 'var(--blue-dark)' }}>
                  {title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-mid)', margin: 0, lineHeight: '1.7' }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-pad" style={{ background: 'var(--off-white)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>Programs Offered</h2>
            <p>Explore our structured academic programs designed to prepare you for a career in cyber security.</p>
          </div>

          {programs.map((p) => (
            <div
              key={p.name}
              className="reveal"
              style={{
                background: 'white',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px',
                maxWidth: '800px',
                margin: '0 auto',
                borderLeft: '4px solid var(--blue-primary)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>{p.name}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '16px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Duration</div>
                  <div style={{ fontWeight: '600', color: 'var(--blue-dark)' }}>{p.duration}</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Eligibility</div>
                  <div style={{ fontWeight: '600', color: 'var(--blue-dark)' }}>{p.eligibility}</div>
                </div>
              </div>
              <p style={{ color: 'var(--text-mid)', margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Curriculum Tags */}
      <section className="section-pad">
        <div className="container">
          <div className="section-title reveal">
            <h2>Core Curriculum Areas</h2>
            <p>Topics and technologies covered throughout the program.</p>
          </div>
          <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', maxWidth: '800px', margin: '0 auto' }}>
            {[
              'Ethical Hacking', 'Penetration Testing', 'Digital Forensics', 'Network Security',
              'Cryptography', 'Web Application Security', 'Malware Analysis', 'SIEM & SOC',
              'Cloud Security', 'Incident Response', 'VAPT', 'Blockchain Security',
              'IoT Security', 'Mobile Security', 'Secure Coding', 'Cyber Law & Compliance',
              'Risk Management', 'Threat Intelligence', 'Identity & Access Management',
            ].map((tag) => (
              <span
                key={tag}
                style={{
                  background: 'var(--off-white)',
                  border: '1px solid var(--border-light)',
                  borderRadius: '20px',
                  padding: '6px 16px',
                  fontSize: '0.85rem',
                  color: 'var(--text)',
                  fontWeight: '500',
                  transition: 'all 0.2s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'var(--blue-dark)';
                  e.target.style.color = 'white';
                  e.target.style.borderColor = 'var(--blue-dark)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'var(--off-white)';
                  e.target.style.color = 'var(--text)';
                  e.target.style.borderColor = 'var(--border-light)';
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .obj-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .obj-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
