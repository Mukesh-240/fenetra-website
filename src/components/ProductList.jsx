'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const FILTERS = [
  { id: 'all', label: 'All grades' },
  { id: 'Virgin', label: 'Virgin' },
  { id: 'Reprocessed', label: 'Reprocessed' },
];

const SPECS = [
  ['MFI', 'mfi'],
  ['Density', 'density'],
  ['HDT', 'hdt'],
  ['Tensile', 'tensile'],
];

/* An imaged list, not a carousel. Buyers compare grades against each other,
   which a moving target makes impossible — and the marquee had to duplicate
   the array to fake a seamless loop, so the catalogue read as padded.
   Each record leads with the product shot on a soft neutral tile, then carries
   the published figures beside it. */
export default function ProductList({ products }) {
  const [filter, setFilter] = useState('all');

  const rows = useMemo(
    () => (filter === 'all' ? products : products.filter((p) => p.type === filter)),
    [products, filter]
  );

  return (
    <div className="list-wrap">
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter by material type">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={filter === f.id ? 'chip is-on' : 'chip'}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="count" aria-live="polite">
          {rows.length} {rows.length === 1 ? 'grade' : 'grades'}
        </p>
      </div>

      {/* Keyed on the filter so the records replay their entrance when the set
          changes — the list visibly re-forms instead of silently swapping. */}
      <ul className="rows" key={filter} role="list">
        {rows.map((p, i) => (
          <li className="row" key={p.slug} style={{ '--i': i }}>
            <Link href={`/products/${p.slug}`} className="row-link">
              <span className="sr-only">View specification for {p.name}</span>
            </Link>

            <div className="shot">
              <Image
                src={p.image}
                alt=""
                width={520}
                height={520}
                sizes="(max-width: 900px) 100vw, 320px"
                className="shot-img"
              />
            </div>

            <div className="body">
              <div className="head">
                <div className="titles">
                  <h3 className="grade">{p.name}</h3>
                  <p className="full">{p.fullName}</p>
                </div>
                <span className={p.type === 'Virgin' ? 'type type--virgin' : 'type type--repro'}>
                  {p.type}
                </span>
              </div>

              <dl className="specs">
                {SPECS.map(([label, key]) => (
                  <div className="spec" key={key}>
                    <dt>{label}</dt>
                    <dd>{p[key]}</dd>
                  </div>
                ))}
              </dl>

              <div className="foot">
                <span className="use">{p.primaryUse}</span>
                <span className="go">
                  View specification
                  <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <style jsx>{`
        /* ---- Toolbar ---- */
        .toolbar {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: var(--space-md);
          flex-wrap: wrap;
          margin-bottom: var(--space-xl);
        }

        .filters {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .chip {
          padding: 0.5rem 1.125rem;
          border: 1px solid var(--coolgrey);
          border-radius: 100px;
          background: var(--white);
          color: var(--graphite);
          font-size: 0.8125rem;
          font-weight: 600;
          transition:
            background var(--dur-fast) var(--ease),
            border-color var(--dur-fast) var(--ease),
            color var(--dur-fast) var(--ease);
        }

        .chip:hover {
          border-color: var(--azure);
          color: var(--azure);
        }

        .chip.is-on {
          background: var(--navy);
          border-color: var(--navy);
          color: var(--white);
        }

        .count {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--grey-500);
        }

        /* ---- Records ---- */
        .rows {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .row {
          position: relative;
          display: grid;
          grid-template-columns: 340px 1fr;
          align-items: stretch;
          /* No padding and overflow hidden, so the product shot bleeds to the
             card edge instead of floating inside a margin. */
          padding: 0;
          overflow: hidden;
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          /* Only opacity and transform animate, so the entrance stays on the
             compositor and never triggers layout. */
          animation: rowIn var(--dur-slow) var(--ease) both;
          animation-delay: calc(var(--i) * 70ms);
          transition:
            border-color var(--dur) var(--ease),
            box-shadow var(--dur) var(--ease),
            transform var(--dur) var(--ease);
        }

        @keyframes rowIn {
          from { opacity: 0; transform: translate3d(0, 18px, 0); }
          to   { opacity: 1; transform: none; }
        }

        .row:hover,
        .row:focus-within {
          border-color: rgba(11, 111, 191, 0.4);
          box-shadow: 0 18px 40px rgba(10, 42, 78, 0.09);
          transform: translateY(-2px);
        }

        /* One stretched link covers the record, so the whole card is the target
           (Fitts) while the accessible name stays on a real anchor. It must be
           absolutely positioned — as a static element it counts as a grid item
           and takes a column. */
        .row :global(.row-link) {
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: var(--radius-lg);
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
          white-space: nowrap;
        }

        /* ---- Product shot ----
           Soft neutral tile, product centred with air around it. The image is
           the hero of the record, so nothing frames or borders it. */
        .shot {
          position: relative;
          /* The photography is shot on a dark ground, so the tile matches it —
             any letterboxing blends instead of showing a grey band. */
          background: var(--navy-deep);
          overflow: hidden;
          min-height: 260px;
        }

        .shot :global(.shot-img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          /* A restrained zoom on hover — the picture reacts, it does not
             perform. */
          transition: transform var(--dur-slow) var(--ease);
        }

        .row:hover .shot :global(.shot-img) {
          transform: scale(1.04);
        }

        /* ---- Body ---- */
        .body {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: var(--space-lg);
          padding: var(--space-xl);
        }

        .head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--space-md);
        }

        .titles {
          min-width: 0;
        }

        .grade {
          margin: 0 0 0.25rem;
          font-size: clamp(1.375rem, 2vw, 1.75rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
        }

        .full {
          margin: 0;
          font-size: 0.9375rem;
          color: var(--grey-500);
          line-height: 1.4;
        }

        .type {
          flex-shrink: 0;
          padding: 0.3125rem 0.625rem;
          border-radius: 3px;
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .type--virgin {
          background: var(--azure-light);
          color: var(--azure-dark);
        }

        .type--repro {
          background: var(--grey-100);
          color: var(--grey-600);
        }

        /* ---- Specs ----
           Four labelled figures on one rule, so two records stacked above each
           other still read as a comparable table. */
        .specs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-md);
          margin: 0;
          padding: var(--space-md) 0;
          border-top: 1px solid var(--coolgrey);
          border-bottom: 1px solid var(--coolgrey);
        }

        .spec dt {
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--grey-500);
          margin-bottom: 0.25rem;
        }

        .spec dd {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          color: var(--navy);
          font-variant-numeric: tabular-nums;
        }

        .foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        .use {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--grey-500);
        }

        .go {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--azure);
        }

        .go :global(svg) {
          transition: transform var(--dur) var(--ease);
        }

        .row:hover .go :global(svg) {
          transform: translateX(4px);
        }

        /* ---- Narrow ---- */
        @media (max-width: 900px) {
          .row {
            grid-template-columns: 1fr;
            gap: var(--space-lg);
          }

          .shot {
            aspect-ratio: 16 / 9;
            min-height: 0;
          }

          .body {
            padding: var(--space-lg);
          }
        }

        @media (max-width: 560px) {
          .specs {
            grid-template-columns: repeat(2, 1fr);
            gap: var(--space-md) var(--space-lg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .row {
            animation: none;
          }

          .row:hover {
            transform: none;
          }

          .row:hover .shot :global(.shot-img) {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
