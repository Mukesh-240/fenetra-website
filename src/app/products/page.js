'use client';

import Link from 'next/link';
import { products } from '@/data/products';
import { Check } from 'lucide-react';
import ProductList from '@/components/ProductList';

const COMMITMENTS = [
  'Consistent Melt Flow Index across batches',
  'Zero contamination guarantee on virgin grades',
  'Custom colour matching to delta-E tolerance',
  'Moisture and density verified before dispatch',
];

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="overline">Product Range</div>
          <h1>Five grades. Every figure published.</h1>
          <p className="subtitle">
            Virgin and reprocessed PP, PPCP, ABS and PC for injection moulding,
            automotive, packaging and consumer goods. Compare the specifications
            side by side, then request the batch datasheet.
          </p>
        </div>
      </section>

      <section className="list-section">
        <div className="container">
          <ProductList products={products} />
        </div>
      </section>

      <section className="quality">
        <div className="container">
          <div className="quality-plate">
            <div className="quality-copy">
              <div className="overline">Quality Commitment</div>
              <h2>What every consignment is checked against</h2>
              <Link href="/quality" className="quality-link">
                View quality standards
              </Link>
            </div>
            <ul className="commitments" role="list">
              {COMMITMENTS.map((c) => (
                <li key={c}>
                  <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="container">
          <h2>Need a grade that is not listed?</h2>
          <p>
            Tell us the application, the process and the properties you need.
            Our technical team will source or specify the right material.
          </p>
          <div className="closing-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Contact Technical Sales
            </Link>
            <a
              href="/Fenetra-Industries-Brochure.pdf"
              download
              className="btn btn--secondary btn--large"
            >
              Download Brochure
            </a>
          </div>
        </div>
      </section>

      {/* styled-jsx, not a plain style tag. The previous version of this page
          used a bare style element, which is global — its .container, .tag,
          .btn, .card-image and .spec rules leaked onto every other page in the
          app. It also referenced --color-navy, --color-cobalt and --color-amber,
          none of which exist, so every colour silently fell back to an
          off-brand hardcoded hex. */}
      <style jsx>{`
        /* --section-y top and bottom here plus --section-y again on
           .list-section stacked into ~256px of dead space between the heading
           and the first record. Both are pulled in to close it. */
        .page-hero {
          background: var(--navy);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }

        .overline {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }

        .page-hero h1 {
          color: var(--white);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          max-width: 20ch;
          margin-bottom: var(--space-md);
        }

        .subtitle {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.7);
          max-width: 62ch;
          margin: 0;
        }

        .list-section {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
        }

        /* ---- Quality plate ---- */
        .quality {
          padding: 0 0 var(--section-y);
          background: var(--offwhite);
        }

        .quality-plate {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: var(--space-2xl);
          align-items: center;
          padding: var(--space-2xl);
          background: var(--navy);
          border-radius: var(--radius-lg);
          color: rgba(255, 255, 255, 0.8);
        }

        .quality-plate h2 {
          color: var(--white);
          font-size: clamp(1.5rem, 2.4vw, 2rem);
          margin-bottom: var(--space-lg);
        }

        .quality-copy :global(.quality-link) {
          display: inline-flex;
          align-items: center;
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--azure);
          border-bottom: 1px solid transparent;
          transition: border-color var(--dur-fast) var(--ease);
        }

        .quality-copy :global(.quality-link:hover) {
          border-bottom-color: var(--azure);
        }

        .commitments {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.875rem;
        }

        .commitments li {
          display: flex;
          align-items: flex-start;
          gap: 0.625rem;
          font-size: 0.9375rem;
          line-height: 1.5;
        }

        .commitments :global(svg) {
          color: var(--azure);
          flex-shrink: 0;
          margin-top: 3px;
        }

        /* ---- Closing ---- */
        .closing {
          padding: var(--section-y) 0;
          background: var(--white);
          text-align: center;
        }

        .closing p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: var(--grey-600);
        }

        .closing-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 900px) {
          .quality-plate {
            grid-template-columns: 1fr;
            gap: var(--space-xl);
            padding: var(--space-xl);
          }
        }

        @media (max-width: 560px) {
          .closing-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
