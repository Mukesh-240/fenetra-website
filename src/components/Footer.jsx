/* styled-jsx is a client-only runtime, and layout.js is a Server Component,
   so this directive is required — not optional cleanup. */
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ShieldCheck, Award } from 'lucide-react';

const PHONE_DISPLAY = '+91 95663 26131';
const PHONE_HREF = 'tel:+919566326131';
const EMAIL = 'info@fenetra.in';

const COMPANY_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/quality', label: 'Quality Standards' },
  { href: '/logistics', label: 'Logistics & Delivery' },
  { href: '/industries', label: 'Industries Served' },
  { href: '/clients', label: 'Clients' },
  { href: '/suppliers', label: 'Suppliers' },
  { href: '/locations', label: 'Locations' },
  { href: '/blog', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

/* Mirrors src/data/products.js so the footer never advertises a grade that
   has no page behind it. */
const PRODUCT_LINKS = [
  { href: '/products', label: 'All Grades' },
  { href: '/compare', label: 'Compare Grades' },
  { href: '/products/pp', label: 'PP — Polypropylene' },
  { href: '/products/ppcp', label: 'PPCP — PP Copolymer' },
  { href: '/products/abs-pc', label: 'ABS & PC' },
  { href: '/products/pp-b120ma', label: 'PP-B120MA' },
  { href: '/products/rp-ppcp', label: 'RP-PPCP — Reprocessed' },
  { href: '/reprocessing', label: 'About Reprocessing' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid">
          <div className="brand">
            <Link href="/" className="brand-logo" aria-label="Fenetra Industries — home">
              <Image
                src="/images/logo-mark.png"
                width={424}
                height={146}
                alt="Fenetra Industries"
              />
            </Link>

            <p className="brand-desc">
              Distributor of virgin and reprocessed polymer granules to
              manufacturers across India. Sourced direct from Reliance and
              Indian Oil, verified before dispatch.
            </p>

            <ul className="marks" role="list">
              <li>
                <ShieldCheck size={14} strokeWidth={2.25} aria-hidden="true" />
                Reliance Authorized Distributor
              </li>
              <li>
                <Award size={14} strokeWidth={2.25} aria-hidden="true" />
                ISO 9001:2015 Certified
              </li>
            </ul>
          </div>

          <nav className="col" aria-label="Company">
            <h2 className="col-head">Company</h2>
            <ul className="links" role="list">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="col" aria-label="Product grades">
            <h2 className="col-head">Grades</h2>
            <ul className="links" role="list">
              {PRODUCT_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col">
            <h2 className="col-head">Contact</h2>
            <ul className="contact" role="list">
              <li>
                <Phone size={15} strokeWidth={2} aria-hidden="true" />
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <Mail size={15} strokeWidth={2} aria-hidden="true" />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                <span>Sriperumbudur, Chennai,<br />Tamil Nadu, India</span>
              </li>
            </ul>

            <Link href="/contact" className="cta">Request a Quotation</Link>
          </div>
        </div>

        <div className="bottom">
          <p>
            © {new Date().getFullYear()} Fenetra Industries. All rights reserved.
            {' · '}
            <Link href="/privacy" className="legal-link">Privacy Policy</Link>
          </p>
          <p className="bottom-note">
            Specifications are typical values and are not a guarantee of
            performance. Request a datasheet for batch-specific figures.
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--navy-deep);
          color: rgba(255, 255, 255, 0.68);
          padding: var(--section-y) 0 var(--space-xl);
          /* One hairline of brand colour across the top so the footer reads as
             a deliberate close rather than the page running out. */
          border-top: 2px solid var(--azure);
          font-size: 0.9375rem;
        }

        .grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1.15fr 1.15fr;
          gap: var(--space-2xl);
          padding-bottom: var(--space-2xl);
        }

        /* ---- Brand column ---- */
        .brand :global(.brand-logo) {
          display: inline-block;
          margin-bottom: var(--space-md);
        }

        /* Same asset and same 42px height as the header, so the two read as
           one mark rather than two. The wordmark is graphite, which vanishes
           on navy, so it is knocked to white — the standard reversed-logo
           treatment. That colour shift is unavoidable on a dark surface;
           keeping the size identical is what makes them match. */
        .brand :global(.brand-logo img) {
          height: 42px;
          width: auto;
          filter: brightness(0) invert(1);
          opacity: 0.95;
        }

        .brand-desc {
          max-width: 38ch;
          line-height: 1.7;
          margin-bottom: var(--space-lg);
          color: rgba(255, 255, 255, 0.6);
        }

        .marks {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .marks li {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.75);
        }

        .marks :global(svg) {
          color: var(--azure);
          flex-shrink: 0;
        }

        /* ---- Link columns ---- */
        .col-head {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--white);
          margin: 0 0 var(--space-md);
          padding-bottom: 0.625rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }

        .links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.625rem;
        }

        /* :global() — these are next/link, which never receives the styled-jsx
           scoping class. A bare selector here would match nothing. */
        .links :global(a) {
          color: rgba(255, 255, 255, 0.62);
          font-size: 0.875rem;
          /* Colour only. The old rule shifted padding on hover, which moved
             every sibling link under the cursor. */
          transition: color var(--dur-fast) var(--ease);
        }

        .links :global(a:hover) {
          color: var(--white);
        }

        /* ---- Contact ---- */
        .contact {
          list-style: none;
          padding: 0;
          margin: 0 0 var(--space-lg);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .contact li {
          display: flex;
          align-items: flex-start;
          gap: 0.625rem;
          font-size: 0.875rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.62);
        }

        .contact :global(svg) {
          color: var(--azure);
          flex-shrink: 0;
          margin-top: 3px;
        }

        .contact a {
          color: rgba(255, 255, 255, 0.62);
          transition: color var(--dur-fast) var(--ease);
        }

        .contact a:hover {
          color: var(--white);
        }

        .col :global(.cta) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 1.25rem;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: var(--radius);
          color: var(--white);
          font-size: 0.875rem;
          font-weight: 600;
          transition:
            background var(--dur-fast) var(--ease),
            border-color var(--dur-fast) var(--ease);
        }

        .col :global(.cta:hover) {
          background: var(--azure);
          border-color: var(--azure);
          color: var(--white);
        }

        /* ---- Bottom ---- */
        .bottom {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: var(--space-lg);
          flex-wrap: wrap;
          padding-top: var(--space-lg);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.8125rem;
          color: rgba(255, 255, 255, 0.45);
        }

        .bottom p {
          margin: 0;
        }

        /* next/link, so it needs :global() off a hashed ancestor — a bare
           .legal-link rule would compile to .legal-link.jsx-hash and match
           nothing. */
        .bottom :global(.legal-link) {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: underline;
          text-underline-offset: 2px;
          transition: color var(--dur-fast) var(--ease);
        }

        .bottom :global(.legal-link:hover) {
          color: var(--white);
        }

        /* Procurement readers look for this. Its absence is a credibility gap
           on any supplier site that publishes figures. */
        .bottom-note {
          max-width: 52ch;
          text-align: right;
          font-size: 0.75rem;
          line-height: 1.5;
        }

        @media (max-width: 1000px) {
          .grid {
            grid-template-columns: 1fr 1fr;
            gap: var(--space-xl);
          }

          .brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 560px) {
          .grid {
            grid-template-columns: 1fr;
          }

          .bottom {
            flex-direction: column;
            align-items: flex-start;
          }

          .bottom-note {
            text-align: left;
          }
        }
      `}</style>
    </footer>
  );
}
