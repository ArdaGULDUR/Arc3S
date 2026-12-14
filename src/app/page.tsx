export default function Home() {
  return (
    <main className="landing min-h-svh bg-carbon">
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topline">
        <span className="topline-brand">ARC&apos;3S ARCHERY</span>
        <span className="topline-status">
          <span className="status-dot" />
          <span>YAYINA HAZIRLANIYOR</span>
        </span>
      </header>

      <section className="hero" aria-labelledby="brand-name">
        <div className="target" aria-hidden="true">
          <span className="target-ring target-ring-outer" />
          <span className="target-ring target-ring-middle" />
          <span className="target-ring target-ring-inner" />
          <span className="target-center" />
          <span className="target-arrow" />
        </div>

        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            <span>OKÇULUĞUN YENİ ROTASI</span>
            <span className="eyebrow-line" />
          </p>

          <h1 className="wordmark" id="brand-name" aria-label="ARC'3S">
            ARC&apos;3S
          </h1>
          <p className="brand-descriptor">ARCHERY</p>

          <div className="divider" aria-hidden="true">
            <span />
            <span className="divider-center" />
            <span />
          </div>

          <p className="tagline">Stability · Strength · Stamina</p>
          <p className="coming-soon">
            <span className="coming-soon-en">Coming Soon</span>
            <span className="coming-soon-divider" aria-hidden="true">
              —
            </span>
            <span className="coming-soon-tr">Çok Yakında</span>
          </p>
        </div>
      </section>

      <footer className="footer">
        <a
          className="instagram-link"
          href="https://www.instagram.com/arc3s.archery/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram'da @arc3s.archery hesabını takip edin"
        >
          <svg
            aria-hidden="true"
            className="instagram-icon"
            viewBox="0 0 24 24"
            fill="none"
          >
            <rect
              x="3.25"
              y="3.25"
              width="17.5"
              height="17.5"
              rx="5.25"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle
              cx="12"
              cy="12"
              r="4.1"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="17.6" cy="6.7" r="1" fill="currentColor" />
          </svg>
          <span>@arc3s.archery</span>
          <span className="instagram-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <span className="footer-note">HEDEFİNİ BELİRLE.</span>
      </footer>
    </main>
  );
}
