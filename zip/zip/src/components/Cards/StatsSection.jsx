import { useRef, useState, useEffect } from 'react';
import { useCountUp } from '../../hooks/useCountUp';

const stats = [
  { target: 4, suffix: '', label: 'Faculty Members' },
  { target: 240, suffix: '+', label: 'Total Students' },
  { target: 3, suffix: '', label: 'Security Labs' },
  { target: 100, suffix: '%', label: 'Placement Support' },
];

function StatCard({ target, suffix, label }) {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const count = useCountUp(target, 2000, started);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stat-card reveal" ref={ref}>
      <div className="stat-num">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section style={{ background: 'var(--off-white)', padding: '72px 0', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div className="eyebrow">At a Glance</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--blue-dark)' }}>
            Department in Numbers
          </h2>
        </div>
        <div className="stats-grid">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
