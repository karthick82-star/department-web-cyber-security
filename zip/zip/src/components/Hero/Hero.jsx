import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const TAGLINES = [
  'Empowering Future Cyber Security Professionals',
  "Building Tomorrow's Digital Defenders",
  'Excellence in Cyber Security Education',
  'Where Knowledge Meets Cyber Resilience',
];

function useTypewriter(lines) {
  const [text, setText] = useState('');
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = lines[lineIdx];
    let timeout;
    if (!deleting) {
      if (charIdx < current.length) {
        timeout = setTimeout(() => setCharIdx((c) => c + 1), 55);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2200);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx((c) => c - 1), 30);
      } else {
        setDeleting(false);
        setLineIdx((l) => (l + 1) % lines.length);
      }
    }
    setText(current.substring(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, lineIdx, lines]);

  return text;
}

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Floating particles — dots connected with subtle lines (academic network feel)
    const PARTICLE_COUNT = 55;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(32,120,207,${0.14 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(32,120,207,0.4)';
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.6 }}
    />
  );
}

export default function Hero() {
  const typeText = useTypewriter(TAGLINES);

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(150deg, #000521 0%, #020C47 45%, #011F65 100%)',
      }}
      aria-label="Hero Banner"
    >
      <ParticleCanvas />

      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        top: '30%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(32,120,207,0.10) 0%, transparent 65%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Bottom accent line */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, transparent, #2078CF, #0E4EB2, #2078CF, transparent)',
        zIndex: 2,
      }} />

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '40px 24px', maxWidth: '860px', margin: '0 auto' }}>



        {/* Eyebrow badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          background: 'rgba(32,120,207,0.12)',
          border: '1px solid rgba(32,120,207,0.35)',
          borderRadius: '24px',
          padding: '6px 20px',
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.72rem',
          fontWeight: '600',
          color: 'rgba(160,200,245,0.9)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '24px',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2078CF', display: 'inline-block' }} />
          Est. 2018 &nbsp;·&nbsp; Dept. of Computer Science
        </div>

        {/* Heading */}
        <h1 style={{
          fontFamily: "'EB Garamond', Georgia, serif",
          fontSize: 'clamp(2.4rem, 7vw, 5rem)',
          fontWeight: '800',
          color: 'white',
          letterSpacing: '-0.01em',
          lineHeight: '1.08',
          marginBottom: '10px',
        }}>
          Cyber Security
          <span style={{
            display: 'block',
            background: 'linear-gradient(90deg, #2078CF, #5BA3E8, #2078CF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontStyle: 'italic',
          }}>
            Department
          </span>
        </h1>

        {/* Typewriter subtitle */}
        <div style={{
          fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
          color: 'rgba(255,255,255,0.65)',
          marginBottom: '16px',
          minHeight: '1.8em',
          fontFamily: "'EB Garamond', Georgia, serif",
          fontStyle: 'italic',
          letterSpacing: '0.02em',
        }}>
          {typeText}
          <span style={{
            display: 'inline-block',
            width: '2px', height: '1em',
            background: '#2078CF',
            verticalAlign: 'text-bottom',
            marginLeft: '2px',
            animation: 'blink 1s step-end infinite',
          }} />
        </div>

        <p style={{
          fontSize: 'clamp(0.88rem, 1.8vw, 1rem)',
          color: 'rgba(255,255,255,0.5)',
          maxWidth: '600px',
          margin: '0 auto 40px',
          lineHeight: '1.85',
          fontFamily: "'Inter', sans-serif",
        }}>
          Providing quality education and practical training in ethical hacking, network security,
          digital forensics, and cyber defense technologies to shape tomorrow's defenders.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/about" className="btn btn-primary">
            Explore Department
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Contact Us
          </Link>
        </div>

        {/* Scroll indicator */}
        <div style={{
          marginTop: '60px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          animation: 'bounce 2s ease-in-out infinite',
        }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Scroll
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>
    </section>
  );
}
