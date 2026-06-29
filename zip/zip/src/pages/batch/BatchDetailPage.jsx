import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { BATCHES, getBatchByYear } from './batchData';

const PAGE_SIZE_OPTIONS = [12, 20, 32];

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
  bgSidebar:     '#FFFFFF',
  border:        '#C8D8EE',
  borderLight:   '#DDE8F5',
  textPrimary:   '#011F65',
  textSecondary: '#2078CF',
  textMuted:     '#5A7A9A',
  textLight:     '#8AA4C0',
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function getInitials(name) {
  return name.split(/[\s.]+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

// ── Student Profile Modal ─────────────────────────────────────────────────────
function StudentModal({ student, batch, onClose }) {
  const initials = getInitials(student.name);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 3000,
        background: 'rgba(1,31,101,0.55)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '480px',
          background: THEME.bgCard,
          border: `1px solid ${batch.colorAccent}40`,
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: `0 40px 80px rgba(1,31,101,0.25), 0 0 0 1px ${batch.colorAccent}20`,
          animation: 'slideUp 0.25s ease',
        }}
      >
        {/* Hero image area */}
        <div style={{
          height: '200px',
          background: `linear-gradient(135deg, ${batch.gradientFrom}, ${batch.gradientTo})`,
          position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden',
        }}>
          {/* Grid overlay */}
          <div style={{
            position: 'absolute', inset: 0,

            backgroundSize: '24px 24px',
          }} />
          {/* Photo */}
          <div style={{
            width: '130px', height: '130px', borderRadius: '50%',
            border: '4px solid rgba(255,255,255,0.3)',
            overflow: 'hidden', position: 'relative', zIndex: 1,
            background: `${batch.colorAccent}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 0 8px rgba(255,255,255,0.1)`,
          }}>
            {student.photo && !imgErr ? (
              <img src={student.photo} alt={student.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                onError={() => setImgErr(true)} />
            ) : (
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: '800', color: 'white' }}>
                {initials}
              </span>
            )}
          </div>
          {/* Close */}
          <button onClick={onClose} style={{
            position: 'absolute', top: '16px', right: '16px',
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.8)', fontSize: '1rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s', zIndex: 2,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,50,50,0.7)'; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.3)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
          >✕</button>
        </div>

        {/* Info */}
        <div style={{ padding: '28px 32px 32px', background: THEME.bgCard }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: THEME.darkBlue, marginBottom: '4px', letterSpacing: '0.02em' }}>
            {student.name}
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: batch.colorAccent, marginBottom: '24px', letterSpacing: '0.06em' }}>
            {student.regNo}
          </p>

          {/* Detail rows */}
          {[
            { label: 'Program', value: 'B.Sc Computer Science With Cyber Security' },
            { label: 'Academic Year', value: batch.academicYear },
            { label: 'Batch', value: batch.batchName },
            { label: 'Institution', value: 'Erode Arts and Science College' },
          ].map(({ label, value }) => (
            <div key={label} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
              padding: '10px 0', borderBottom: `1px solid ${THEME.borderLight}`,
              gap: '12px',
            }}>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: THEME.textLight, flexShrink: 0 }}>
                {label}
              </span>
              <span style={{ fontSize: '0.88rem', color: THEME.darkBlue, textAlign: 'right', lineHeight: '1.4', fontWeight: '500' }}>
                {value}
              </span>
            </div>
          ))}

          <div style={{ marginTop: '24px', display: 'flex', gap: '10px' }}>
            <button onClick={onClose} style={{
              flex: 1, padding: '11px',
              background: `linear-gradient(135deg, ${batch.gradientFrom}, ${batch.gradientTo})`,
              border: 'none', borderRadius: '10px',
              color: 'white', fontFamily: 'var(--font-display)', fontSize: '0.78rem',
              fontWeight: '700', letterSpacing: '0.07em', textTransform: 'uppercase',
              cursor: 'pointer', transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes slideUp { from { transform: translateY(24px); opacity:0 } to { transform: translateY(0); opacity:1 } }
      `}</style>
    </div>
  );
}

// ── Student Card ─────────────────────────────────────────────────────────────
function StudentCard({ student, batch, index, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const [imgHovered, setImgHovered] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  const initials = getInitials(student.name);
  const c = batch.colorAccent;

  return (
    <div
      onClick={() => onOpen(student)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setImgHovered(false); }}
      style={{
        background: THEME.bgCard,
        border: `1px solid ${hovered ? c + '60' : THEME.border}`,
        borderRadius: '16px',
        width:'200px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.28s cubic-bezier(0.4,0,0.2,1)',
        transform: hovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: hovered
          ? `0 20px 40px rgba(1,31,101,0.14), 0 0 0 1px ${c}30`
          : '0 2px 8px rgba(1,31,101,0.07)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Serial number */}


      {/* Image area */}
      <div
        onMouseEnter={() => setImgHovered(true)}
        onMouseLeave={() => setImgHovered(false)}
        style={{
          position: 'relative',
          height: '180px',


          flexShrink: 0,
        }}
      >
        {/* Subtle grid texture */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          transition: 'opacity 0.28s',
          opacity: imgHovered ? 0 : 1,
        }} />

        {/* Photo */}
        {student.photo && !imgErr ? (
          <img
            src={student.photo}
            alt={student.name}
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover',

              transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1), filter 0.35s ease',
              transform: imgHovered ? 'scale(1.08)' : 'scale(1)',
              filter: imgHovered ? 'brightness(0.55) saturate(1.1)' : 'brightness(0.9) saturate(1.05)',
              zIndex: 2,
            }}
            onError={() => setImgErr(true)}
            loading="lazy"
          />
        ) : (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>

          </div>
        )}

        {/* Hover overlay — "View Profile" */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 3,

          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: '8px',
          opacity: imgHovered ? 1 : 0,
          transition: 'opacity 0.28s ease',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.95)', border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: '20px', padding: '8px 18px', transform: imgHovered ? 'scale(1)' : 'scale(0.85)', transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)' }}>
            View Profile
          </span>
        </div>

        {/* Bottom gradient fade into card */}
        <div style={{

        }} />
      </div>

      {/* Card body */}
      <div style={{
        padding: '16px 18px 20px',
        display: 'flex', flexDirection: 'column', gap: '6px', flex: 1,
        background: THEME.bgCard,
      }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: '0.88rem', fontWeight: '700',
          color: hovered ? THEME.primaryBlue : THEME.darkBlue,
          textAlign: 'center',
          letterSpacing: '0.02em', lineHeight: '1.3',
          transition: 'color 0.28s',
        }}>
          {student.name}
        </div>

        <div style={{
          fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: THEME.textMuted,
          textAlign: 'center',
          letterSpacing: '0.06em',
          transition: 'color 0.28s',
        }}>
          {student.regNo}
        </div>



          {/* Arrow indicator on hover */}

        </div>
      </div>

  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({ activeBatch, onSelect, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(1,31,101,0.5)', zIndex: 99, backdropFilter: 'blur(4px)' }} />
      )}
      <aside style={{
        width: '240px', flexShrink: 0,
        background: THEME.bgSidebar,
        borderRight: `1px solid ${THEME.border}`,
        position: 'fixed', top: '72px', bottom: 0, left: 0, zIndex: 100,
        overflowY: 'auto', display: 'flex', flexDirection: 'column',
        transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '2px 0 12px rgba(1,31,101,0.08)',
      }}
        className={`batch-sidebar-v2${mobileOpen ? ' mobile-open' : ''}`}
      >
        {/* Sidebar header */}
        <div style={{ padding: '28px 20px 20px', borderBottom: `1px solid ${THEME.border}`, background: THEME.bgSection }}>
          <div style={{
            width: '56px', height: '5px', borderRadius: '3px',
            background: `linear-gradient(90deg, ${THEME.primaryBlue}, ${THEME.secondaryBlue})`,
            margin: '0 0 14px',
          }} />
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', color: THEME.textLight, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '4px' }}>
            Alumni Portal
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: '700', color: THEME.darkBlue, letterSpacing: '0.02em' }}>
            Batch
          </div>
        </div>

        {/* Batch list */}
        <div style={{ padding: '16px 0', flex: 1 }}>
          <div style={{ padding: '0 20px 8px', fontFamily: 'var(--font-body)', fontSize: '0.58rem', fontWeight: '700', letterSpacing: '0.14em', textTransform: 'uppercase', color: THEME.textLight }}>
            Batches
          </div>
          {BATCHES.map(batch => {
            const isActive = activeBatch.year === batch.year;
            return (
              <button key={batch.id} onClick={() => { onSelect(batch.year); onClose(); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  width: '100%', padding: '12px 20px',
                  background: isActive ? `linear-gradient(90deg, ${batch.colorAccent}15, transparent)` : 'transparent',
                  border: 'none',
                  borderLeft: `3px solid ${isActive ? batch.colorAccent : 'transparent'}`,
                  color: isActive ? THEME.darkBlue : THEME.textMuted,
                  fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                  fontWeight: isActive ? '700' : '500',
                  cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = THEME.bgSection; e.currentTarget.style.color = THEME.darkBlue; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = THEME.textMuted; } }}
              >
                {/* Colored dot */}
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isActive ? batch.colorAccent : THEME.border, border: `1.5px solid ${isActive ? batch.colorAccent : THEME.textLight}`, flexShrink: 0, boxShadow: isActive ? `0 0 8px ${batch.colorAccent}60` : 'none', transition: 'all 0.2s' }} />
                <span style={{ flex: 1 }}>Batch {batch.year}</span>
                {!batch.comingSoon ? (
                  <span style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.62rem',
                    color: isActive ? batch.colorAccent : THEME.textLight,
                    background: isActive ? `${batch.colorAccent}15` : THEME.bgSection,
                    border: `1px solid ${isActive ? batch.colorAccent + '30' : THEME.border}`,
                    padding: '1px 8px', borderRadius: '10px', fontWeight: '600',
                    transition: 'all 0.2s',
                  }}>
                    {batch.students.length}
                  </span>
                ) : (
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.58rem', color: THEME.textLight, letterSpacing: '0.06em' }}>soon</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer link */}
        <div style={{ padding: '16px', borderTop: `1px solid ${THEME.border}` }}>
          <Link to="/batch" style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 14px', borderRadius: '10px',
            background: `${THEME.primaryBlue}10`, border: `1px solid ${THEME.primaryBlue}30`,
            color: THEME.primaryBlue, fontFamily: 'var(--font-body)', fontSize: '0.72rem',
            letterSpacing: '0.06em', textDecoration: 'none', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = `${THEME.primaryBlue}20`; e.currentTarget.style.borderColor = `${THEME.primaryBlue}60`; }}
            onMouseLeave={e => { e.currentTarget.style.background = `${THEME.primaryBlue}10`; e.currentTarget.style.borderColor = `${THEME.primaryBlue}30`; }}
          >
            <span style={{ fontSize: '0.95rem', lineHeight: 1 }}>‹</span>
            All Batches
          </Link>
        </div>
      </aside>

      <style>{`
        .batch-sidebar-v2 { transform: translateX(0); }
        @media (max-width: 960px) {
          .batch-sidebar-v2 { transform: translateX(-100%); }
          .batch-sidebar-v2.mobile-open { transform: translateX(0) !important; }
        }
      `}</style>
    </>
  );
}

// ── Pagination ─────────────────────────────────────────────────────────────────
function Pagination({ page, totalPages, onPage, color }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== '...') pages.push('...');
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '48px', flexWrap: 'wrap' }}>
      <button onClick={() => onPage(Math.max(1, page - 1))} disabled={page === 1}
        style={{ width: '40px', height: '40px', borderRadius: '10px', border: `1px solid ${THEME.border}`, background: THEME.bgCard, color: page === 1 ? THEME.textLight : THEME.textMuted, cursor: page === 1 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', fontSize: '1.1rem', boxShadow: '0 1px 4px rgba(1,31,101,0.06)' }}
        onMouseEnter={e => { if (page !== 1) { e.currentTarget.style.background = THEME.bgSection; e.currentTarget.style.color = THEME.darkBlue; e.currentTarget.style.borderColor = THEME.primaryBlue; } }}
        onMouseLeave={e => { if (page !== 1) { e.currentTarget.style.background = THEME.bgCard; e.currentTarget.style.color = THEME.textMuted; e.currentTarget.style.borderColor = THEME.border; } }}
      >‹</button>

      {pages.map((p, i) => (
        <button key={i} onClick={() => typeof p === 'number' && onPage(p)} disabled={p === '...'}
          style={{
            minWidth: '40px', height: '40px', padding: '0 4px',
            borderRadius: '10px',
            border: `1px solid ${page === p ? color + '70' : THEME.border}`,
            background: page === p ? `linear-gradient(135deg, ${color}, ${color}cc)` : THEME.bgCard,
            color: page === p ? 'white' : p === '...' ? THEME.textLight : THEME.textMuted,
            fontWeight: page === p ? '700' : '500',
            fontFamily: page === p ? 'var(--font-display)' : 'var(--font-body)',
            fontSize: '0.88rem', cursor: p === '...' ? 'default' : 'pointer', transition: 'all 0.2s',
            boxShadow: page === p ? `0 4px 12px ${color}40` : '0 1px 4px rgba(1,31,101,0.06)',
          }}
          onMouseEnter={e => { if (p !== page && p !== '...') { e.currentTarget.style.background = THEME.bgSection; e.currentTarget.style.color = THEME.darkBlue; e.currentTarget.style.borderColor = THEME.primaryBlue; } }}
          onMouseLeave={e => { if (p !== page && p !== '...') { e.currentTarget.style.background = THEME.bgCard; e.currentTarget.style.color = THEME.textMuted; e.currentTarget.style.borderColor = THEME.border; } }}
        >
          {p}
        </button>
      ))}

      <button onClick={() => onPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
        style={{ width: '40px', height: '40px', borderRadius: '10px', border: `1px solid ${THEME.border}`, background: THEME.bgCard, color: page === totalPages ? THEME.textLight : THEME.textMuted, cursor: page === totalPages ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', fontSize: '1.1rem', boxShadow: '0 1px 4px rgba(1,31,101,0.06)' }}
        onMouseEnter={e => { if (page !== totalPages) { e.currentTarget.style.background = THEME.bgSection; e.currentTarget.style.color = THEME.darkBlue; e.currentTarget.style.borderColor = THEME.primaryBlue; } }}
        onMouseLeave={e => { if (page !== totalPages) { e.currentTarget.style.background = THEME.bgCard; e.currentTarget.style.color = THEME.textMuted; e.currentTarget.style.borderColor = THEME.border; } }}
      >›</button>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function BatchDetailPage() {
  const { year } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const batch = useMemo(() => getBatchByYear(year) || BATCHES[0], [year]);

  useEffect(() => { setPage(1); setSearch(''); }, [year]);
  useEffect(() => { document.title = `${batch.label} | Batch Directory`; }, [batch]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [year, page]);

  const handleBatchSelect = useCallback((y) => navigate(`/batch/${y}`), [navigate]);

  const filtered = useMemo(() => {
    if (!search.trim()) return batch.students;
    const q = search.toLowerCase();
    return batch.students.filter(s =>
      s.name.toLowerCase().includes(q) || s.regNo.toLowerCase().includes(q)
    );
  }, [batch.students, search]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = useMemo(() =>
    filtered.slice((page - 1) * pageSize, page * pageSize),
    [filtered, page, pageSize]
  );

  useEffect(() => { setPage(1); }, [search, pageSize]);

  const c = batch.colorAccent;

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 72px)', background: THEME.bgPage }}>
      <Sidebar
        activeBatch={batch}
        onSelect={handleBatchSelect}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main */}
      <div style={{ marginLeft: '240px', flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }} className="batch-main-v2">

        {/* ── Batch Hero Header ───────────────────────────────────────────── */}
        <div style={{
          background: `linear-gradient(135deg, ${THEME.deepNavy} 0%, ${THEME.navyBlue} 50%, ${THEME.darkBlue} 100%)`,
          borderBottom: `3px solid ${c}`,
          padding: '36px 40px 32px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Subtle grid */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `linear-gradient(rgba(32,120,207,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(32,120,207,0.06) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }} />
          {/* Glow blob */}
          <div style={{
            position: 'absolute', right: '-60px', top: '-60px',
            width: '300px', height: '300px', borderRadius: '50%',
            background: `radial-gradient(circle, ${c}20 0%, transparent 70%)`,
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', fontFamily: 'var(--font-body)', fontSize: '0.68rem', letterSpacing: '0.08em' }}>
              <Link to="/batch" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'white'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >All Batches</Link>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
              <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: '600' }}>{batch.label}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap' }}>
              {/* Year badge */}
              <div style={{

                background: `linear-gradient(135deg, ${batch.gradientFrom}, ${batch.gradientTo})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 12px 32px ${c}50, 0 0 0 1px ${c}30`,
              }}>

              </div>

              <div style={{ flex: 1, minWidth: '200px' }}>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px', fontWeight: '700' }}>
                  B.Sc Computer Science With Cyber Security
                </div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: '800', color: 'white', margin: '0 0 8px', letterSpacing: '-0.01em' }}>
                  {batch.label}
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', margin: '0 0 16px', lineHeight: '1.65', maxWidth: '560px' }}>
                  {batch.description}
                </p>

                {/* Stats pills */}
                {!batch.comingSoon && (
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {[
                      { label: `${batch.students.length} Students` },
                      { label: batch.academicYear },
                    ].map(({ label }) => (
                      <div key={label} style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '20px', padding: '5px 14px',
                        fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.8)',
                        letterSpacing: '0.04em',
                      }}>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Coming Soon ─────────────────────────────────────────────────── */}
        {batch.comingSoon ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 40px', background: THEME.bgPage }}>
            <div style={{ textAlign: 'center', maxWidth: '440px' }}>
              <div style={{ width: '56px', height: '6px', borderRadius: '3px', background: c, margin: '0 auto 24px' }} />
              <h2 style={{ color: THEME.darkBlue, marginBottom: '12px', fontFamily: 'var(--font-display)' }}>Enrollment Pending</h2>
              <p style={{ color: THEME.textMuted, fontSize: '0.92rem', lineHeight: '1.7', marginBottom: '28px' }}>{batch.description}</p>
              <Link to="/batch" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 24px', background: `linear-gradient(135deg, ${batch.gradientFrom}, ${batch.gradientTo})`, color: 'white', borderRadius: '10px', textDecoration: 'none', fontFamily: 'var(--font-display)', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                ← View Active Batches
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, padding: '32px 40px 60px', background: THEME.bgPage }}>
            {/* ── Toolbar ─────────────────────────────────────────────────── */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              marginBottom: '28px', flexWrap: 'wrap',
            }}>
              {/* Search */}
              <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={`Search in ${batch.label}…`}
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    background: THEME.bgCard,
                    border: `1.5px solid ${search ? c + '70' : THEME.border}`,
                    borderRadius: '12px', color: THEME.darkBlue,
                    fontFamily: 'var(--font-body)', fontSize: '0.88rem', outline: 'none',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    boxShadow: '0 1px 4px rgba(1,31,101,0.06)',
                  }}
                  onFocus={e => { e.target.style.borderColor = c + '80'; e.target.style.boxShadow = `0 0 0 3px ${c}15`; }}
                  onBlur={e => { if (!search) { e.target.style.borderColor = THEME.border; e.target.style.boxShadow = '0 1px 4px rgba(1,31,101,0.06)'; } }}
                />
                {search && (
                  <button onClick={() => setSearch('')} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: THEME.textLight, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px', borderRadius: '50%', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = THEME.textMuted}
                    onMouseLeave={e => e.currentTarget.style.color = THEME.textLight}
                  >✕</button>
                )}
              </div>

              {/* Count display */}
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: THEME.textMuted, whiteSpace: 'nowrap', padding: '11px 16px', background: THEME.bgCard, border: `1px solid ${THEME.border}`, borderRadius: '10px', boxShadow: '0 1px 4px rgba(1,31,101,0.06)' }}>
                {search ? (
                  <><span style={{ color: c, fontWeight: '700' }}>{filtered.length}</span> / {batch.students.length} found</>
                ) : (
                  <><span style={{ color: c, fontWeight: '700' }}>{batch.students.length}</span> students</>
                )}
              </div>

              {/* Page size */}
              <div style={{ position: 'relative' }}>
                <select
                  value={pageSize}
                  onChange={e => setPageSize(Number(e.target.value))}
                  style={{
                    padding: '11px 36px 11px 14px',
                    background: THEME.bgCard,
                    border: `1px solid ${THEME.border}`,
                    borderRadius: '10px', color: THEME.textMuted,
                    fontFamily: 'var(--font-body)', fontSize: '0.72rem',
                    outline: 'none', cursor: 'pointer',
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%235A7A9A'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 8px center',
                    backgroundSize: '18px',
                    boxShadow: '0 1px 4px rgba(1,31,101,0.06)',
                  }}
                >
                  {PAGE_SIZE_OPTIONS.map(s => (
                    <option key={s} value={s} style={{ background: THEME.bgCard, color: THEME.darkBlue }}>Show {s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ── Student Grid ───────────────────────────────────────────── */}
            {paged.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px' }} className="student-grid-v2">
                {paged.map((student, i) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    batch={batch}
                    index={(page - 1) * pageSize + i}
                    onOpen={setSelectedStudent}
                  />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <div style={{ width: '40px', height: '4px', background: c, borderRadius: '2px', margin: '0 auto 20px' }} />
                <h3 style={{ color: THEME.darkBlue, marginBottom: '8px', fontFamily: 'var(--font-display)' }}>No students found</h3>
                <p style={{ color: THEME.textMuted, fontSize: '0.88rem', marginBottom: '20px' }}>No match for "<span style={{ color: c }}>{search}</span>"</p>
                <button onClick={() => setSearch('')} style={{ padding: '9px 22px', background: `linear-gradient(135deg, ${batch.gradientFrom}, ${batch.gradientTo})`, color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Clear Search
                </button>
              </div>
            )}

            <Pagination page={page} totalPages={totalPages} onPage={setPage} color={c} />
          </div>
        )}

        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <footer style={{
          background: THEME.deepNavy,
          borderTop: `3px solid ${THEME.primaryBlue}`,
          padding: '20px 40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '12px',
          fontFamily: 'var(--font-body)', fontSize: '0.72rem',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.45)' }}>
            © {new Date().getFullYear()} <span style={{ color: THEME.primaryBlue }}>Cyber Security Department</span>. All Rights Reserved.
          </span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {[['/', 'Home'], ['/about', 'About'], ['/faculty', 'Faculty'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([path, label]) => (
              <Link key={path} to={path} style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = THEME.primaryBlue}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
              >{label}</Link>
            ))}
          </div>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>Erode Arts &amp; Science College · Tamil Nadu</span>
        </footer>
      </div>

      {/* Mobile FAB */}
      <button onClick={() => setSidebarOpen(true)}
        style={{ display: 'none', position: 'fixed', bottom: '24px', left: '20px', zIndex: 200, width: '52px', height: '52px', borderRadius: '50%', background: `linear-gradient(135deg, ${batch.gradientFrom}, ${batch.gradientTo})`, color: 'white', border: 'none', cursor: 'pointer', fontSize: '1.3rem', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 24px ${c}50` }}
        className="batch-fab-v2"
        aria-label="Open sidebar"
      >☰</button>

      {/* Student Modal */}
      {selectedStudent && (
        <StudentModal
          student={selectedStudent}
          batch={batch}
          onClose={() => setSelectedStudent(null)}
        />
      )}

      <style>{`
        .batch-main-v2 { margin-left: 240px !important; }
        @media (max-width: 960px) {
          .batch-main-v2 { margin-left: 0 !important; }
          .batch-fab-v2 { display: flex !important; }
        }
        @media (max-width: 1280px) { .student-grid-v2 { grid-template-columns: repeat(4, 1fr) !important; } }
        @media (max-width: 1100px) { .student-grid-v2 { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 760px)  { .student-grid-v2 { grid-template-columns: repeat(2, 1fr) !important; gap: 14px !important; } }
        @media (max-width: 480px)  { .student-grid-v2 { grid-template-columns: 1fr !important; } }
        .batch-main-v2 input::placeholder { color: #8AA4C0; }
      `}</style>
    </div>
  );
}