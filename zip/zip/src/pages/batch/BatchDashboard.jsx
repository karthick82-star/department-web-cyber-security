import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BATCHES } from './batchData';

const TOTAL_STUDENTS = BATCHES.reduce((s, b) => s + b.students.length, 0);

// ── Color palette ──────────────────────────────────────────────────────────────
const THEME = {
  primaryBlue:   '#2078CF',
  secondaryBlue: '#0E4EB2',
  darkBlue:      '#011F65',
  navyBlue:      '#020C47',
  deepNavy:      '#000521',
  bgPage:        '#F0F4FA',
  bgCard:        '#FFFFFF',
  bgSection:     '#E8EEF8',
  border:        '#C8D8EE',
  textPrimary:   '#011F65',
  textSecondary: '#2078CF',
  textMuted:     '#5A7A9A',
  textLight:     '#8AA4C0',
};

// ── Stat Widget ───────────────────────────────────────────────────────────────
function StatWidget({ value, label, color }) {
  return (
    <div style={{
      background: THEME.bgCard,
      border: `1px solid ${THEME.border}`,
      borderRadius: '14px',
      padding: '24px 20px',
      borderTop: `3px solid ${color}`,
      transition: 'all 0.25s',
      boxShadow: '0 2px 8px rgba(1,31,101,0.06)',
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 8px 28px rgba(1,31,101,0.12)`; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(1,31,101,0.06)'; e.currentTarget.style.transform = 'none'; }}
    >
      <div style={{ width: '32px', height: '4px', borderRadius: '2px', background: color, marginBottom: '16px' }} />
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', color: THEME.darkBlue, letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: '4px' }}>{label}</div>
    </div>
  );
}

// ── Batch Card ────────────────────────────────────────────────────────────────
function BatchCard({ batch }) {
  const [hovered, setHovered] = useState(false);
  const c = batch.colorAccent;

  return (
    <Link to={`/batch/${batch.year}`} style={{ textDecoration: 'none' }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? THEME.bgCard : THEME.bgCard,
          border: `1px solid ${hovered ? c + '70' : THEME.border}`,
          borderRadius: '16px',
          padding: '0',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
          transform: hovered ? 'translateY(-6px)' : 'none',
          boxShadow: hovered
            ? `0 20px 48px rgba(1,31,101,0.15), 0 0 0 1px ${c}30`
            : '0 2px 10px rgba(1,31,101,0.07)',
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        {/* Top color bar */}
        <div style={{ height: '4px', background: `linear-gradient(90deg, ${c}, ${c}80)` }} />

        {/* Year watermark */}
        <div style={{
          position: 'absolute', right: '-12px', bottom: '-20px',
          fontFamily: 'var(--font-display)', fontSize: '8rem', fontWeight: '800',
          color: `${c}07`, lineHeight: 1, letterSpacing: '-0.04em', userSelect: 'none', pointerEvents: 'none',
        }}>{batch.year}</div>

        <div style={{ padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            {/* Year badge */}
            <div style={{
              background: `linear-gradient(135deg, ${batch.gradientFrom}, ${batch.gradientTo})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 6px 20px ${c}35`,
              flexShrink: 0,
            }}>
            </div>

            {/* Arrow */}
            <div style={{
              background: hovered ? `${c}15` : THEME.bgSection,
              border: `1px solid ${hovered ? c + '50' : THEME.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s',
            }}>
            </div>
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: '800', color: THEME.darkBlue, margin: '0 0 4px', letterSpacing: '-0.01em' }}>
            {batch.label}
          </h3>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: THEME.textMuted, marginBottom: '16px' }}>
            {batch.academicYear}
          </p>
          <p style={{ fontSize: '0.84rem', color: THEME.textMuted, lineHeight: '1.65', margin: '0 0 20px', position: 'relative', zIndex: 1 }}>
            {batch.description.slice(0, 100)}{batch.description.length > 100 ? '…' : ''}
          </p>

          {batch.comingSoon ? (
            <span style={{ background: `${c}12`, color: c, border: `1px solid ${c}35`, borderRadius: '20px', padding: '4px 14px', fontFamily: 'var(--font-body)', fontSize: '0.62rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Coming Soon
            </span>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: '800', color: c }}>{batch.students.length}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.1em', marginLeft: '6px' }}>Students</span>
              </div>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: hovered ? c : THEME.textMuted, fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px', transition: 'color 0.3s' }}>
                View Directory
                <span style={{ fontSize: '0.9rem', lineHeight: 1 }}>›</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

// ── Search Results ────────────────────────────────────────────────────────────
function SearchResults({ search }) {
  const results = useMemo(() => {
    const q = search.toLowerCase();
    return BATCHES.flatMap(b =>
      b.students
        .filter(s => s.name.toLowerCase().includes(q) || s.regNo.toLowerCase().includes(q))
        .map(s => ({ ...s, batchYear: b.year, batchColor: b.colorAccent, batchLabel: b.label, batchGradientFrom: b.gradientFrom, batchGradientTo: b.gradientTo }))
    );
  }, [search]);

  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: THEME.darkBlue, margin: 0 }}>
          {results.length === 0 ? 'No results' : <><span style={{ color: THEME.primaryBlue }}>{results.length}</span> student{results.length !== 1 ? 's' : ''} found</>}
        </h3>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: THEME.textMuted }}>for "{search}"</span>
      </div>
      {results.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }} className="search-grid-dash">
          {results.map(s => {
            const initials = s.name.split(/[\s.]+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
            return (
              <Link key={s.id} to={`/batch/${s.batchYear}`} style={{ textDecoration: 'none' }}>
                <div style={{ background: THEME.bgCard, border: `1px solid ${THEME.border}`, borderRadius: '14px', padding: '20px 14px', textAlign: 'center', transition: 'all 0.2s', boxShadow: '0 1px 6px rgba(1,31,101,0.06)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = s.batchColor + '60'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 24px rgba(1,31,101,0.12)`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = THEME.border; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 1px 6px rgba(1,31,101,0.06)'; }}
                >
                  <div style={{ width: '68px', height: '68px', borderRadius: '50%', overflow: 'hidden', border: `2px solid ${s.batchColor}40`, margin: '0 auto 10px', background: `linear-gradient(135deg,${s.batchGradientFrom},${s.batchGradientTo})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {s.photo ? (
                      <img src={s.photo} alt={s.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                        onError={e => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = `<span style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;color:white">${initials}</span>`; }}
                        loading="lazy"
                      />
                    ) : (
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: '700', color: 'white' }}>{initials}</span>
                    )}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: '700', color: THEME.darkBlue, marginBottom: '3px', lineHeight: '1.3' }}>{s.name}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', color: THEME.textMuted, marginBottom: '8px' }}>{s.regNo}</div>
                  <span style={{ background: `${s.batchColor}15`, color: s.batchColor, border: `1px solid ${s.batchColor}35`, borderRadius: '20px', padding: '2px 10px', fontSize: '0.6rem', fontWeight: '700', fontFamily: 'var(--font-body)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {s.batchLabel}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
      <style>{`
        @media (max-width: 1100px) { .search-grid-dash { grid-template-columns: repeat(4,1fr) !important; } }
        @media (max-width: 768px)  { .search-grid-dash { grid-template-columns: repeat(3,1fr) !important; } }
        @media (max-width: 500px)  { .search-grid-dash { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function BatchDashboard() {
  const [search, setSearch] = useState('');

  return (
    <div style={{ minHeight: '100vh', background: THEME.bgPage }}>
      {/* Hero */}
      <section style={{
        background: `linear-gradient(135deg, ${THEME.deepNavy} 0%, ${THEME.navyBlue} 40%, ${THEME.darkBlue} 100%)`,
        padding: '80px 40px 64px',
        position: 'relative', overflow: 'hidden', textAlign: 'center',
        borderBottom: `3px solid ${THEME.primaryBlue}`,
      }}>
        {/* Grid pattern */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(rgba(32,120,207,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(32,120,207,0.05) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        {/* Glow blob */}
        <div style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse, rgba(32,120,207,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(32,120,207,0.2)', border: '1px solid rgba(32,120,207,0.4)', borderRadius: '20px', padding: '5px 18px', fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: '#90C4F0', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>
            Student Directory
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem,5vw,3.5rem)', fontWeight: '800', color: 'white', letterSpacing: '0.02em', textTransform: 'uppercase', margin: '0 0 12px', lineHeight: 1.1 }}>
            Our Batch
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', marginBottom: '32px', lineHeight: 1.7 }}>
            Explore student profiles across all academic years of B.Sc Cyber Security
          </p>

          {/* Search bar */}
          <div style={{ maxWidth: '500px', margin: '0 auto', position: 'relative' }}>
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search students by name or register number…"
              style={{
                width: '100%', padding: '15px 20px', borderRadius: '12px',
                border: `1.5px solid ${search ? 'rgba(32,120,207,0.7)' : 'rgba(255,255,255,0.2)'}`,
                background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
                color: 'white', fontSize: '0.92rem', fontFamily: 'var(--font-body)', outline: 'none',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                boxShadow: search ? '0 0 0 3px rgba(32,120,207,0.25)' : 'none',
              }}
              onFocus={e => { e.target.style.borderColor = 'rgba(32,120,207,0.7)'; e.target.style.boxShadow = '0 0 0 3px rgba(32,120,207,0.2)'; e.target.style.background = 'rgba(255,255,255,0.15)'; }}
              onBlur={e => { if (!search) { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'rgba(255,255,255,0.1)'; } }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: '1rem', lineHeight: 1, transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
              >✕</button>
            )}
          </div>
        </div>
      </section>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '48px 40px 80px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '56px' }} className="dash-stats">
          <StatWidget value={BATCHES.filter(b => !b.comingSoon).length} label="Active Batches" color={THEME.primaryBlue} />
          <StatWidget value={TOTAL_STUDENTS} label="Total Students" color={THEME.secondaryBlue} />
          <StatWidget value="2022–26" label="Year Span" color={THEME.darkBlue} />
          <StatWidget value="100%" label="Placement Support" color={THEME.navyBlue} />
        </div>

        {/* Search mode or grid mode */}
        {search.trim() ? (
          <SearchResults search={search} />
        ) : (
          <>
            <div style={{ marginBottom: '28px', display: 'flex', alignItems: 'baseline', gap: '16px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: THEME.darkBlue, margin: 0 }}>All Batches</h2>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: THEME.textMuted, letterSpacing: '0.08em' }}>
                Select a batch to explore the full student directory
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="batch-cards-dash">
              {BATCHES.map(batch => <BatchCard key={batch.id} batch={batch} />)}
            </div>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 1100px) { .batch-cards-dash { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px)  { .batch-cards-dash { grid-template-columns: 1fr !important; } .dash-stats { grid-template-columns: repeat(2,1fr) !important; } }
        input::placeholder { color: rgba(255,255,255,0.4) !important; }
      `}</style>
    </div>
  );
}