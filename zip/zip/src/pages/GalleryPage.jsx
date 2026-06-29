import { useState, useEffect, useCallback } from 'react';
import PageHero from '../components/UI/PageHero';
import { LoadingSpinner } from '../components/UI/StatusComponents';
import { galleryAPI } from '../utils/api';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

const CATEGORIES = [
  'All',
  'Freshers Day',
  'Teachers Day',
  'Drug Awareness',
  'Hacking Workshop',
  'Cyber Crime Awareness',
  'Exhibition',
  'DigiLocker Workshop',
  'PTE Training',
  'Pongal Celebration',
  'Other Events',
];

// Static fallback gallery data
const STATIC_GALLERY = [
  { _id: '1', title: 'Freshers Day 2024 - Welcome Program', category: 'Freshers Day', image: '/freshers1.jpeg', featured: true },
  { _id: '2', title: 'Freshers Day 2024 - Cultural Performance', category: 'Freshers Day', image: '/freshers2ii.jpeg' },
  { _id: '3', title: 'Freshers Day 2024 - Group Photo', category: 'Freshers Day', image: '/freshers2iii.jpeg' },
  { _id: '4', title: 'Freshers Day 2024 - Activities', category: 'Freshers Day', image: '/freshers3.jpeg' },
  { _id: '5', title: 'Freshers Day 2024 - Ceremony', category: 'Freshers Day', image: '/freshers4.jpeg' },
  { _id: '6', title: "Teachers' Day - Tribute Program", category: 'Teachers Day', image: '/teachers day intro.jpeg', featured: true },
  { _id: '7', title: "Teachers' Day - Faculty Felicitation", category: 'Teachers Day', image: '/teacher 1.jpeg' },
  { _id: '8', title: "Teachers' Day - Student Performances", category: 'Teachers Day', image: '/teachers day 2.jpeg' },
  { _id: '9', title: "Teachers' Day - Group Celebration", category: 'Teachers Day', image: '/teachersday 3.jpeg' },
  { _id: '10', title: 'Drug Awareness Drive - Seminar', category: 'Drug Awareness', image: '/drug awareness1.jpeg', featured: true },
  { _id: '11', title: 'Drug Awareness Drive - Pledge Ceremony', category: 'Drug Awareness', image: '/drug awareness2.jpeg' },
  { _id: '12', title: 'Drug Awareness Drive - Campaign', category: 'Drug Awareness', image: '/drug awareness 4.jpeg' },
  { _id: '13', title: 'Ethical Hacking Workshop - Session 1', category: 'Hacking Workshop', image: '/hacking_2.jpeg', featured: true },
  { _id: '14', title: 'Hacking Workshop - Participant Feedback', category: 'Hacking Workshop', image: '/hacking_feedback1.jpeg' },
  { _id: '15', title: 'Hacking Workshop - Expert Session', category: 'Hacking Workshop', image: '/hacking_feedback2.jpeg' },
  { _id: '16', title: 'Cyber Crime Awareness - Workshop', category: 'Cyber Crime Awareness', image: '/cyber crime1.jpeg', featured: true },
  { _id: '17', title: 'Cyber Crime Awareness - Interaction', category: 'Cyber Crime Awareness', image: '/cyber crime 2.jpeg' },
  { _id: '18', title: 'Department Exhibition', category: 'Exhibition', image: '/exhibition1.jpeg', featured: true },
  { _id: '19', title: 'DigiLocker Workshop', category: 'DigiLocker Workshop', image: '/digilocker1.jpeg', featured: true },
  { _id: '20', title: 'PTE Training Program', category: 'PTE Training', image: '/pte1.jpeg', featured: true },
  { _id: '21', title: 'Pongal Celebration', category: 'Pongal Celebration', image: '/pongal2.jpeg', featured: true },
  { _id: '22', title: 'Pongal Celebration - Cultural Event', category: 'Pongal Celebration', image: '/pongal3.jpeg' },
  { _id: '23', title: 'Department Activities 1', category: 'Other Events', image: '/extra1.jpeg' },
  { _id: '24', title: 'Department Activities 2', category: 'Other Events', image: '/extra2.jpeg' },
];

// ─── Color tokens ────────────────────────────────────────────────────────────
const C = {
  primaryBlue:   '#2078CF',
  secondaryBlue: '#0E4EB2',
  darkBlue:      '#011F65',
  navyBlue:      '#020C47',
  deepNavy:      '#000521',
};

function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  const navBtnStyle = (side) => ({
    position: 'absolute',
    [side]: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    background: 'rgba(32,120,207,0.15)',
    border: '1.5px solid rgba(32,120,207,0.45)',
    color: '#9BC4F0',
    fontSize: '1.6rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    backdropFilter: 'blur(6px)',
    zIndex: 10,
    lineHeight: 1,
  });

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: `rgba(0,5,33,0.97)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backdropFilter: 'blur(12px)',
        animation: 'fadeIn 0.22s ease',
      }}
    >
      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        style={navBtnStyle('left')}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(32,120,207,0.35)';
          e.currentTarget.style.borderColor = C.primaryBlue;
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(32,120,207,0.15)';
          e.currentTarget.style.borderColor = 'rgba(32,120,207,0.45)';
          e.currentTarget.style.color = '#9BC4F0';
        }}
      >
        ‹
      </button>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        style={navBtnStyle('right')}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(32,120,207,0.35)';
          e.currentTarget.style.borderColor = C.primaryBlue;
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(32,120,207,0.15)';
          e.currentTarget.style.borderColor = 'rgba(32,120,207,0.45)';
          e.currentTarget.style.color = '#9BC4F0';
        }}
      >
        ›
      </button>

      {/* Close */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: '20px', right: '20px',
          width: '40px', height: '40px', borderRadius: '50%',
          background: 'rgba(32,120,207,0.12)',
          border: '1.5px solid rgba(32,120,207,0.35)',
          color: '#9BC4F0', fontSize: '1rem', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s ease',
          backdropFilter: 'blur(6px)',
          zIndex: 10,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(32,120,207,0.3)';
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(32,120,207,0.12)';
          e.currentTarget.style.color = '#9BC4F0';
        }}
      >
        ✕
      </button>

      {/* Image container */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '88vw', maxHeight: '90vh', textAlign: 'center' }}
      >
        {/* Top accent line */}
        <div style={{
          height: '3px', width: '60px', margin: '0 auto 20px',
          background: `linear-gradient(90deg, ${C.secondaryBlue}, ${C.primaryBlue})`,
          borderRadius: '2px',
        }} />

        <img
          src={item.image}
          alt={item.title}
          style={{
            maxWidth: '100%', maxHeight: '75vh',
            objectFit: 'contain', borderRadius: '10px',
            boxShadow: `0 0 0 1px rgba(32,120,207,0.25), 0 24px 80px rgba(0,0,33,0.8)`,
          }}
          onError={(e) => { e.target.src = `https://picsum.photos/seed/${item._id}/800/500`; }}
        />

        <div style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <p style={{
            color: 'rgba(255,255,255,0.92)', fontWeight: '600',
            fontSize: '0.95rem', margin: 0, letterSpacing: '0.01em',
            fontFamily: 'var(--font-display)',
          }}>
            {item.title}
          </p>
          <span style={{
            background: 'rgba(32,120,207,0.15)',
            border: `1px solid rgba(32,120,207,0.4)`,
            color: '#7AB5E8',
            fontFamily: 'var(--font-body)', fontSize: '0.68rem',
            padding: '4px 14px', borderRadius: '20px',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            {item.category}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);
  useScrollRevealAll();
  useEffect(() => { document.title = 'Gallery | Cyber Security Department'; }, []);

  useEffect(() => {
    galleryAPI.getAll()
      .then((res) => {
        const data = res.data?.length > 0 ? res.data : STATIC_GALLERY;
        setItems(data);
        setFiltered(data);
      })
      .catch(() => {
        setItems(STATIC_GALLERY);
        setFiltered(STATIC_GALLERY);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (activeFilter === 'All') setFiltered(items);
    else setFiltered(items.filter((i) => i.category === activeFilter));
  }, [activeFilter, items]);

  const openLightbox = useCallback((item) => setLightbox(item), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const navLightbox = useCallback((dir) => {
    const idx = filtered.findIndex((i) => i._id === lightbox._id);
    const next = (idx + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  }, [lightbox, filtered]);

  // Group by category
  const grouped = CATEGORIES.slice(1).reduce((acc, cat) => {
    const catItems = (activeFilter === 'All' ? items : filtered).filter((i) => i.category === cat);
    if (catItems.length > 0) acc[cat] = catItems;
    return acc;
  }, {});

  return (
    <>
      <PageHero title="Gallery" subtitle="Events, workshops, and department activities" />

      <section
        style={{
          background: `linear-gradient(180deg, ${C.navyBlue} 0%, ${C.deepNavy} 100%)`,
          minHeight: '60vh',
          padding: '60px 0 88px',
          position: 'relative',
        }}
      >
        {/* Subtle top border accent */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
          background: `linear-gradient(90deg, transparent, ${C.primaryBlue}, transparent)`,
        }} />

        <div className="container">

          {/* ── Filter Bar ────────────────────────────────────────── */}
          <div
            style={{
              display: 'flex', flexWrap: 'wrap', gap: '8px',
              justifyContent: 'center', marginBottom: '52px',
              padding: '20px 24px',
              background: 'rgba(14,78,178,0.08)',
              border: '1px solid rgba(32,120,207,0.14)',
              borderRadius: '14px',
              backdropFilter: 'blur(6px)',
            }}
            className="filter-bar"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.7rem',
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    padding: '8px 18px', borderRadius: '6px', cursor: 'pointer',
                    transition: 'all 0.22s ease',
                    background: isActive
                      ? `linear-gradient(135deg, ${C.secondaryBlue}, ${C.primaryBlue})`
                      : 'transparent',
                    color: isActive ? '#fff' : 'rgba(155,196,240,0.7)',
                    border: isActive
                      ? `1.5px solid ${C.primaryBlue}`
                      : '1.5px solid rgba(32,120,207,0.2)',
                    fontWeight: isActive ? '700' : '500',
                    boxShadow: isActive ? `0 4px 16px rgba(32,120,207,0.35)` : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(32,120,207,0.12)';
                      e.currentTarget.style.borderColor = 'rgba(32,120,207,0.45)';
                      e.currentTarget.style.color = '#9BC4F0';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'rgba(32,120,207,0.2)';
                      e.currentTarget.style.color = 'rgba(155,196,240,0.7)';
                    }
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {loading && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <LoadingSpinner message="Loading gallery..." />
            </div>
          )}

          {!loading && (
            activeFilter === 'All'
              ? Object.entries(grouped).map(([cat, catItems]) => (
                <GallerySection key={cat} category={cat} items={catItems} onOpen={openLightbox} />
              ))
              : (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '16px',
                  }}
                  className="gallery-grid"
                >
                  {filtered.map((item) => (
                    <GalleryCard key={item._id} item={item} onOpen={openLightbox} />
                  ))}
                </div>
              )
          )}
        </div>
      </section>

      {lightbox && (
        <Lightbox
          item={lightbox}
          onClose={closeLightbox}
          onPrev={() => navLightbox(-1)}
          onNext={() => navLightbox(1)}
        />
      )}

      <style>{`
        @media (max-width: 1024px) { .gallery-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 768px)  { .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px)  { .gallery-grid { grid-template-columns: repeat(1, 1fr) !important; } }

        .filter-bar { overflow-x: auto; flex-wrap: nowrap; justify-content: flex-start; padding-bottom: 4px; scrollbar-width: none; }
        @media (min-width: 768px) { .filter-bar { flex-wrap: wrap; justify-content: center; } }

        .card-overlay { opacity: 0; transition: opacity 0.3s ease; }
        .gallery-card:hover .card-overlay { opacity: 1; }

        @keyframes fadeIn { from { opacity: 0; transform: scale(0.99); } to { opacity: 1; transform: scale(1); } }

        @media (prefers-reduced-motion: reduce) {
          .gallery-card, .gallery-card img { transition: none !important; }
        }
      `}</style>
    </>
  );
}

function GallerySection({ category, items, onOpen }) {
  return (
    <div style={{ marginBottom: '56px' }}>
      {/* Section Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '14px',
        marginBottom: '22px',
        paddingBottom: '16px',
        borderBottom: `1px solid rgba(32,120,207,0.18)`,
        position: 'relative',
      }}>
        {/* Left accent bar */}
        <div style={{
          width: '4px', height: '32px', borderRadius: '2px', flexShrink: 0,
          background: `linear-gradient(180deg, #2078CF, #0E4EB2)`,
          boxShadow: '0 0 12px rgba(32,120,207,0.5)',
        }} />

        <div>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: '700',
            color: 'white', margin: '0 0 3px', letterSpacing: '0.01em',
          }}>
            {category}
          </h3>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '0.68rem',
            color: 'rgba(155,196,240,0.5)', margin: 0, letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}>
            {items.length} {items.length === 1 ? 'photo' : 'photos'}
          </p>
        </div>

        <div style={{ marginLeft: 'auto' }}>
          <span style={{
            background: 'rgba(32,120,207,0.1)',
            border: '1px solid rgba(32,120,207,0.28)',
            color: '#7AB5E8',
            fontFamily: 'var(--font-body)', fontSize: '0.65rem',
            padding: '4px 12px', borderRadius: '4px',
            letterSpacing: '0.08em', textTransform: 'uppercase',
            fontWeight: '600',
          }}>
            {items.length} {items.length === 1 ? 'photo' : 'photos'}
          </span>
        </div>
      </div>

      <div
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}
        className="gallery-grid"
      >
        {items.map((item) => (
          <GalleryCard key={item._id} item={item} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

function GalleryCard({ item, onOpen }) {
  return (
    <div
      className="gallery-card"
      onClick={() => onOpen(item)}
      style={{
        position: 'relative', overflow: 'hidden', borderRadius: '10px',
        cursor: 'pointer',
        background: C.darkBlue,
        aspectRatio: '16/9',
        border: '1px solid rgba(32,120,207,0.18)',
        boxShadow: '0 2px 12px rgba(0,0,33,0.4)',
        transition: 'transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.borderColor = 'rgba(32,120,207,0.55)';
        e.currentTarget.style.boxShadow = `0 0 0 1px rgba(32,120,207,0.35), 0 12px 36px rgba(0,0,33,0.6)`;
        const img = e.currentTarget.querySelector('img');
        if (img) {
          img.style.transform = 'scale(1.06)';
          img.style.filter = 'brightness(1.05) saturate(1.15)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(32,120,207,0.18)';
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,33,0.4)';
        const img = e.currentTarget.querySelector('img');
        if (img) {
          img.style.transform = 'scale(1)';
          img.style.filter = 'brightness(0.88) saturate(1.05)';
        }
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        style={{
          width: '100%', height: '100%', objectFit: 'cover',
          transition: 'transform 0.5s ease, filter 0.3s ease',
          filter: 'brightness(0.88) saturate(1.05)',
          display: 'block',
        }}
        onError={(e) => {
          e.target.src = `https://picsum.photos/seed/${item._id}/400/225`;
        }}
        loading="lazy"
      />

      {/* Category badge */}
      <div style={{
        position: 'absolute', top: '10px', left: '10px',
        background: 'rgba(1,31,101,0.88)',
        border: '1px solid rgba(32,120,207,0.4)',
        color: '#7AB5E8',
        fontFamily: 'var(--font-body)', fontSize: '0.58rem',
        letterSpacing: '0.08em', textTransform: 'uppercase',
        padding: '3px 9px', borderRadius: '4px',
        backdropFilter: 'blur(8px)',
        zIndex: 4,
        fontWeight: '600',
      }}>
        {item.category}
      </div>

      {/* Featured badge */}
      {item.featured && (
        <div style={{
          position: 'absolute', top: '10px', right: '10px',
          background: `linear-gradient(135deg, ${C.secondaryBlue}, ${C.primaryBlue})`,
          border: 'none',
          color: 'rgba(255,255,255,0.95)',
          fontFamily: 'var(--font-body)', fontSize: '0.55rem',
          letterSpacing: '0.1em', textTransform: 'uppercase',
          padding: '3px 9px', borderRadius: '4px',
          zIndex: 4,
          fontWeight: '700',
          boxShadow: '0 2px 8px rgba(32,120,207,0.5)',
        }}>
          Featured
        </div>
      )}

      {/* Hover title overlay */}
      <div
        className="card-overlay"
        style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to top, rgba(2,12,71,0.85) 0%, rgba(2,12,71,0.3) 55%, transparent 100%)`,
          display: 'flex', alignItems: 'flex-end', padding: '12px 12px 14px',
        }}
      >
        <p style={{
          color: 'rgba(255,255,255,0.95)', fontSize: '0.76rem',
          margin: 0, lineHeight: '1.45',
          fontFamily: 'var(--font-body)', fontWeight: '500',
        }}>
          {item.title}
        </p>
      </div>
    </div>
  );
}