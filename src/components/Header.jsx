'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Mail, Menu, X, ShieldCheck } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/industries', label: 'Industries' },
  { href: '/quality', label: 'Quality' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const PHONE_DISPLAY = '+91 95663 26131';
const PHONE_HREF = 'tel:+919566326131';
const EMAIL = 'info@fenetra.in';

/* The single most valuable fact this company owns, kept permanently in view.
   Verified in REDESIGN-CONTEXT §2 — not a claim we invented. */
const CREDENTIAL = 'Reliance Authorized Distributor';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  // Condense the bar once the user leaves the top. Only the header's own
  // height and background change, so page content beneath never reflows.
  useEffect(() => {
    /* Hysteresis, not a single threshold. Collapsing the utility rail removes
       36px of document height, which moves the scroll position — with one
       threshold that shift can re-cross it and the header oscillates, which
       reads as the bar vibrating while you scroll. Separate enter (140) and
       exit (40) points sit 100px apart, far more than the rail can ever move
       the page, so the feedback loop cannot close. */
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((was) => (was ? y > 40 : y > 140));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Route change closes the panel, otherwise it stays open over the new page.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    // Stop the page scrolling behind the open panel.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      {/* Utility rail. Carries the credential and the two contact routes so
          the main bar can hold nothing but identity, navigation and one CTA.
          Collapses to zero height on scroll rather than unmounting, so the
          transition is a pure height change with no reflow of the page. */}
      <div className="utility">
        <div className="utility-inner">
          <span className="credential">
            <ShieldCheck size={13} strokeWidth={2.25} aria-hidden="true" />
            {CREDENTIAL}
          </span>
          <span className="utility-sep" aria-hidden="true" />
          <span className="credential credential--muted">ISO 9001:2015 Certified</span>

          <div className="utility-contact">
            <a href={PHONE_HREF}>
              <Phone size={13} strokeWidth={2.25} aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`}>
              <Mail size={13} strokeWidth={2.25} aria-hidden="true" />
              {EMAIL}
            </a>
          </div>
        </div>
      </div>

      <div className="bar">
        <div className="header-inner">
          <Link href="/" className="logo" aria-label="Fenetra Industries — home">
            {/* logo-mark.png is logo-transparent.png cropped to its real ink
                bounds. The original is a 500x500 canvas holding 424x146 of
                artwork — 75% transparent padding — so any CSS height rendered
                the wordmark at a third of the size asked for. Declaring the
                true 424x146 also stops next/image reserving the wrong box. */}
            <Image
              src="/images/logo-mark.png"
              width={424}
              height={146}
              alt="Fenetra Industries"
              priority
              style={{ width: 'auto', height: '100%' }}
            />
          </Link>

          <nav className="nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(link.href) ? 'nav-link is-active' : 'nav-link'}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="actions">
            {/* The only amber element in the header. Nothing competes with it. */}
            <Link href="/contact" className="quote">Get a Quote</Link>

            <button
              className="hamburger"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-panel ${mobileMenuOpen ? 'is-open' : ''}`}
        hidden={!mobileMenuOpen}
      >
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? 'mobile-link is-active' : 'mobile-link'}
              aria-current={isActive(link.href) ? 'page' : undefined}
              style={{ '--i': i }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-footer">
          <a href={PHONE_HREF} className="mobile-contact">
            <Phone size={18} strokeWidth={2} aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a href={`mailto:${EMAIL}`} className="mobile-contact">
            <Mail size={18} strokeWidth={2} aria-hidden="true" />
            <span>{EMAIL}</span>
          </a>
          <Link href="/contact" className="quote quote--block">Get a Quote</Link>
        </div>
      </div>

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        /* ---- Utility rail ---- */
        .utility {
          background: var(--navy-deep);
          height: 36px;
          overflow: hidden;
          transition: height var(--dur) var(--ease);
        }

        .header.is-scrolled .utility {
          height: 0;
        }

        .utility-inner {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0 var(--space-lg);
          height: 36px;
          display: flex;
          align-items: center;
          gap: var(--space-md);
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
        }

        .credential {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--white);
          font-weight: 500;
          white-space: nowrap;
        }

        .credential :global(svg) {
          color: var(--azure);
        }

        .credential--muted {
          color: rgba(255, 255, 255, 0.6);
          font-weight: 400;
        }

        .utility-sep {
          width: 1px;
          height: 12px;
          background: rgba(255, 255, 255, 0.18);
        }

        .utility-contact {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: var(--space-lg);
        }

        .utility-contact a {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: rgba(255, 255, 255, 0.72);
          white-space: nowrap;
          transition: color var(--dur-fast) var(--ease);
        }

        .utility-contact a:hover {
          color: var(--white);
        }

        .utility-contact :global(svg) {
          color: var(--azure);
        }

        /* ---- Main bar ---- */
        /* Every page below the homepage opens on a white or off-white section,
           so a white bar closed by a --coolgrey hairline has no edge at all —
           the header simply dissolves into the page. The boundary is a
           navy-tinted rule instead: same white bar, but it always terminates
           against light content. */
        .bar {
          background: var(--white);
          border-bottom: 1px solid rgba(10, 42, 78, 0.12);
          transition:
            box-shadow var(--dur) var(--ease),
            background var(--dur) var(--ease),
            border-color var(--dur) var(--ease);
        }

        /* 0.92 let body copy read straight through the bar. At 0.97 the blur
           still separates the layers without the page showing through it. */
        .header.is-scrolled .bar {
          background: rgba(255, 255, 255, 0.97);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom-color: rgba(10, 42, 78, 0.14);
          box-shadow: 0 8px 24px rgba(10, 42, 78, 0.13);
        }

        .header-inner {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0 var(--space-lg);
          height: 72px;
          display: flex;
          align-items: center;
          gap: var(--space-xl);
          transition: height var(--dur) var(--ease);
        }

        .header.is-scrolled .header-inner {
          height: 62px;
        }

        /* ---- next/link and styled-jsx ----
           styled-jsx only stamps its scoping class onto plain DOM elements.
           A next/link renders an anchor without it, so a bare .logo rule
           compiles to .logo.jsx-hash and matches nothing — which is why the
           logo had no height at all and rendered at 500px. Reaching it needs
           :global() hung off a hashed ancestor: still scoped to this
           component, but the selector itself is unhashed. Every Link-targeting
           rule below follows the same shape. */
        .header-inner :global(.logo) {
          display: flex;
          align-items: center;
          /* The lockup is 2.9:1, stacking "Fenetra" over "INDUSTRIES". 42px in
             a 72px bar is ~58% of bar height and ~122px wide — the ratio
             enterprise headers settle on. Below ~34 the second line stops
             reading; above ~48 it starts behaving like a banner. */
          height: 42px;
          flex-shrink: 0;
          transition: height var(--dur) var(--ease);
        }

        .header.is-scrolled .header-inner :global(.logo) {
          height: 36px;
        }

        /* ---- Desktop nav ---- */
        .nav {
          display: flex;
          align-items: center;
          gap: var(--space-xl);
          margin-left: auto;
        }

        .nav :global(.nav-link) {
          position: relative;
          color: var(--graphite);
          font-size: 0.9375rem;
          font-weight: 500;
          letter-spacing: -0.005em;
          padding: 0.5rem 0;
          transition: color var(--dur-fast) var(--ease);
        }

        /* Underline grows from the centre rather than fading in: the movement
           reads as deliberate, and it never shifts the text baseline. */
        .nav :global(.nav-link)::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 2px;
          background: var(--azure);
          transform: scaleX(0);
          transform-origin: center;
          transition: transform var(--dur) var(--ease);
        }

        .nav :global(.nav-link:hover) {
          color: var(--navy);
        }

        .nav :global(.nav-link:hover)::after,
        .nav :global(.nav-link.is-active)::after {
          transform: scaleX(1);
        }

        .nav :global(.nav-link.is-active) {
          color: var(--navy);
          font-weight: 600;
        }

        /* ---- Actions ---- */
        .actions {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          flex-shrink: 0;
        }

        .header :global(.quote) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--amber);
          color: var(--white);
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: -0.005em;
          padding: 0.6875rem 1.375rem;
          border-radius: var(--radius);
          white-space: nowrap;
          transition:
            background var(--dur-fast) var(--ease),
            transform var(--dur-fast) var(--ease);
        }

        /* 1px. Enough to feel responsive, not enough to look like a toy. */
        .header :global(.quote:hover) {
          background: var(--amber-dark);
          color: var(--white);
          transform: translateY(-1px);
        }

        .header :global(.quote:active) {
          transform: translateY(0);
        }

        .hamburger {
          display: none;
          background: none;
          border: none;
          padding: 0.5rem;
          margin-right: -0.5rem;
          color: var(--navy);
          align-items: center;
          justify-content: center;
        }

        /* ---- Mobile panel ---- */
        .mobile-panel {
          display: none;
          position: fixed;
          inset: 72px 0 0;
          background: var(--white);
          padding: var(--space-lg);
          flex-direction: column;
          justify-content: space-between;
          overflow-y: auto;
        }

        .mobile-panel :global(.mobile-link) {
          display: block;
          padding: var(--space-md) 0;
          border-bottom: 1px solid var(--coolgrey);
          color: var(--navy);
          font-size: 1.25rem;
          font-weight: 600;
          opacity: 0;
          transform: translateY(8px);
          animation: linkIn var(--dur) var(--ease) forwards;
          animation-delay: calc(var(--i) * 45ms + 60ms);
        }

        .mobile-panel :global(.mobile-link.is-active) {
          color: var(--azure);
        }

        @keyframes linkIn {
          to { opacity: 1; transform: none; }
        }

        .mobile-footer {
          padding-top: var(--space-xl);
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .mobile-contact {
          display: inline-flex;
          align-items: center;
          gap: 0.625rem;
          color: var(--graphite);
          font-family: var(--font-mono);
          font-size: 0.875rem;
        }

        .mobile-contact :global(svg) {
          color: var(--azure);
        }

        .header :global(.quote--block) {
          width: 100%;
          padding: 1rem;
          font-size: 1rem;
        }

        /* The rail is the first thing to go: on a narrow screen the contact
           routes live in the menu panel instead. */
        @media (max-width: 900px) {
          .utility {
            display: none;
          }
        }

        @media (max-width: 1000px) {
          .nav {
            display: none;
          }

          .hamburger {
            display: inline-flex;
          }

          .actions {
            margin-left: auto;
          }

          .mobile-panel.is-open {
            display: flex;
          }
        }

        @media (max-width: 560px) {
          .header-inner {
            height: 64px;
            padding: 0 var(--space-md);
          }

          .header.is-scrolled .header-inner {
            height: 60px;
          }

          .header-inner :global(.logo) {
            height: 34px;
          }

          .mobile-panel {
            inset: 64px 0 0;
          }

          /* The quote button collapses into the panel on the smallest screens
             so the bar keeps only the logo and the menu control. */
          .actions :global(.quote) {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-link {
            opacity: 1;
            transform: none;
            animation: none;
          }

          .nav-link::after,
          .utility,
          .header-inner,
          .logo {
            transition: none;
          }
        }
      `}</style>
    </header>
  );
}
