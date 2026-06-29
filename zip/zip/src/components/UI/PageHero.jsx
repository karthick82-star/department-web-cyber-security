import { Link } from 'react-router-dom';

export default function PageHero({ title, breadcrumb = 'Home', breadcrumbPath = '/', subtitle }) {
  return (
    <section className="page-hero" aria-label="Page Header">
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'inline-block',
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.7rem',
          fontWeight: '600',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'rgba(160,200,245,0.8)',
          marginBottom: '14px',
        }}>
          Erode Arts &amp; Science College
        </div>
        <h1>{title}</h1>
        {subtitle && (
          <p style={{
            color: 'rgba(255,255,255,0.55)',
            fontSize: '1.05rem',
            marginTop: '12px',
            fontFamily: "'EB Garamond', Georgia, serif",
            fontStyle: 'italic',
            lineHeight: '1.7',
          }}>
            {subtitle}
          </p>
        )}
        {/* Decorative line */}
        <div style={{
          width: '48px',
          height: '2px',
          background: 'linear-gradient(90deg, var(--blue-primary), var(--blue-secondary))',
          margin: '18px auto 16px',
          borderRadius: '2px',
        }} />
        <p className="breadcrumb">
          <Link to={breadcrumbPath}>{breadcrumb}</Link>
          {' › '}{title}
        </p>
      </div>
    </section>
  );
}
