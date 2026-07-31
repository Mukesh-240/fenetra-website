import Link from 'next/link';
import { products } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Compare Polymer Grades | Fenetra Industries',
  description:
    'Every Fenetra grade side by side — MFI, density, heat deflection temperature and tensile strength for PP, PPCP, ABS & PC, RP-PPCP and PP-B120MA.',
};

/* Rows are driven off the same keys the product pages use, so a figure can
   never disagree between this table and the grade's own page. */
const ROWS = [
  ['Melt Flow Index', 'mfi'],
  ['Density', 'density'],
  ['Heat Deflection Temp', 'hdt'],
  ['Tensile Strength', 'tensile'],
  ['Material type', 'type'],
  ['Primary use', 'primaryUse'],
];

/* Generic materials science, not a company claim: these are the standard
   meanings of the four figures — what a buyer new to polymer procurement needs
   in order to read the table above at all. */
const GLOSSARY = [
  {
    term: 'Melt Flow Index (MFI)',
    unit: 'g/10min',
    body: 'How much molten polymer flows through a standard die in ten minutes under a set load. A higher figure means a thinner melt that fills complex or thin-walled tools more easily; a lower figure means a stiffer melt with generally better impact strength. It is the number that most directly decides whether a grade will run on your tool at your cycle time.',
  },
  {
    term: 'Density',
    unit: 'g/cm³',
    body: 'Mass per unit volume. It sets how many parts you get from a tonne, so it drives cost per part as much as price per kilo does. Polypropylene sits near 0.90, which is why it floats; ABS and polycarbonate are heavier, around 1.04 to 1.20.',
  },
  {
    term: 'Heat Deflection Temperature (HDT)',
    unit: '°C',
    body: 'The temperature at which a standard test bar deforms measurably under a fixed load. Read it as a working ceiling rather than a melting point — a part expected to sit near an engine, a motor or a heating element needs headroom above its service temperature, not a figure that merely matches it.',
  },
  {
    term: 'Tensile Strength',
    unit: 'MPa',
    body: 'The stress a specimen carries before it fails in tension. Useful for ranking grades against each other, but it describes a test bar pulled slowly in one direction — a real part sees bending, impact and long-term load, so treat it as one input among several rather than a verdict.',
  },
];

const CHOOSING = [
  {
    q: 'Virgin or reprocessed?',
    a: 'Virgin gives consistent, traceable properties and is the answer for anything structural, food-contact or cosmetically visible. Reprocessed costs less and carries a wider property band, which is fine for storage, fittings and non-critical mouldings where a few percent of variation changes nothing.',
  },
  {
    q: 'Homopolymer PP or copolymer PPCP?',
    a: 'Homopolymer PP is stiffer and carries the higher heat deflection figure. PPCP trades some of that stiffness for markedly better impact resistance, particularly at low temperature — which is why it turns up in crates, containers and anything that gets dropped.',
  },
  {
    q: 'When does the job need ABS or PC instead?',
    a: 'When the part has to hold dimensions under heat, take a high-gloss finish, or carry engineering loads. Both cost more than polypropylene and both absorb moisture, so they need drying before moulding — a step polypropylene largely forgives.',
  },
  {
    q: 'Why does a high-flow grade matter?',
    a: 'A high-flow grade such as PP-B120MA fills thin walls and long flow paths at lower injection pressure. That can mean shorter cycles, less clamp tonnage and fewer short shots on complex tools — but flow is bought with some impact strength, so it is a trade, not a free upgrade.',
  },
];

export default function ComparePage() {
  return (
    <>
      <section className="cp-hero">
        <div className="container">
          <span className="cp-overline">Compare Grades</span>
          <h1>Five grades, one table.</h1>
          <p className="cp-lede">
            Every published figure for every grade we stock, side by side, with
            what each figure actually tells you underneath.
          </p>
        </div>
      </section>

      <section className="cp-table-section">
        <div className="container">
          {/* Scrolls horizontally on narrow screens rather than reflowing: a
              comparison table that stacks into per-grade blocks stops being a
              comparison. The wrapper scrolls, the page body never does. */}
          <div className="cp-scroll">
            <table className="cp-table">
              <caption className="sr-only">
                Technical specifications for all Fenetra polymer grades
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="cp-corner">Property</th>
                  {products.map((p) => (
                    <th scope="col" key={p.slug}>
                      <span className="cp-grade">{p.name}</span>
                      <span className="cp-full">{p.fullName}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    {products.map((p) => (
                      <td key={p.slug}>{p[key]}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row">Specification</th>
                  {products.map((p) => (
                    <td key={p.slug}>
                      <Link href={`/products/${p.slug}`} className="cp-link">
                        View
                        <ArrowRight size={14} strokeWidth={2.25} aria-hidden="true" />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <p className="cp-note">
            Typical values, not a guarantee of performance. Request the batch
            datasheet for the figures that apply to your consignment.
          </p>
        </div>
      </section>

      <section className="cp-glossary">
        <div className="container">
          <div className="cp-head" data-reveal-group>
            <span className="cp-eyebrow" data-reveal="fade">Reading the Table</span>
            <h2 data-reveal="text">What each figure actually tells you</h2>
          </div>

          <div className="cp-gloss-grid" data-reveal-group>
            {GLOSSARY.map(({ term, unit, body }) => (
              <article className="cp-gloss" key={term} data-reveal>
                <h3>
                  {term}
                  <span className="cp-unit">{unit}</span>
                </h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-choosing">
        <div className="container">
          <div className="cp-head" data-reveal-group>
            <span className="cp-eyebrow" data-reveal="fade">Choosing a Grade</span>
            <h2 data-reveal="text">Four questions that usually settle it</h2>
          </div>

          <dl className="cp-qa" data-reveal-group>
            {CHOOSING.map(({ q, a }) => (
              <div key={q} data-reveal>
                <dt>{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>

          <p className="cp-caveat">
            These describe how these material families behave in general. They
            are not a specification for your part — send us the application and
            the process and we will confirm the grade against your actual
            requirement.
          </p>
        </div>
      </section>

      <section className="cp-cta">
        <div className="container">
          <h2>Still deciding between two grades?</h2>
          <p>
            Tell us the part, the tool and the service conditions. Technical
            sales will tell you which of these to run, and why.
          </p>
          <div className="cp-cta-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Ask Technical Sales
            </Link>
            <Link href="/products" className="btn btn--ghost btn--large">
              View all grades
            </Link>
          </div>
        </div>
      </section>

      {/* Plain <style>: Server Component, so styled-jsx is unavailable. Every
          selector is prefixed cp- to keep it off other components. */}
      <style>{`
        .cp-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .cp-overline, .cp-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .cp-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          margin: 0 0 var(--space-lg);
        }
        .cp-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
          max-width: 58ch;
          margin: 0;
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
          white-space: nowrap;
        }

        /* ---- Table ---- */
        .cp-table-section { padding: var(--space-3xl) 0; background: var(--offwhite); }
        .cp-scroll {
          overflow-x: auto;
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
        }
        .cp-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 860px;
        }
        .cp-table th, .cp-table td {
          padding: var(--space-md) var(--space-lg);
          text-align: left;
          border-bottom: 1px solid var(--coolgrey);
          vertical-align: top;
        }
        .cp-table thead th {
          background: var(--navy);
          color: var(--white);
          border-bottom: none;
        }
        .cp-corner {
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
        }
        .cp-grade {
          display: block;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .cp-full {
          display: block;
          margin-top: 0.125rem;
          font-size: 0.6875rem;
          font-weight: 400;
          line-height: 1.35;
          color: rgba(255,255,255,0.55);
        }
        .cp-table tbody th {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--navy);
          background: var(--offwhite);
          white-space: nowrap;
        }
        .cp-table tbody td {
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          color: var(--navy);
          font-variant-numeric: tabular-nums;
        }
        .cp-table tbody tr:last-child th,
        .cp-table tbody tr:last-child td { border-bottom: none; }
        .cp-link {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-body);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--azure);
        }
        .cp-note {
          margin: var(--space-lg) 0 0;
          font-size: 0.8125rem;
          line-height: 1.5;
          color: var(--grey-500);
        }

        /* ---- Section heads ---- */
        .cp-head { margin-bottom: var(--space-2xl); }
        .cp-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
        }

        /* ---- Glossary ---- */
        .cp-glossary { padding: var(--space-3xl) 0; background: var(--white); }
        .cp-gloss-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-xl);
        }
        .cp-gloss {
          padding-top: var(--space-lg);
          border-top: 2px solid var(--navy);
        }
        .cp-gloss h3 {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: var(--space-md);
          font-size: 1.0625rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 var(--space-md);
        }
        .cp-unit {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          font-weight: 400;
          color: var(--azure);
          white-space: nowrap;
        }
        .cp-gloss p {
          margin: 0;
          font-size: 0.9375rem;
          line-height: 1.7;
          color: var(--graphite);
        }

        /* ---- Q&A ---- */
        .cp-choosing {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
        }
        .cp-qa {
          margin: 0;
          max-width: 820px;
          border-top: 1px solid var(--coolgrey);
        }
        .cp-qa > div {
          padding: var(--space-lg) 0;
          border-bottom: 1px solid var(--coolgrey);
        }
        .cp-qa dt {
          font-size: 1.0625rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin-bottom: 0.5rem;
        }
        .cp-qa dd {
          margin: 0;
          font-size: 1rem;
          line-height: 1.7;
          color: var(--graphite);
        }
        .cp-caveat {
          max-width: 820px;
          margin: var(--space-xl) 0 0;
          padding-left: var(--space-lg);
          border-left: 3px solid var(--azure);
          font-size: 0.9375rem;
          line-height: 1.65;
          color: var(--grey-600);
        }

        /* ---- CTA ---- */
        .cp-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .cp-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .cp-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
        }
        .cp-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 860px) {
          .cp-gloss-grid { grid-template-columns: 1fr; gap: var(--space-lg); }
        }
        @media (max-width: 560px) {
          .cp-cta-actions { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
