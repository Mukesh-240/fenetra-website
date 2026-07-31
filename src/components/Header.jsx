'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Mail, Menu, X, ShieldCheck, ChevronDown } from 'lucide-react';

/* Grouped nav. Four pages — clients, suppliers, locations and the blog — were
   reachable only from the footer or by typing the URL, so to any visitor they
   did not exist. Grouping keeps the bar at seven items while exposing all
   fourteen. `href` on a group is the landing page for the group label itself,
   so a parent is never a dead click. */
const NAV_LINKS = [
  { href: '/', label: 'Home' },
  {
    href: '/products',
    label: 'Products',
    children: [
      { href: '/products', label: 'All Grades', desc: 'Five grades with published figures' },
      { href: '/compare', label: 'Compare Grades', desc: 'Every specification side by side' },
      { href: '/reprocessing', label: 'Reprocessed PPCP', desc: 'Our in-house recycled line' },
    ],
  },
  { href: '/industries', label: 'Industries' },
  {
    href: '/quality',
    label: 'Quality',
    children: [
      { href: '/quality', label: 'Quality & Certifications', desc: 'What every consignment is checked against' },
      { href: '/logistics', label: 'Logistics & Delivery', desc: 'Storage, fleet and dispatch' },
    ],
  },
  {
    href: '/about',
    label: 'Company',
    children: [
      { href: '/about', label: 'About Us', desc: 'Who we are and where we operate' },
      { href: '/clients', label: 'Clients', desc: 'Who we supply' },
      { href: '/suppliers', label: 'Suppliers', desc: 'Where the material comes from' },
      { href: '/locations', label: 'Locations', desc: 'Two branches in Sriperumbudur' },
    ],
  },
  { href: '/blog', label: 'Insights' },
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

  const [openMenu, setOpenMenu] = useState(null);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  /* A group is current when any page inside it is, not only its own landing
     page — otherwise /clients would leave the whole Company group looking
     unvisited. */
  const isGroupActive = (item) =>
    item.children
      ? item.children.some((child) => isActive(child.href))
      : isActive(item.href);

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

  /* Route change closes both menus, otherwise they stay open over the new page.

     Adjusted during render rather than in an effect. This is a state reset in
     response to a value changing, not synchronisation with an external system,
     and React documents this pattern for exactly that case. Doing it in an
     effect schedules a second render pass after paint — the menu is briefly
     painted open on the new route, and react-hooks/set-state-in-effect flags
     the cascading render. */
  const [lastPath, setLastPath] = useState(pathname);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileMenuOpen(false);
    setOpenMenu(null);
  }

  // Escape closes an open dropdown, matching the mobile panel's behaviour.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openMenu]);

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

          {/* The group opens on hover for pointers and on focus for keyboards.
              onFocus/onBlur sit on the wrapper and use relatedTarget so tabbing
              between items inside the panel does not close it — a menu that
              shuts the moment focus moves within it is unusable by keyboard. */}
          <nav className="nav" aria-label="Primary">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="nav-group"
                  onMouseEnter={() => setOpenMenu(link.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onFocus={() => setOpenMenu(link.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null);
                  }}
                >
                  <Link
                    href={link.href}
                    className={isGroupActive(link) ? 'nav-link is-active' : 'nav-link'}
                    aria-expanded={openMenu === link.label}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown size={14} strokeWidth={2.5} aria-hidden="true" />
                  </Link>

                  <div
                    className={openMenu === link.label ? 'menu is-open' : 'menu'}
                    role="group"
                    aria-label={link.label}
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={isActive(child.href) ? 'menu-item is-active' : 'menu-item'}
                        aria-current={isActive(child.href) ? 'page' : undefined}
                      >
                        <span className="menu-item-label">{child.label}</span>
                        <span className="menu-item-desc">{child.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={isActive(link.href) ? 'nav-link is-active' : 'nav-link'}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              )
            )}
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
        {/* Flattened rather than accordioned. On a phone an extra tap to reveal
            four links costs more than the scroll they'd have saved, and a
            collapsed group hides exactly the pages this menu exists to expose. */}
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link, i) =>
            link.children ? (
              <div className="mobile-group" key={link.label} style={{ '--i': i }}>
                <span className="mobile-group-label">{link.label}</span>
                {link.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={isActive(child.href) ? 'mobile-link is-active' : 'mobile-link'}
                    aria-current={isActive(child.href) ? 'page' : undefined}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(link.href) ? 'mobile-link is-active' : 'mobile-link'}
                aria-current={isActive(link.href) ? 'page' : undefined}
                style={{ '--i': i }}
              >
                {link.label}
              </Link>
            )
          )}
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
        /* --space-lg, not --space-xl: seven items plus the logo and the CTA no
           longer fit at 2rem gaps on a 1280px container. */
        .nav {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          margin-left: auto;
        }

        /* ---- Dropdown ----
           The panel is always in the DOM and hidden with visibility, not
           display:none, so it can transition and so its links stay reachable to
           assistive tech that ignores hover. */
        .nav-group {
          position: relative;
          display: flex;
          align-items: center;
        }

        .nav-group :global(.nav-link) {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .nav-group :global(.nav-link svg) {
          transition: transform var(--dur) var(--ease);
        }

        .nav-group:hover :global(.nav-link svg),
        .nav-group:focus-within :global(.nav-link svg) {
          transform: rotate(180deg);
        }

        .menu {
          position: absolute;
          top: 100%;
          left: 50%;
          z-index: 20;
          min-width: 260px;
          padding: var(--space-sm);
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          box-shadow: 0 20px 44px rgba(10, 42, 78, 0.16);
          opacity: 0;
          visibility: hidden;
          transform: translate(-50%, 6px);
          transition:
            opacity var(--dur) var(--ease),
            transform var(--dur) var(--ease),
            visibility var(--dur);
        }

        /* A gap between the trigger and the panel would close the menu as the
           pointer crosses it. This pad keeps hover unbroken without showing. */
        .menu::before {
          content: '';
          position: absolute;
          top: -10px;
          left: 0;
          right: 0;
          height: 10px;
        }

        .menu.is-open {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 10px);
        }

        .menu :global(.menu-item) {
          display: block;
          padding: 0.625rem 0.75rem;
          border-radius: var(--radius);
          transition: background var(--dur-fast) var(--ease);
        }

        .menu :global(.menu-item:hover) {
          background: var(--offwhite);
        }

        .menu :global(.menu-item.is-active) {
          background: var(--azure-light);
        }

        .menu :global(.menu-item-label) {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--navy);
          margin-bottom: 0.125rem;
        }

        .menu :global(.menu-item-desc) {
          display: block;
          font-size: 0.75rem;
          line-height: 1.4;
          color: var(--grey-500);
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

        .mobile-group {
          opacity: 0;
          transform: translateY(8px);
          animation: linkIn var(--dur) var(--ease) forwards;
          animation-delay: calc(var(--i) * 45ms + 60ms);
        }

        .mobile-group-label {
          display: block;
          padding: var(--space-lg) 0 var(--space-sm);
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--grey-500);
        }

        .mobile-group :global(.mobile-link) {
          font-size: 1.0625rem;
          padding: 0.75rem 0;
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
