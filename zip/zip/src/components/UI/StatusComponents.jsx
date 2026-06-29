export function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', gap: '16px' }}>
      <div className="spinner" />
      <p style={{ color: 'var(--text-mid)', fontFamily: 'var(--font-body)', fontSize: '0.8rem', letterSpacing: '0.06em' }}>
        {message}
      </p>
    </div>
  );
}

export function ErrorMessage({ message = 'Something went wrong. Please try again.', onRetry }) {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{
        display: 'inline-block',
        fontFamily: 'var(--font-body)',
        fontSize: '0.68rem',
        fontWeight: '700',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--error)',
        background: 'rgba(185,28,28,0.08)',
        border: '1px solid rgba(185,28,28,0.25)',
        borderRadius: '20px',
        padding: '6px 18px',
        marginBottom: '20px',
      }}>
        Error
      </div>
      <p style={{ color: 'var(--text-mid)', marginBottom: '20px' }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-primary" style={{ margin: '0 auto' }}>
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'No data found', description = 'There is nothing to display here yet.' }) {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{
        width: '48px',
        height: '4px',
        background: 'linear-gradient(90deg, var(--blue-primary), var(--blue-secondary))',
        borderRadius: '2px',
        margin: '0 auto 24px',
      }} />
      <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'var(--blue-dark)' }}>{title}</h3>
      <p style={{ color: 'var(--text-mid)', fontSize: '0.9rem', margin: 0 }}>{description}</p>
    </div>
  );
}
