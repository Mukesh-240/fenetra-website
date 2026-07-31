import Link from 'next/link';
import { ShieldCheck, Award, TrendingUp, ArrowRight } from 'lucide-react';

/* Real values, lifted from src/data/products.js → slug 'pp-b120ma'.
   The plate is a datasheet, so every figure on it has to be a real one. */
const DATASHEET = {
  grade: 'PP-B120MA',
  source: 'Reliance',
  rows: [
    ['MFI', '20–30 g/10min'],
    ['Density', '0.90–0.91 g/cm³'],
    ['HDT', '90–105 °C'],
    ['Tensile', '26–32 MPa'],
    ['Type', 'Virgin'],
  ],
};

/* Three, not six. Six equally-loud pills mean none of them get read, and
   together they out-shout the one amber CTA. */
const CREDENTIALS = [
  { Icon: ShieldCheck, label: 'Reliance Authorized' },
  { Icon: Award, label: 'ISO 9001:2015' },
  { Icon: TrendingUp, label: '15+ Years · 500+ Clients' },
];

export default function Hero() {
  return (
    <>
      <section className="hero">
        <video
          className="hero-video-bg"
          autoPlay
          loop
          muted
          playsInline
          poster="/videos/hero-poster.jpg"
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />

        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-overline" data-reveal="fade" style={{ '--i': 0 }}>
              Reliance Authorized Distributor
            </div>

            <h1 data-reveal style={{ '--i': 1 }}>
              Consistent polymer.
              <span>Uninterrupted production.</span>
            </h1>

            <p className="hero-tagline" data-reveal style={{ '--i': 2 }}>
              Virgin and reprocessed PP, PPCP, ABS and PC — sourced direct from
              Reliance and Indian Oil, verified for MFI and moisture before
              dispatch, and delivered across India.
            </p>

            <div className="hero-actions" data-reveal style={{ '--i': 3 }}>
              <Link href="/contact" className="btn btn--amber btn--large">
                Request a Quotation
              </Link>
              <a
                href="/Fenetra-Industries-Brochure.pdf"
                download
                className="btn btn--ghost btn--large"
              >
                Download Brochure
              </a>
            </div>

            <ul className="credentials" data-reveal style={{ '--i': 4 }}>
              {CREDENTIALS.map(({ Icon, label }) => (
                <li key={label}>
                  <Icon size={15} strokeWidth={2.25} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-spec" data-reveal="right" style={{ '--i': 3 }}>
            <div className="plate">
              <div className="plate-head">
                <span>Technical Data Sheet</span>
                <span className="plate-source">{DATASHEET.source}</span>
              </div>

              <div className="plate-grade">
                <span className="plate-grade-label">Grade</span>
                <span className="plate-grade-value">{DATASHEET.grade}</span>
              </div>

              <dl className="plate-rows">
                {DATASHEET.rows.map(([label, value]) => (
                  <div className="plate-row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <Link href="/products/pp-b120ma" className="plate-link">
                Full specification
                <ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          min-height: min(88vh, 780px);
          padding: var(--space-3xl) 0;
          color: var(--white);
          background: var(--navy-deep) url('/videos/hero-poster.jpg') center / cover
            no-repeat;
        }

        .hero-video-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
        }

        /* Two stops rather than a flat wash: the copy side sits darker so the
           text holds contrast, and the video stays legible on the right. */
        .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            100deg,
            rgba(6, 17, 34, 0.94) 0%,
            rgba(6, 17, 34, 0.82) 45%,
            rgba(6, 17, 34, 0.66) 100%
          );
        }

        .hero-container {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: var(--space-3xl);
          align-items: center;
        }

        /* ---- Copy ---- */
        .hero-overline {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-lg);
        }

        .hero-overline::before {
          content: '';
          width: 28px;
          height: 1px;
          background: var(--azure);
        }

        /* 52px at the top end, weight 700. The previous 80px/800 was shouting
           at a reader who has not yet been told anything. */
        .hero h1 {
          font-size: clamp(2.25rem, 4.2vw, 3.25rem);
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -0.028em;
          color: var(--white);
          margin-bottom: var(--space-lg);
        }

        .hero h1 span {
          display: block;
          color: var(--azure);
        }

        .hero-tagline {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
          max-width: 54ch;
          margin-bottom: var(--space-xl);
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          align-items: center;
          margin-bottom: var(--space-xl);
        }

        /* 1px lift. scale() on hover is a consumer-app tell and it resamples
           the text every frame. */
        .hero-actions :global(.btn) {
          transition:
            background var(--dur-fast) var(--ease),
            border-color var(--dur-fast) var(--ease),
            transform var(--dur-fast) var(--ease);
        }

        .hero-actions :global(.btn:hover) {
          transform: translateY(-1px);
        }

        .hero-actions :global(.btn:active) {
          transform: translateY(0);
        }

        /* ---- Credentials ----
           Hairline outlines on the dark surface, not solid white pills. They
           are proof, so they read quietly and let the CTA stay the only
           bright object in the frame. */
        .credentials {
          display: flex;
          flex-wrap: wrap;
          gap: 0.625rem;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .credentials li {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.875rem;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: var(--radius);
          background: rgba(255, 255, 255, 0.04);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.03em;
          color: rgba(255, 255, 255, 0.82);
          white-space: nowrap;
        }

        .credentials :global(svg) {
          color: var(--azure);
          flex-shrink: 0;
        }

        /* ---- Datasheet plate ----
           Reads as a document, not a glass widget: opaque surface, a printed
           header strip, mono figures, hairline rules between rows. */
        .plate {
          background: rgba(4, 12, 24, 0.72);
          border: 1px solid rgba(11, 111, 191, 0.32);
          border-radius: var(--radius);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.32);
          overflow: hidden;
        }

        .plate-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--space-md);
          padding: 0.75rem 1.25rem;
          background: rgba(11, 111, 191, 0.16);
          border-bottom: 1px solid rgba(11, 111, 191, 0.32);
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
        }

        .plate-source {
          color: var(--azure);
        }

        .plate-grade {
          padding: 1.25rem 1.25rem 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .plate-grade-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 0.25rem;
        }

        .plate-grade-value {
          display: block;
          font-family: var(--font-mono);
          font-size: 1.375rem;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: var(--white);
        }

        .plate-rows {
          margin: 0;
          padding: 0.5rem 1.25rem;
        }

        .plate-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: var(--space-md);
          padding: 0.5625rem 0;
          font-family: var(--font-mono);
          font-size: 0.8125rem;
        }

        .plate-row + .plate-row {
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        .plate-row dt {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.6875rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .plate-row dd {
          margin: 0;
          color: rgba(255, 255, 255, 0.92);
          text-align: right;
          /* Figures line up column-wise the way they do on a printed sheet. */
          font-variant-numeric: tabular-nums;
        }

        /* :global() because .plate-link is a next/link — styled-jsx does not
           stamp its scoping class onto components, only plain DOM elements,
           so a bare .plate-link rule would compile to a selector that matches
           nothing. Hung off .plate, so it stays scoped to this component. */
        .plate :global(.plate-link) {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-sm);
          padding: 0.875rem 1.25rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--azure);
          transition: background var(--dur-fast) var(--ease);
        }

        .plate :global(.plate-link:hover) {
          background: rgba(11, 111, 191, 0.14);
          color: var(--white);
        }

        .plate :global(.plate-link svg) {
          transition: transform var(--dur-fast) var(--ease);
        }

        .plate :global(.plate-link:hover svg) {
          transform: translateX(3px);
        }

        /* ---- Responsive ---- */
        @media (max-width: 900px) {
          .hero {
            min-height: 0;
          }

          .hero-container {
            grid-template-columns: 1fr;
            gap: var(--space-2xl);
          }

          .hero-overlay {
            background: rgba(6, 17, 34, 0.88);
          }

          .plate {
            max-width: 460px;
          }
        }

        @media (max-width: 560px) {
          .hero-actions {
            flex-direction: column;
            align-items: stretch;
            width: 100%;
          }

          .credentials li {
            white-space: normal;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          /* The moving video is the real motion problem. Hiding it falls back
             to the poster already painted on .hero. */
          .hero-video-bg {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
