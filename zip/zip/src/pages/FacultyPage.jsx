import { useState, useEffect, useRef } from 'react';
import PageHero from '../components/UI/PageHero';
import { LoadingSpinner, ErrorMessage } from '../components/UI/StatusComponents';
import { facultyAPI } from '../utils/api';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

// ── Static fallback (matches original HTML + existing React data) ────────────
const STATIC_FACULTY = [
  {
    _id: '1',
    name: 'Dr. M. Daniel Mano',
    designation: 'Head of Department',
    qualification: 'Ph.D. in Computer Science & Engineering',
    specializations: ['Cyber Security', 'Network Defense', 'IDS/IPS', 'Security Policy'],
    bio: 'Dr. Daniel Mano leads the Department of Cyber Security with extensive expertise in network defense, intrusion detection, and cybersecurity policy. With years of research and teaching experience, he mentors students to become industry-ready professionals.',
    photo: 'images/daniel.jpg',
    order: 1,
  },
  {
    _id: '2',
    name: 'Ms. Selvi',
    designation: 'Assistant Professor',
    qualification: 'M.Tech in Information Security',
    specializations: ['Ethical Hacking', 'Penetration Testing', 'VAPT', 'Web Security'],
    bio: 'Specializes in ethical hacking and penetration testing methodologies. Conducts hands-on lab sessions on vulnerability assessment, exploit development, and web application security for students.',
    photo: 'images/selvi.jpg',
    order: 2,
  },
  {
    _id: '3',
    name: 'Ms. Saranya',
    designation: 'Assistant Professor',
    qualification: 'M.Sc. Cyber Security',
    specializations: ['Digital Forensics', 'Incident Response', 'Malware Analysis', 'DFIR'],
    bio: "Expert in digital forensics and incident response. Leads the department's forensic investigation lab and guides students through real-world case studies in evidence collection and analysis.",
    photo: 'images/saranya.jpg',
    order: 3,
  },
  {
    _id: '4',
    name: 'Ms. Anitha',
    designation: 'Assistant Professor',
    qualification: 'M.Tech in Network Security',
    specializations: ['Cloud Security', 'Network Protocols', 'Firewall Config', 'AWS Security'],
    bio: 'Focuses on cloud infrastructure security and network architecture. Prepares students for AWS Security Specialty and other cloud certifications through practical lab exercises.',
    photo: 'images/anitha.jpg',
    order: 4,
  },
  {
    _id: '5',
    name: 'Ms. Banupriya',
    designation: 'Lab Assistant',
    qualification: 'M.E. in Information Security',
    specializations: ['Cryptography', 'Blockchain Security', 'Secure Coding', 'PKI'],
    bio: 'Passionate about cryptographic systems and blockchain security. Teaches cryptography fundamentals, PKI infrastructure, and secure software development practices.',
    photo: '/banupriya.jpg',
    order: 5,
  },
   {
    _id: '6',
    name: 'Ms. Vasugi',
    designation: 'Lab Assistant',
    qualification: 'M.E. in Information Security',
    specializations: ['Cryptography', 'Blockchain Security', 'Secure Coding', 'PKI'],
    bio: 'Passionate about cryptographic systems and blockchain security. Teaches cryptography fundamentals, PKI infrastructure, and secure software development practices.',
    photo: '/banupriya.jpg',
    order: 5,
  },
   {
    _id: '5',
    name: 'Mr. Saravanan',
    designation: 'Lab Assistant',
    qualification: 'M.E. in Information Security',
    specializations: ['Cryptography', 'Blockchain Security', 'Secure Coding', 'PKI'],
    bio: 'Passionate about cryptographic systems and blockchain security. Teaches cryptography fundamentals, PKI infrastructure, and secure software development practices.',
    photo: '/banupriya.jpg',
    order: 5,
  },
];

// Per-card accent colours (blue family tones)
const CARD_COLORS = ['#2078CF', '#0E4EB2', '#011F65', '#2078CF', '#0E4EB2'];

// Photo bg gradients matching the HTML source
const PHOTO_GRADIENTS = [
  'linear-gradient(155deg, #EEF4FB, #D6E8F6, #E8EDF8)',
  'linear-gradient(155deg, #E8EDF8, #C8D8F0, #EEF4FB)',
  'linear-gradient(155deg, #DCE8F8, #B8D0F0, #E8EDF8)',
  'linear-gradient(155deg, #EEF4FB, #D0E0F5, #E8EDF8)',
  'linear-gradient(155deg, #E0EAF8, #C0D5F0, #EEF4FB)',
];

// ── HOD Card ─────────────────────────────────────────────────────────────────
function HODCard({ faculty }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="hod-card"
      style={{
        background: 'linear-gradient(135deg, var(--blue-deep), var(--blue-navy) 60%, var(--blue-deep))',
        borderRadius: 'var(--radius-lg)',
        padding: '48px',
        display: 'grid',
        gridTemplateColumns: '220px 1fr',
        gap: '48px',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: '52px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        boxShadow: '0 24px 64px rgba(2,12,71,0.35)',
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position:'absolute', right:'-60px', top:'-60px', width:'280px', height:'280px',
        background:'rgba(32,120,207,0.08)', borderRadius:'50%', pointerEvents:'none' }} />
      <div style={{ position:'absolute', left:'260px', bottom:'-50px', width:'200px', height:'200px',
        background:'rgba(1,31,101,0.12)', borderRadius:'50%', pointerEvents:'none' }} />
      <div style={{ position:'absolute', right:'120px', bottom:'20px', width:'100px', height:'100px',
        background:'rgba(32,120,207,0.05)', borderRadius:'50%', pointerEvents:'none' }} />

      {/* Photo column */}
      <div style={{ textAlign:'center', position:'relative', zIndex:1 }}>
        {/* Glowing ring */}
        <div style={{
          width:'180px', height:'180px', borderRadius:'50%',
          background:'linear-gradient(135deg, rgba(32,120,207,0.28), rgba(1,31,101,0.18))',
          border:'2px solid rgba(32,120,207,0.4)',
          display:'flex', alignItems:'center', justifyContent:'center',
          margin:'0 auto 20px',
          position:'relative',
          boxShadow:'0 0 40px rgba(32,120,207,0.22)',
        }}>
          {/* Spinning dashed border */}
          <div style={{
            position:'absolute', inset:'-8px', borderRadius:'50%',
            border:'2px dashed rgba(32,120,207,0.22)',
            animation:'hodSpin 20s linear infinite',
          }} />
          <img
            src={faculty.photo}
            alt={faculty.name}
            style={{ width:'156px', height:'156px', borderRadius:'50%',
              objectFit:'cover', objectPosition:'top center',
              border:'3px solid rgba(255,255,255,0.15)',
              boxShadow:'0 12px 32px rgba(0,0,0,0.3)' }}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(faculty.name)}&background=011F65&color=2078CF&size=156`;
            }}
          />
        </div>

        {/* Stats pills */}
        <div style={{ display:'flex', gap:'8px', justifyContent:'center', flexWrap:'wrap' }}>
          <span style={{ background:'rgba(32,120,207,0.16)', border:'1px solid rgba(32,120,207,0.32)',
            color:'rgba(255,255,255,0.7)', fontFamily:'var(--font-body)', fontSize:'0.68rem',
            padding:'3px 10px', borderRadius:'20px', letterSpacing:'0.06em' }}>
            Ph.D. Holder
          </span>
          <span style={{ background:'rgba(32,120,207,0.16)', border:'1px solid rgba(32,120,207,0.32)',
            color:'rgba(255,255,255,0.7)', fontFamily:'var(--font-body)', fontSize:'0.68rem',
            padding:'3px 10px', borderRadius:'20px', letterSpacing:'0.06em' }}>
            10+ Years
          </span>
        </div>
      </div>

      {/* Info column */}
      <div style={{ position:'relative', zIndex:1 }}>
        <div style={{
          display:'inline-flex', alignItems:'center', gap:'6px',
          background:'rgba(32,120,207,0.16)', border:'1px solid rgba(32,120,207,0.42)',
          color:'#9BC4F0', fontFamily:'var(--font-body)',
          fontSize:'0.68rem', letterSpacing:'0.12em', textTransform:'uppercase',
          padding:'5px 16px', borderRadius:'20px', marginBottom:'18px',
        }}>
          Head of Department
        </div>

        <h2 style={{ color:'white', fontSize:'clamp(1.6rem, 3vw, 2.2rem)',
          marginBottom:'6px', lineHeight:1.1 }}>
          {faculty.name}
        </h2>
        <p style={{ color:'rgba(160,200,245,0.85)', fontSize:'0.88rem',
          marginBottom:'20px', fontStyle:'italic', fontFamily:'var(--font-body)' }}>
          {faculty.qualification}
        </p>
        <p style={{ color:'rgba(255,255,255,0.78)', fontSize:'0.95rem',
          lineHeight:'1.8', maxWidth:'520px', marginBottom:'24px' }}>
          {faculty.bio}
        </p>

        {/* Expertise tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'8px' }}>
          {faculty.specializations.map((s) => (
            <span key={s} style={{
              background:'rgba(32,120,207,0.14)', border:'1px solid rgba(32,120,207,0.3)',
              color:'#9BC4F0', fontFamily:'var(--font-body)', fontSize:'0.7rem',
              padding:'5px 14px', borderRadius:'20px', letterSpacing:'0.06em',
              transition:'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(32,120,207,0.26)';
              e.target.style.borderColor = 'rgba(32,120,207,0.55)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(32,120,207,0.14)';
              e.target.style.borderColor = 'rgba(32,120,207,0.3)';
            }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes hodSpin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .hod-card {
            grid-template-columns: 1fr !important;
            padding: 28px !important;
            gap: 28px !important;
            text-align: center;
          }
          .hod-card > div:first-child {
            display: flex; flex-direction: column; align-items: center;
          }
        }
      `}</style>
    </div>
  );
}

// ── Faculty Card ──────────────────────────────────────────────────────────────
function FacultyCard({ faculty, index }) {
  const color = CARD_COLORS[index % CARD_COLORS.length];
  const photoBg = PHOTO_GRADIENTS[index % PHOTO_GRADIENTS.length];
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'white',
        border: `1px solid ${hovered ? color + '40' : 'var(--border-light)'}`,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        opacity: visible ? 1 : 0,
        transform: visible
          ? hovered ? 'translateY(-8px)' : 'translateY(0)'
          : 'translateY(32px)',
        transition: 'opacity 0.55s ease, transform 0.3s ease, box-shadow 0.3s, border-color 0.3s',
        transitionDelay: visible ? `${(index % 2) * 80}ms` : '0ms',
        boxShadow: hovered
          ? `0 24px 64px rgba(27,45,91,0.16), 0 0 0 1px ${color}20`
          : '0 2px 12px rgba(27,45,91,0.06)',
      }}
    >
      {/* Photo section */}
      <div style={{
        height: '220px',
        background: photoBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circle accent */}
        <div style={{
          position: 'absolute', bottom: '-20px', right: '-20px',
          width: '100px', height: '100px',
          background: `${color}12`, borderRadius: '50%',
          transition: 'transform 0.4s ease',
          transform: hovered ? 'scale(1.4)' : 'scale(1)',
        }} />

        <div style={{
          position: 'relative',
          padding: '4px',
          borderRadius: '50%',
          background: hovered ? `linear-gradient(135deg, ${color}60, white)` : 'transparent',
          transition: 'background 0.3s',
        }}>
          <img
            src={faculty.photo}
            alt={faculty.name}
            style={{
              width: '120px', height: '120px', borderRadius: '50%',
              objectFit: 'cover', objectPosition: 'top center',
              border: `3px solid ${hovered ? color : 'rgba(255,255,255,0.9)'}`,
              boxShadow: hovered
                ? `0 12px 32px ${color}40`
                : '0 8px 24px rgba(27,45,91,0.18)',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(faculty.name)}&background=011F65&color=ffffff&size=120`;
            }}
          />
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '24px 24px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Role badge */}
        <div style={{
          display: 'inline-block',
          fontFamily: 'var(--font-body)',
          fontSize: '0.68rem',
          fontWeight: '700',
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          padding: '4px 12px',
          borderRadius: '20px',
          marginBottom: '10px',
          background: `${color}15`,
          color: color,
          border: `1px solid ${color}35`,
          alignSelf: 'flex-start',
        }}>
          {faculty.designation}
        </div>

        <h3 style={{ fontSize: '1.18rem', marginBottom: '4px', color: 'var(--blue-dark)' }}>
          {faculty.name}
        </h3>
        <p style={{
          fontSize: '0.82rem', color: 'var(--text-mid)',
          marginBottom: '14px', fontStyle: 'italic',
        }}>
          {faculty.qualification}
        </p>
        <p style={{
          fontSize: '0.875rem', color: 'var(--text-mid)',
          flex: 1, lineHeight: '1.75', marginBottom: '18px',
        }}>
          {faculty.bio}
        </p>

        {/* Specialisation tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {faculty.specializations.map((s) => (
            <span key={s} style={{
              background: `${color}10`,
              color: color,
              fontSize: '0.71rem',
              fontWeight: '600',
              padding: '4px 11px',
              borderRadius: '20px',
              letterSpacing: '0.03em',
              border: `1px solid ${color}28`,
              transition: 'background 0.2s',
            }}>
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Coloured bottom accent bar */}
      <div style={{
        height: '3px',
        background: `linear-gradient(90deg, ${color}, ${color}50, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />
    </div>
  );
}

// ── Stats banner ──────────────────────────────────────────────────────────────
function StatsBanner({ count }) {
  const stats = [
    { label: 'Faculty Members', value: count },
    { label: 'Years of Excellence', value: '10+' },
    { label: 'Industry Certifications', value: '20+' },
    { label: 'Research Publications', value: '50+' },
  ];

  return (
    <div style={{
      background: 'linear-gradient(135deg, var(--blue-deep), var(--blue-navy))',
      borderRadius: 'var(--radius-lg)',
      padding: '36px 48px',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '24px',
      marginBottom: '56px',
    }}
    className="stats-banner reveal"
    >
      {stats.map(({ label, value }) => (
        <div key={label} style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: '700',
            color: '#9BC4F0',
            lineHeight: 1,
            marginBottom: '6px',
          }}>
            {value}
          </div>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            color: 'rgba(255,255,255,0.55)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            {label}
          </div>
        </div>
      ))}

      <style>{`
        @media (max-width: 768px) {
          .stats-banner { grid-template-columns: repeat(2, 1fr) !important; padding: 28px 20px !important; }
        }
        @media (max-width: 480px) {
          .stats-banner { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function FacultyPage() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useScrollRevealAll();

  useEffect(() => {
    document.title = 'Faculty | Cyber Security Department';
  }, []);

  useEffect(() => {
    facultyAPI
      .getAll()
      .then((res) => setFaculty(res.data?.length ? res.data : STATIC_FACULTY))
      .catch(() => setFaculty(STATIC_FACULTY))
      .finally(() => setLoading(false));
  }, []);

  const hod = faculty.find((f) => f.designation === 'Head of Department');
  const others = faculty
    .filter((f) => f.designation !== 'Head of Department')
    .sort((a, b) => (a.order || 99) - (b.order || 99));

  return (
    <>
      <PageHero title="Faculty Members" subtitle="Expert educators shaping the next generation of cyber security professionals" />

      {/* Intro section */}
      <section className="section-pad" style={{ paddingBottom: '56px' }}>
        <div className="container">

          {/* Section heading */}
          <div className="section-title reveal" style={{ marginBottom: '48px' }}>
            <h2>Meet Our Expert Faculty</h2>
            <p>
              Our faculty are experienced professionals and researchers dedicated to providing
              exceptional education in cyber security. Each brings unique expertise and industry
              insight to the classroom.
            </p>
          </div>

          {loading && <LoadingSpinner message="Loading faculty..." />}
          {error && <ErrorMessage message={error} onRetry={() => window.location.reload()} />}

          {!loading && (
            <>
              {/* Stats banner */}
              {faculty.length > 0 && <StatsBanner count={faculty.length} />}

              {/* HOD spotlight */}
              {hod && <HODCard faculty={hod} />}

              {/* Assistant professors */}
              {others.length > 0 && (
                <section>
                  {/* Section divider label */}
                  <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'36px' }}
                    className="reveal">
                    <div style={{ flex:1, height:'1px', background:'var(--border-light)' }} />
                    <span style={{
                      fontFamily:'var(--font-body)',
                      fontSize:'0.78rem',
                      color:'var(--text-mid)',
                      letterSpacing:'0.12em',
                      textTransform:'uppercase',
                      whiteSpace:'nowrap',
                      padding:'6px 16px',
                      background:'var(--off-white)',
                      border:'1px solid var(--border-light)',
                      borderRadius:'20px',
                    }}>
                      Assistant Professors
                    </span>
                    <div style={{ flex:1, height:'1px', background:'var(--border-light)' }} />
                  </div>

                  <div
                    className="asst-grid"
                    style={{
                      display:'grid',
                      gridTemplateColumns:'repeat(2, 1fr)',
                      gap:'28px',
                    }}
                  >
                    {others.map((f, i) => (
                      <FacultyCard key={f._id || i} faculty={f} index={i} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </section>

      {/* Join CTA banner */}
      <section style={{
        background: 'var(--off-white)',
        borderTop: '1px solid var(--border-light)',
        padding: '64px 0',
      }}>
        <div className="container">
          <div className="reveal" style={{
            textAlign:'center',
            maxWidth:'600px',
            margin:'0 auto',
          }}>
            <div style={{
              width:'40px', height:'4px',
              background:'linear-gradient(90deg, var(--blue-primary), var(--blue-secondary))',
              borderRadius:'2px',
              margin:'0 auto 20px',
            }} />
            <h2 style={{ marginBottom:'12px', fontSize:'clamp(1.3rem, 2.5vw, 1.8rem)' }}>
              Interested in Learning from the Best?
            </h2>
            <p style={{ color:'var(--text-mid)', marginBottom:'28px', lineHeight:'1.75' }}>
              Our faculty bring cutting-edge industry experience to every classroom.
              Reach out to learn more about programmes and admissions.
            </p>
            <a
              href="/contact"
              className="btn btn-primary"
              style={{ display:'inline-flex', alignItems:'center', gap:'8px', textDecoration:'none' }}
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .asst-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}