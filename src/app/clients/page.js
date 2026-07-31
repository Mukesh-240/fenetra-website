'use client';

import Link from 'next/link';
import { clients, clientCategories } from '@/data/clients';
import { Factory, Car, Settings, Handshake } from 'lucide-react';

const categoryIcons = {
  'cat-1': Factory,
  'cat-2': Car,
  'cat-3': Settings,
  'cat-4': Handshake,
};

/* ---------------------------------------------------------------------------
   REMOVED: a "What Our Clients Say" section carrying two testimonials, both
   hardcoded in this file rather than in any data source. They were attributed
   to two named individuals, each with a job title and an employer.

   Named people, job titles and company names attached to quotes that nobody in
   this repo can source. If those people did not actually give those quotes,
   they are fabricated endorsements — the highest-risk content that can sit on a
   supplier's site, and a legal exposure rather than a copy problem.

   The layout slot is still free. Restore the section the moment real,
   attributable quotes exist. Do not restore the previous text.
   --------------------------------------------------------------------------- */

export default function ClientsPage() {
  return (
    <>
      <section className="cl-hero">
        <div className="container">
          <span className="cl-overline">Clients</span>
          <h1>Who we supply.</h1>
          <p className="cl-lede">
            OEMs, Tier-1 automotive suppliers, moulders and traders across
            India &mdash; supplied on the same consignment discipline whatever
            the volume.
          </p>
        </div>
      </section>

      <section className="cl-list">
        <div className="container">
          <div className="cl-head" data-reveal-group>
            <span className="cl-eyebrow" data-reveal="fade">Key Relationships</span>
            <h2 data-reveal="text">Manufacturers we supply directly</h2>
          </div>

          <ul className="cl-grid" role="list" data-reveal-group>
            {clients.map((client) => (
              <li className="cl-card" key={client.id} data-reveal>
                <span className="cl-type">{client.type}</span>
                <h3>{client.name}</h3>
                <p>{client.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cl-cats">
        <div className="container">
          <div className="cl-head" data-reveal-group>
            <span className="cl-eyebrow" data-reveal="fade">Who We Serve</span>
            <h2 data-reveal="text">Four kinds of buyer</h2>
          </div>

          <div className="cl-cat-grid" data-reveal-group>
            {clientCategories.map((category) => {
              /* The data still carries an emoji in category.icon. It is ignored
                 in favour of the lucide mark, for the same reason the industries
                 page dropped its emoji: they render as a different typeface at a
                 different weight on every OS. */
              const Icon = categoryIcons[category.id];
              return (
                <article className="cl-cat" key={category.id} data-reveal>
                  {Icon ? <Icon size={22} strokeWidth={1.75} aria-hidden="true" /> : null}
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cl-cta">
        <div className="container">
          <h2 data-reveal="text">Supplying your line next</h2>
          <p>
            Tell us the grade, the volume and the schedule. We will come back
            with pricing and availability.
          </p>
          <div className="cl-cta-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Request a Quotation
            </Link>
            <Link href="/products" className="btn btn--ghost btn--large">
              View all grades
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .cl-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .cl-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .cl-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          margin: 0 0 var(--space-lg);
        }
        .cl-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
          max-width: 58ch;
          margin: 0;
        }

        .cl-head { margin-bottom: var(--space-2xl); }
        .cl-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .cl-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
        }

        .cl-list {
          padding: var(--space-3xl) 0;
          background: var(--white);
        }
        .cl-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .cl-card {
          padding: var(--space-xl);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          transition: border-color var(--dur) var(--ease), transform var(--dur) var(--ease);
        }
        .cl-card:hover {
          border-color: rgba(11, 111, 191, 0.4);
          transform: translateY(-2px);
        }
        .cl-type {
          display: inline-block;
          margin-bottom: var(--space-md);
          padding: 0.3125rem 0.625rem;
          border-radius: 3px;
          background: var(--azure-light);
          color: var(--azure-dark);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .cl-card h3 {
          font-size: 1.125rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
          margin: 0 0 0.375rem;
        }
        .cl-card p {
          font-size: 0.9375rem;
          line-height: 1.55;
          color: var(--graphite);
          margin: 0;
        }

        .cl-cats {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
        }
        .cl-cat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }
        .cl-cat {
          padding-top: var(--space-lg);
          border-top: 2px solid var(--navy);
        }
        .cl-cat :global(svg) { color: var(--azure); margin-bottom: var(--space-md); }
        .cl-cat h3 {
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .cl-cat p {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--graphite);
          margin: 0;
        }

        .cl-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .cl-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .cl-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
        }
        .cl-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 1000px) {
          .cl-grid { grid-template-columns: 1fr; }
          .cl-cat-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .cl-cat-grid { grid-template-columns: 1fr; }
          .cl-cta-actions { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
