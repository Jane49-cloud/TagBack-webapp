export function LoadingState({ label }: { label: string }) {
  const isDashboard = label.toLowerCase().includes('dashboard');
  const isAccount = label.toLowerCase().includes('account');

  return (
    <section className={`loading-skeleton ${isDashboard ? 'loading-dashboard' : ''}`} role="status" aria-label={label} aria-busy="true">
      <span className="sr-only">{label}</span>
      <div className="skeleton-heading">
        <span className="skeleton-block skeleton-title" />
        <span className="skeleton-block skeleton-subtitle" />
      </div>
      {isDashboard ? (
        <div className="skeleton-dashboard-grid" aria-hidden="true">
          <div className="skeleton-column">
            <div className="skeleton-block skeleton-section-title" />
            <div className="skeleton-card"><span className="skeleton-block skeleton-line" /><span className="skeleton-block skeleton-line short" /></div>
            <div className="skeleton-block skeleton-section-title" />
            <div className="skeleton-card skeleton-form"><span className="skeleton-block skeleton-line" /><span className="skeleton-block skeleton-field" /><span className="skeleton-block skeleton-field" /><span className="skeleton-block skeleton-button" /></div>
            <div className="skeleton-block skeleton-section-title" />
            <div className="skeleton-card"><span className="skeleton-block skeleton-line" /><span className="skeleton-block skeleton-line short" /></div>
          </div>
          <aside className="skeleton-column"><div className="skeleton-card skeleton-billing"><span className="skeleton-block skeleton-section-title" /><span className="skeleton-block skeleton-line" /><span className="skeleton-block skeleton-button" /></div></aside>
        </div>
      ) : (
        <div className={`skeleton-card ${isAccount ? 'skeleton-account' : 'skeleton-generic'}`} aria-hidden="true">
          <span className="skeleton-block skeleton-section-title" />
          <span className="skeleton-block skeleton-line" />
          <span className="skeleton-block skeleton-field" />
          {isAccount && <><span className="skeleton-block skeleton-section-title" /><span className="skeleton-block skeleton-line short" /></>}
          <span className="skeleton-block skeleton-button" />
        </div>
      )}
    </section>
  );
}

export function AccountUnavailable() {
  return <section className="center-page" role="alert">
    <h1>We couldn’t check your account</h1>
    <p className="muted">Check your connection and try again.</p>
    <button className="btn" type="button" onClick={() => window.location.reload()}>Try again</button>
  </section>;
}
