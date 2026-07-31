'use client';

import Link from 'next/link';
import { industries } from '@/data/industries';
import { products } from '@/data/products';
import { Wrench, Repeat } from 'lucide-react';

/* Grade names in the industries data are display strings ("ABS & PC"). Matching
   them back to a product gives every grade chip a real destination instead of a
   dead span — and if a name ever stops matching, the chip degrades to plain
   text rather than linking somewhere wrong. */
const slugForGrade = (grade) =>
  products.find((p) => p.name === grade)?.slug ?? null;

/* The two extra segments had emoji for icons. Emoji render as a different
   typeface at a different weight on every OS, which is why the rest of the site
   uses lucide marks. */
const ALSO_SERVING = [
  {
    Icon: Wrench,
    title: 'Injection moulding component manufacturers',
    body: 'Batch-to-batch MFI uniformity, so machine settings hold across production runs instead of being re-dialled for every consignment.',
  },
  {
    Icon: Repeat,
    title: 'Polymer traders & distributors',
    body: 'Bulk virgin and reprocessed supply at wholesale pricing, held in climate-controlled storage and moved on our own fleet.',
  },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="ind-hero">
        <div className="container">
          {/* Was amber. Amber is the CTA colour on this site and nothing else. */}
          <span className="ind-overline">Industries We Serve</span>
          <h1>Three sectors. The same consignment discipline.</h1>
          <p className="ind-lede">
            Automotive, packaging and consumer goods manufacturers across India,
            supplied from Reliance and Indian Oil and verified before dispatch.
          </p>
        </div>
      </section>

      {industries.map((industry, index) => (
        <section
          key={industry.slug}
          className={index % 2 === 1 ? 'ind-block ind-block--grey' : 'ind-block'}
        >
          <div className="container">
            <div className="ind-grid" data-reveal>
              <header className="ind-mark">
                {/* svgIcon already lives in the data and is a stroked mark
                    matching the rest of the site. */}
                <span
                  className="ind-icon"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: industry.svgIcon }}
                />
                <span className="ind-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </header>

              <div className="ind-body">
                <h2 data-reveal="text">{industry.name}</h2>
                <p className="ind-desc">
                  {industry.longDescription || industry.description}
                </p>

                <div className="ind-cols">
                  <div>
                    <h3>Recommended grades</h3>
                    <ul className="ind-grades" role="list">
                      {industry.grades.map((grade) => {
                        const slug = slugForGrade(grade);
                        return (
                          <li key={grade}>
                            {slug ? (
                              <Link href={`/products/${slug}`} className="ind-grade">
                                {grade}
                              </Link>
                            ) : (
                              <span className="ind-grade ind-grade--flat">{grade}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <h3>Key applications</h3>
                    <ul className="ind-apps" role="list">
                      {industry.applications.map((app) => (
                        <li key={app}>{app}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="ind-also">
        <div className="container">
          <div className="ind-head" data-reveal-group>
            <span className="ind-eyebrow" data-reveal="fade">Also Serving</span>
            <h2 data-reveal="text">Two more segments we supply</h2>
          </div>

          <div className="ind-also-grid" data-reveal-group>
            {ALSO_SERVING.map(({ Icon, title, body }) => (
              <article className="ind-also-item" key={title} data-reveal>
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ind-cta">
        <div className="container">
          <h2 data-reveal="text">Not sure which grade your part needs?</h2>
          <p>
            Tell us the application, the process and the properties you are
            holding to. Technical sales will specify or source the right material.
          </p>
          <div className="ind-cta-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Contact Technical Sales
            </Link>
            <Link href="/products" className="btn btn--ghost btn--large">
              View all grades
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* ---- Hero ---- */
        .ind-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .ind-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .ind-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          max-width: 22ch;
          margin: 0 0 var(--space-lg);
        }
        .ind-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
          max-width: 58ch;
          margin: 0;
        }

        /* ---- Industry blocks ----
           A numbered rail on the left carries the mark and the index, so three
           stacked sections read as a sequence rather than three loose slabs.
           The icon used to sit inline inside the h2 at 40px, which pushed the
           heading off its own baseline. */
        .ind-block { padding: var(--space-3xl) 0; background: var(--white); }
        .ind-block--grey { background: var(--offwhite); }

        .ind-grid {
          display: grid;
          grid-template-columns: 96px 1fr;
          gap: var(--space-2xl);
          align-items: start;
          max-width: 940px;
        }
        .ind-mark {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: var(--space-md);
          padding-top: 0.25rem;
        }
        .ind-icon {
          display: inline-flex;
          width: 44px;
          height: 44px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius);
          background: var(--white);
          color: var(--azure);
        }
        .ind-icon :global(svg) { width: 24px; height: 24px; }
        .ind-index {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          color: var(--grey-400);
        }

        .ind-body h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0 0 var(--space-md);
        }
        .ind-desc {
          font-size: 1.0625rem;
          line-height: 1.75;
          color: var(--graphite);
          margin: 0 0 var(--space-xl);
          max-width: 68ch;
        }
        .ind-cols {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-2xl);
          padding-top: var(--space-lg);
          border-top: 1px solid var(--coolgrey);
        }
        .ind-body h3 {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--grey-500);
          margin: 0 0 var(--space-md);
        }

        .ind-grades {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }
        /* next/link does not receive the styled-jsx scoping class, so a bare
           .ind-grade rule would compile to .ind-grade.jsx-hash and match
           nothing. Reached through :global() off a hashed ancestor. */
        .ind-grades :global(.ind-grade) {
          display: inline-block;
          padding: 0.375rem 0.75rem;
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius);
          background: var(--white);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--navy);
          transition:
            border-color var(--dur-fast) var(--ease),
            color var(--dur-fast) var(--ease);
        }
        .ind-grades :global(a.ind-grade:hover) {
          border-color: var(--azure);
          color: var(--azure);
        }
        .ind-grades :global(.ind-grade--flat) { color: var(--grey-500); }

        .ind-apps {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.5rem;
        }
        .ind-apps li {
          position: relative;
          padding-left: 0.95rem;
          font-size: 0.9375rem;
          line-height: 1.5;
          color: var(--graphite);
        }
        .ind-apps li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--azure);
        }

        /* ---- Also serving ---- */
        .ind-also {
          padding: var(--space-3xl) 0;
          background: var(--white);
          border-top: 1px solid var(--coolgrey);
        }
        .ind-head { margin-bottom: var(--space-2xl); }
        .ind-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .ind-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
        }
        .ind-also-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
        }
        .ind-also-item {
          padding: var(--space-xl);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
        }
        .ind-also-item :global(svg) {
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .ind-also-item h3 {
          font-size: 1.0625rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .ind-also-item p {
          font-size: 0.9375rem;
          line-height: 1.6;
          color: var(--graphite);
          margin: 0;
        }

        /* ---- CTA ----
           Navy, not cobalt. Every other closing band on the site is navy; an
           azure one here read as a different template. */
        .ind-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .ind-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .ind-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
        }
        .ind-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 900px) {
          .ind-grid {
            grid-template-columns: 1fr;
            gap: var(--space-lg);
          }
          .ind-mark { flex-direction: row; align-items: center; }
          .ind-cols { grid-template-columns: 1fr; gap: var(--space-xl); }
          .ind-also-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 560px) {
          .ind-cta-actions { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
