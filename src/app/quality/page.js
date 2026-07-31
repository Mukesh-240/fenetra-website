import Link from 'next/link';
import Image from 'next/image';
import {
  Award, BadgeCheck, BarChart3, Sparkles, Palette,
  Factory, Thermometer, Clock, Truck,
} from 'lucide-react';

export const metadata = {
  title: 'Quality & Certifications | Fenetra Industries',
};

/* Every icon on this page was amber. Amber is the CTA colour on this site and
   nothing else — eight amber icons meant the one amber button had nothing left
   to distinguish it. Icons are azure; the only amber on the page is the CTA. */
const COMMITMENTS = [
  {
    Icon: BarChart3,
    title: 'Consistent MFI',
    body: 'Melt Flow Index is tested batch by batch, so processing conditions set for one consignment still hold for the next.',
  },
  {
    Icon: Sparkles,
    title: 'No contamination',
    body: 'Virgin and reprocessed streams are handled and stored separately, with segregated equipment at every transfer.',
  },
  {
    Icon: Palette,
    title: 'Colour matching',
    body: 'Custom colour matched against your reference on a spectrophotometer, to the tolerance your part specifies.',
  },
];

const EQUIPMENT = [
  ['MFI Tester', 'Flow characteristics, so mouldability is verified before the material ships rather than discovered on your machine.'],
  ['Moisture Analyzer', 'Moisture content to the figure that matters — the most common cause of splay in engineering plastics.'],
  ['Digital Weighing Scale', 'High-precision weighing for accurate formulation and batching.'],
];

const SUPPLY_CHAIN = [
  { Icon: Factory, title: 'Bulk sourcing', body: 'Direct from the manufacturer rather than through intermediaries — which is what holds both the price and the specification steady.' },
  { Icon: Thermometer, title: 'Climate-controlled storage', body: 'Warehousing that keeps material integrity intact and moisture out between delivery and your hopper.' },
  { Icon: Clock, title: 'On-time delivery', body: 'Scheduled against your production calendar, because a late consignment stops a line.' },
  { Icon: Truck, title: 'Own transport fleet', body: 'Our own vehicles, so a dispatch date does not depend on a third party having capacity.' },
];

export default function QualityPage() {
  return (
    <>
      <section className="ql-hero">
        <div className="container">
          <span className="ql-overline">Quality Assurance</span>
          <h1>Checked before it ships, not after it fails.</h1>
          <p className="ql-lede">
            Every consignment is tested in our own laboratory before dispatch.
            These are the certifications we hold and the checks each batch passes.
          </p>
        </div>
      </section>

      <section className="ql-certs">
        <div className="container">
          <div className="ql-cert-grid" data-reveal-group>
            <div className="ql-cert" data-reveal>
              <Award size={26} strokeWidth={1.75} aria-hidden="true" />
              <h2>ISO 9001:2015</h2>
              <p>
                Certified Quality Management System, audited for consistent
                product quality and continuous improvement.
              </p>
            </div>
            <div className="ql-cert" data-reveal>
              <BadgeCheck size={26} strokeWidth={1.75} aria-hidden="true" />
              <h2>Reliance Authorized Distributor</h2>
              <p>
                Appointed distribution, which is what puts the manufacturer&rsquo;s
                own grade specification behind the material you receive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ql-commitments">
        <div className="container">
          <div className="ql-head" data-reveal-group>
            <span className="ql-eyebrow" data-reveal="fade">What we guarantee</span>
            <h2 data-reveal="text">Three commitments on every consignment</h2>
          </div>

          <div className="ql-commit-grid">
            {COMMITMENTS.map(({ Icon, title, body }, i) => (
              <article className="ql-commit" key={title} data-reveal style={{ '--i': i }}>
                <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ql-lab">
        <div className="container">
          <div className="ql-lab-grid">
            <div className="ql-lab-copy" data-reveal="left">
              <span className="ql-eyebrow">In-house Laboratory</span>
              <h2>The tests happen here, before dispatch</h2>
              <p className="ql-lab-lede">
                Sending material out for testing means waiting on someone
                else&rsquo;s queue. Our instruments are on site, so a batch is
                cleared or held the same day it is packed.
              </p>

              <dl className="ql-equipment">
                {EQUIPMENT.map(([name, what]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{what}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* overflow:hidden is already on .ql-lab-shot, which the 'img'
                gesture needs — the overscale would otherwise spill. */}
            <div className="ql-lab-shot">
              <Image
                data-reveal="img"
                src="/images/quality/lab-equipment.webp"
                alt="Fenetra Industries quality control laboratory"
                width={1200}
                height={800}
                sizes="(max-width: 1000px) 100vw, 560px"
                className="ql-lab-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ql-supply">
        <div className="container">
          <div className="ql-head" data-reveal-group>
            <span className="ql-eyebrow" data-reveal="fade">Supply Chain</span>
            <h2 data-reveal="text">Quality that survives the journey</h2>
          </div>

          <div className="ql-supply-grid">
            {SUPPLY_CHAIN.map(({ Icon, title, body }, i) => (
              <article className="ql-supply-item" key={title} data-reveal style={{ '--i': i }}>
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ql-cta">
        <div className="container">
          <h2>Ask for the batch datasheet</h2>
          <p>
            Tell us the grade and the application. We will send the figures for
            the consignment you would actually receive.
          </p>
          <div className="ql-cta-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Contact Technical Sales
            </Link>
            <Link href="/products" className="btn btn--ghost btn--large">
              View all grades
            </Link>
          </div>
        </div>
      </section>

      {/* Plain <style>, deliberately: this is a Server Component and styled-jsx
          is a client-only runtime. The tag is global while the page is mounted,
          so every selector is prefixed ql-. The previous version styled a bare
          "section" element, which set 80px of padding on every section rendered
          alongside this page. */}
      <style>{`
        .ql-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .ql-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .ql-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          max-width: 20ch;
          margin: 0 0 var(--space-lg);
        }
        .ql-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
          max-width: 58ch;
          margin: 0;
        }

        /* ---- Certifications ----
           Two claims, given the width of a statement rather than the shape of a
           centred marketing card. */
        .ql-certs {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
        }
        .ql-cert-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
        }
        .ql-cert {
          padding: var(--space-xl);
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-left: 3px solid var(--azure);
          border-radius: var(--radius-lg);
        }
        .ql-cert svg { color: var(--azure); margin-bottom: var(--space-md); }
        .ql-cert h2 {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .ql-cert p {
          font-size: 0.9375rem;
          line-height: 1.6;
          color: var(--graphite);
          margin: 0;
        }

        /* ---- Section heads ---- */
        .ql-head { margin-bottom: var(--space-2xl); }
        .ql-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .ql-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
          max-width: 24ch;
        }

        /* ---- Commitments ---- */
        .ql-commitments {
          padding: var(--space-3xl) 0;
          background: var(--white);
        }
        .ql-commit-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .ql-commit {
          padding: var(--space-xl);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          transition: border-color var(--dur) var(--ease), transform var(--dur) var(--ease);
        }
        .ql-commit:hover {
          border-color: rgba(11, 111, 191, 0.4);
          transform: translateY(-2px);
        }
        .ql-commit svg { color: var(--azure); margin-bottom: var(--space-md); }
        .ql-commit h3 {
          font-size: 1.125rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .ql-commit p {
          font-size: 0.9375rem;
          line-height: 1.6;
          color: var(--graphite);
          margin: 0;
        }

        /* ---- Laboratory ---- */
        .ql-lab {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
        }
        .ql-lab-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: center;
        }
        .ql-lab-copy h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0 0 var(--space-md);
          max-width: 20ch;
        }
        .ql-lab-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: var(--graphite);
          margin: 0 0 var(--space-xl);
        }
        .ql-equipment {
          margin: 0;
          border-top: 1px solid var(--coolgrey);
        }
        .ql-equipment > div {
          padding: var(--space-md) 0;
          border-bottom: 1px solid var(--coolgrey);
        }
        .ql-equipment dt {
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          letter-spacing: 0.04em;
          color: var(--navy);
          font-weight: 600;
          margin-bottom: 0.25rem;
        }
        .ql-equipment dd {
          margin: 0;
          font-size: 0.9375rem;
          line-height: 1.55;
          color: var(--graphite);
        }
        .ql-lab-shot {
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--coolgrey);
        }
        .ql-lab-img {
          width: 100%;
          height: auto;
          display: block;
        }

        /* ---- Supply chain ---- */
        .ql-supply {
          padding: var(--space-3xl) 0;
          background: var(--white);
        }
        .ql-supply-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }
        .ql-supply-item {
          padding-top: var(--space-lg);
          border-top: 2px solid var(--navy);
        }
        .ql-supply-item svg { color: var(--azure); margin-bottom: var(--space-md); }
        .ql-supply-item h3 {
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .ql-supply-item p {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--graphite);
          margin: 0;
        }

        /* ---- CTA ---- */
        .ql-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .ql-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .ql-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
        }
        .ql-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 1000px) {
          .ql-commit-grid { grid-template-columns: 1fr; }
          .ql-lab-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .ql-supply-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .ql-cert-grid { grid-template-columns: 1fr; }
          .ql-supply-grid { grid-template-columns: 1fr; }
          .ql-cta-actions { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
