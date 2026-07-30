'use client';

import Link from 'next/link';
import { Award, MapPin, Clock } from 'lucide-react';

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
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-overline animate-fade-up delay-1">RELIANCE AUTHORIZED DISTRIBUTOR</div>
            <h1 className="animate-fade-up delay-2">
              Premium Raw Material Supplier
              <span>Plastic & Polymer Granules</span>
            </h1>
            <p className="hero-tagline animate-fade-up delay-3">
              Quality Polymers. Sustainable Solutions. Trusted Partnerships.
            </p>
            <div className="hero-actions animate-fade-up delay-3">
              <Link href="/contact" className="btn btn--amber btn--large">Request a Quotation</Link>
              <a href="/Fenetra-Industries-Brochure.pdf" download className="btn btn--ghost btn--large">Download Brochure</a>
            </div>
            <div className="trust-badges animate-fade-up delay-4">
              <div className="badge">
                <Award size={20} />
                <span>ISO 9001:2015</span>
              </div>
              <div className="badge">
                <MapPin size={20} />
                <span>PAN India Delivery</span>
              </div>
              <div className="badge">
                <Clock size={20} />
                <span>Dispatch in 48 Hrs</span>
              </div>
            </div>
          </div>
          <div className="hero-spec">
            <div className="spec-plate animate-fade-up delay-5">
              <div className="spec-row">
                <span className="spec-label">GRADE</span>
                <span className="spec-value">PP-B120MA</span>
              </div>
              <div className="spec-divider"></div>
              <div className="spec-row">
                <span className="spec-label">MFI</span>
                <span className="spec-value">20-30 g/10min</span>
              </div>
              <div className="spec-divider"></div>
              <div className="spec-row">
                <span className="spec-label">DENSITY</span>
                <span className="spec-value">0.90-0.91 g/cm³</span>
              </div>
              <div className="spec-divider"></div>
              <div className="spec-row">
                <span className="spec-label">TYPE</span>
                <span className="spec-value">Virgin</span>
              </div>
              <div className="spec-divider"></div>
              <div className="spec-row">
                <span className="spec-label">APPLICATION</span>
                <span className="spec-value">Injection Moulding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* Hero Section */
        .hero {
          background: var(--navy);
          color: white;
          padding: 5rem 0 4rem;
          position: relative;
          overflow: hidden;
          min-height: 600px;
          display: flex;
          align-items: center;
        }
        .hero-video-bg {
          position: absolute;
          top: 50%;
          left: 50%;
          min-width: 100%;
          min-height: 100%;
          width: auto;
          height: auto;
          transform: translateX(-50%) translateY(-50%);
          z-index: 0;
          object-fit: cover;
        }
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(11, 36, 64, 0.65);
          z-index: 1;
        }
        .hero .hero-container {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: var(--space-3xl);
          align-items: center;
        }
        .hero::before {
          content: '';
          position: absolute;
          top: 20%;
          right: 10%;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(40px);
          animation: float 8s ease-in-out infinite;
          will-change: transform;
          pointer-events: none;
        }
        .hero::after {
          content: '';
          position: absolute;
          top: 60%;
          left: 5%;
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%);
          border-radius: 50%;
          filter: blur(40px);
          animation: float 10s ease-in-out infinite;
          animation-delay: 1s;
          will-change: transform;
          pointer-events: none;
          z-index: 0;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .hero-overline {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--amber);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .hero-overline::before {
          content: '';
          width: 32px;
          height: 2px;
          background: var(--amber);
        }
        .hero h1 {
          font-size: clamp(2.5rem, 5.5vw, 4.5rem);
          margin-bottom: 1.5rem;
          color: white;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }
        .hero h1 span {
          color: var(--cobalt);
          display: block;
          margin-top: 0.5rem;
        }
        .hero-tagline {
          font-size: 1.125rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 2.5rem;
          max-width: 58ch;
          line-height: 1.7;
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }
        .hero .btn--amber,
        .hero .btn--ghost {
          border-radius: var(--radius-xl);
          transition: all 0.3s ease;
        }
        .hero .btn--amber:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 24px rgba(245, 158, 11, 0.3);
        }
        .hero .btn--ghost:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 24px rgba(30, 111, 217, 0.2);
        }
        .hero .btn--amber:focus-visible,
        .hero .btn--ghost:focus-visible {
          outline: 2px solid transparent;
          box-shadow: inset 0 0 0 2px var(--amber);
        }

        /* Trust Badges */
        .trust-badges {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          margin-top: var(--space-2xl);
        }
        .badge {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.875rem;
          color: var(--grey-600);
          background: rgba(255,255,255,0.95);
          padding: 0.75rem 1.25rem;
          border-radius: var(--radius-xl);
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }
        .badge svg {
          color: var(--amber);
          flex-shrink: 0;
        }

        /* Spec Plate */
        .spec-plate {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: var(--radius-2xl);
          padding: 2rem;
          backdrop-filter: blur(18px);
          box-shadow: var(--shadow-xl);
        }
        .spec-row {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem 0;
          font-family: var(--font-mono);
          font-size: 0.875rem;
        }
        .spec-label { color: rgba(255,255,255,0.6); }
        .spec-value { color: white; font-weight: 500; text-align: right; }
        .spec-divider { height: 1px; background: rgba(255,255,255,0.15); }

        /* Responsive */
        @media (max-width: 768px) {
          .hero .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .hero-content { text-align: center; }
          .hero-overline { justify-content: center; }
          .hero-actions { justify-content: center; }
          .trust-badges { justify-content: center; }
          .spec-plate { max-width: 500px; margin: 0 auto; }
          .hero h1 { font-size: 3rem; }
        }

        @media (max-width: 480px) {
          .trust-badges {
            flex-direction: column;
            gap: var(--space-md);
          }
          .badge {
            width: 100%;
            justify-content: flex-start;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero::before,
          .hero::after {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
