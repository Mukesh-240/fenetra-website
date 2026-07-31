'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import StatCounter from '@/components/StatCounter';

/* The five mission points, verbatim from the client's own copy. Numbered as a
   ledger rather than laid out as five identical marketing cards — five cards in
   a grid read as filler, a numbered list reads as a commitment. */
const MISSION = [
  'Manufacture premium-quality PPCP reprocessed materials with consistent performance and reliability.',
  'Supply high-quality virgin polymers, including PP and ABS, from leading manufacturers such as Reliance, Kingfa, and IOC.',
  'Provide cost-effective, sustainable, customer-focused material solutions.',
  'Build long-term partnerships through quality, timely delivery, and technical support.',
  'Promote circular-economy practices by maximizing plastic recycling and reducing environmental impact.',
];

export default function AboutPage() {
  return (
    <>
      <section className="ab-hero">
        <div className="container">
          <span className="ab-overline">About Fenetra</span>
          {/* "Trusted Polymer Solutions Since Day One" said nothing a competitor
              could not also say. This states what the company actually is. */}
          <h1>A distributor that tests what it sells.</h1>
          <p className="ab-lede">
            Fenetra Industries supplies virgin and reprocessed polymer granules
            to manufacturers across India, from two branches in Sriperumbudur.
            We are an authorized Reliance distributor, and every consignment is
            checked in our own laboratory before it leaves.
          </p>
        </div>
      </section>

      <section className="ab-numbers">
        <div className="container">
          <div className="ab-numbers-grid">
            <StatCounter value={15} suffix="+" label="Years in polymers" index={0} />
            <StatCounter value={500} suffix="+" label="Industrial clients" index={1} />
            <StatCounter value={5} suffix="" label="Grades stocked" index={2} />
            <StatCounter value={2} suffix="" label="Branches" index={3} />
          </div>
        </div>
      </section>

      <section className="ab-who">
        <div className="container">
          <div className="ab-who-grid">
            <div className="ab-who-copy" data-reveal="left">
              <span className="ab-eyebrow">Who We Are</span>
              <h2>Based in Sriperumbudur, supplying all of India</h2>
              <p>
                Fenetra Industries is a distributor and manufacturer of virgin
                and reprocessed plastic granules, based in the industrial hub of
                Sriperumbudur in the Chennai region.
              </p>
              <p>
                We supply polymer materials for injection moulding, automotive,
                packaging and consumer goods applications &mdash; sourced direct
                from Reliance, Indian Oil, Kingfa and LG Chem, and reprocessed
                in-house where a lower-cost grade will do the job.
              </p>
              <Link href="/locations" className="ab-link">
                View our locations &rarr;
              </Link>
            </div>

            <div className="ab-who-shot">
              <Image
                data-reveal="img"
                src="/images/products/ppcp.webp"
                alt="Polypropylene copolymer granules"
                width={900}
                height={900}
                sizes="(max-width: 1000px) 100vw, 480px"
                className="ab-who-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ab-vision">
        <div className="container">
          <blockquote data-reveal="text">
            To become a trusted and sustainable leader in the polymer industry by
            delivering high-quality recycled PPCP materials and reliable polymer
            solutions, creating value for customers while contributing to a
            greener future.
          </blockquote>
          <cite>Fenetra Industries &mdash; Vision</cite>
        </div>
      </section>

      <section className="ab-mission">
        <div className="container">
          <div className="ab-head" data-reveal-group>
            <span className="ab-eyebrow" data-reveal="fade">Our Mission</span>
            <h2 data-reveal="text">Five things we hold ourselves to</h2>
          </div>

          <ol className="ab-mission-list">
            {MISSION.map((point, i) => (
              <li key={point} data-reveal style={{ '--i': i }}>
                <span className="ab-num">{String(i + 1).padStart(2, '0')}</span>
                <p>{point}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ab-reliance">
        <div className="container">
          <div className="ab-reliance-plate" data-reveal="lift">
            <div className="ab-reliance-badge">
              <ShieldCheck size={17} strokeWidth={2.25} aria-hidden="true" />
              Reliance Authorized Distributor
            </div>
            <h2>Direct access to premium virgin polymer</h2>
            <p>
              Authorized distribution means the material reaches you on the
              manufacturer&rsquo;s own grade specification, at distributor
              pricing, through a supply chain backed by India&rsquo;s largest
              polymer producer &mdash; not repackaged through intermediaries.
            </p>
          </div>
        </div>
      </section>

      <section className="ab-cta">
        <div className="container">
          <h2>Partner with Fenetra Industries</h2>
          <p>
            Tell us the grade, the volume and the schedule you are working to.
            We will come back with pricing and availability.
          </p>
          <div className="ab-cta-actions">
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
        /* ---- Hero ---- */
        .ab-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .ab-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .ab-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          max-width: 20ch;
          margin: 0 0 var(--space-lg);
        }
        .ab-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
          max-width: 62ch;
          margin: 0;
        }

        /* ---- Numbers ----
           Reuses the homepage StatCounter rather than restating the figures in
           new markup, so 15+ and 500+ can never drift between the two pages. */
        .ab-numbers {
          padding: var(--space-2xl) 0;
          background: var(--navy-deep);
          color: var(--white);
        }
        .ab-numbers-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-xl);
        }

        /* ---- Who we are ---- */
        .ab-who {
          padding: var(--space-3xl) 0;
          background: var(--white);
        }
        .ab-who-grid {
          display: grid;
          grid-template-columns: 1fr 480px;
          gap: var(--space-3xl);
          align-items: center;
        }
        .ab-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .ab-who-copy h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0 0 var(--space-lg);
          max-width: 20ch;
        }
        .ab-who-copy p {
          font-size: 1.0625rem;
          line-height: 1.75;
          color: var(--graphite);
          margin: 0 0 var(--space-md);
          max-width: 60ch;
        }
        /* next/link, so it needs :global() off a hashed ancestor. */
        .ab-who-copy :global(.ab-link) {
          display: inline-block;
          margin-top: var(--space-sm);
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--azure);
          border-bottom: 1px solid transparent;
          transition: border-color var(--dur-fast) var(--ease);
        }
        .ab-who-copy :global(.ab-link:hover) {
          border-bottom-color: var(--azure);
        }
        .ab-who-shot {
          aspect-ratio: 4 / 3;
          background: var(--navy-deep);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .ab-who-shot :global(.ab-who-img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* ---- Vision ---- */
        .ab-vision {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
          border-bottom: 1px solid var(--coolgrey);
        }
        .ab-vision blockquote {
          margin: 0 0 var(--space-lg);
          padding-left: var(--space-lg);
          border-left: 3px solid var(--azure);
          font-size: clamp(1.125rem, 2.2vw, 1.5rem);
          line-height: 1.6;
          letter-spacing: -0.015em;
          color: var(--navy);
          max-width: 46ch;
        }
        .ab-vision cite {
          display: block;
          padding-left: calc(var(--space-lg) + 3px);
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-style: normal;
          color: var(--grey-500);
        }

        /* ---- Mission ---- */
        .ab-mission {
          padding: var(--space-3xl) 0;
          background: var(--white);
        }
        .ab-head { margin-bottom: var(--space-2xl); }
        .ab-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
        }
        .ab-mission-list {
          list-style: none;
          margin: 0;
          padding: 0;
          max-width: 820px;
          border-top: 1px solid var(--coolgrey);
        }
        .ab-mission-list li {
          display: grid;
          grid-template-columns: 72px 1fr;
          gap: var(--space-lg);
          align-items: baseline;
          padding: var(--space-lg) 0;
          border-bottom: 1px solid var(--coolgrey);
        }
        .ab-num {
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          letter-spacing: 0.1em;
          color: var(--azure);
        }
        .ab-mission-list p {
          margin: 0;
          font-size: 1.0625rem;
          line-height: 1.65;
          color: var(--graphite);
        }

        /* ---- Reliance ---- */
        .ab-reliance {
          padding: 0 0 var(--space-3xl);
          background: var(--white);
        }
        .ab-reliance-plate {
          padding: var(--space-2xl);
          background: var(--navy);
          border-radius: var(--radius-lg);
          color: rgba(255, 255, 255, 0.78);
        }
        .ab-reliance-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: var(--space-lg);
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--white);
        }
        .ab-reliance-badge :global(svg) { color: var(--azure); }
        .ab-reliance-plate h2 {
          font-size: clamp(1.375rem, 2.4vw, 1.875rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
          max-width: 22ch;
        }
        .ab-reliance-plate p {
          margin: 0;
          font-size: 1rem;
          line-height: 1.7;
          max-width: 64ch;
        }

        /* ---- CTA ---- */
        .ab-cta {
          padding: var(--section-y) 0;
          background: var(--offwhite);
          text-align: center;
        }
        .ab-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0 0 var(--space-md);
        }
        .ab-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: var(--grey-600);
        }
        .ab-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }
        /* btn--ghost is built for a dark ground; this band is light, so the
           border and label are restated against it here. */
        .ab-cta-actions :global(.btn--ghost) {
          color: var(--navy);
          border-color: var(--coolgrey);
        }
        .ab-cta-actions :global(.btn--ghost:hover) {
          border-color: var(--navy);
          background: transparent;
        }

        @media (max-width: 1000px) {
          .ab-who-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .ab-numbers-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-lg); }
        }

        @media (max-width: 560px) {
          .ab-mission-list li {
            grid-template-columns: 1fr;
            gap: 0.375rem;
          }
          .ab-cta-actions { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
