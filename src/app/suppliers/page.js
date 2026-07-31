import Link from 'next/link';
import { ShieldCheck, BadgeCheck, IndianRupee, LifeBuoy, Repeat } from 'lucide-react';
import { suppliers } from '@/data/suppliers';

export const metadata = {
  title: 'Our Suppliers | Fenetra Industries',
  description:
    'Fenetra Industries sources polymer direct from Reliance, Indian Oil, Kingfa, Loxim and LG Chem — an authorized Reliance distributor.',
};

const BENEFITS = [
  { Icon: BadgeCheck, title: 'Authenticity', body: 'Material comes from the manufacturer on the manufacturer’s own grade specification, not repackaged through a chain of intermediaries.' },
  { Icon: IndianRupee, title: 'Pricing', body: 'Direct relationships and volume procurement, so the price is not carrying somebody else’s margin.' },
  { Icon: LifeBuoy, title: 'Support', body: 'Technical support and material data sheets from the source rather than reconstructed second-hand.' },
  { Icon: Repeat, title: 'Reliability', body: 'More than one route into the supply chain, so a single mill outage does not stop your line.' },
];

export default function SuppliersPage() {
  /* The authorized partner leads the page rather than sitting as one tile among
     five. Split from the data instead of hardcoding a name, so the page follows
     the appointment if it ever changes. */
  const featured = suppliers.find((s) => s.isAuthorized);
  const others = suppliers.filter((s) => !s.isAuthorized);

  return (
    <>
      <section className="sp-hero">
        <div className="container">
          <span className="sp-overline">Supply Partners</span>
          <h1>Where the material actually comes from.</h1>
          <p className="sp-lede">
            Every grade we sell is traceable to the producer that made it. These
            are the mills behind our stock.
          </p>
        </div>
      </section>

      {featured ? (
        <section className="sp-featured">
          <div className="container">
            <div className="sp-plate" data-reveal="lift">
              <span className="sp-badge">
                <ShieldCheck size={16} strokeWidth={2.25} aria-hidden="true" />
                {featured.badge || 'Authorized Distributor'}
              </span>
              <h2>{featured.name}</h2>
              <p>{featured.description}</p>

              <div className="sp-plate-grades">
                <h3>Grades supplied</h3>
                <ul role="list">
                  {/* Read from the data. The previous version hardcoded
                      "Polyethylene (PE)" and "PVC" here, neither of which this
                      company lists as a product anywhere else on the site. */}
                  {featured.products.map((product) => (
                    <li key={product}>{product}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="sp-network">
        <div className="container">
          <div className="sp-head" data-reveal-group>
            <span className="sp-eyebrow" data-reveal="fade">The Network</span>
            <h2 data-reveal="text">Who else we buy from</h2>
          </div>

          <ul className="sp-grid" role="list" data-reveal-group>
            {/* Keyed on name, not id: the last row in suppliers.js has no id
                field at all, so key={supplier.id} was undefined for it and React
                could not tell that row from a sibling across a re-render. */}
            {others.map((supplier) => (
              <li className="sp-card" key={supplier.name} data-reveal>
                <h3>{supplier.name}</h3>
                <p>{supplier.description}</p>
                <ul className="sp-tags" role="list">
                  {supplier.products.map((product) => (
                    <li key={product}>{product}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sp-benefits">
        <div className="container">
          <div className="sp-head" data-reveal-group>
            <span className="sp-eyebrow" data-reveal="fade">What This Means For You</span>
            <h2 data-reveal="text">Buying direct, four ways it shows up</h2>
          </div>

          <div className="sp-benefit-grid" data-reveal-group>
            {BENEFITS.map(({ Icon, title, body }) => (
              <article className="sp-benefit" key={title} data-reveal>
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-cta">
        <div className="container">
          <h2>Partner with a supplier who names their source</h2>
          <p>
            Tell us the grade and the volume. We will confirm the producer, the
            price and the lead time.
          </p>
          <div className="sp-cta-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Contact Us
            </Link>
            <Link href="/products" className="btn btn--ghost btn--large">
              View all grades
            </Link>
          </div>
        </div>
      </section>

      {/* Plain <style>, deliberately: this is a Server Component and styled-jsx
          is a client-only runtime. The tag is global while the page is mounted,
          so every selector is prefixed sp-. The previous version styled a bare
          "section" and a bare ".tag", both of which reached every component
          rendered alongside this page. */}
      <style>{`
        .sp-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .sp-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .sp-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          max-width: 20ch;
          margin: 0 0 var(--space-lg);
        }
        .sp-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
          max-width: 58ch;
          margin: 0;
        }

        .sp-head { margin-bottom: var(--space-2xl); }
        .sp-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .sp-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
        }

        /* ---- Featured ---- */
        .sp-featured { padding: var(--space-3xl) 0 0; background: var(--white); }
        .sp-plate {
          padding: var(--space-2xl);
          background: var(--navy);
          border-radius: var(--radius-lg);
          color: rgba(255,255,255,0.78);
        }
        .sp-badge {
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
        .sp-badge svg { color: var(--azure); }
        .sp-plate h2 {
          font-size: clamp(1.5rem, 2.6vw, 2rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .sp-plate > p {
          margin: 0 0 var(--space-xl);
          font-size: 1rem;
          line-height: 1.7;
          max-width: 64ch;
        }
        .sp-plate-grades h3 {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          color: rgba(255,255,255,0.55);
          margin: 0 0 var(--space-md);
        }
        .sp-plate-grades ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }
        .sp-plate-grades li {
          padding: 0.375rem 0.75rem;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: var(--radius);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--white);
        }

        /* ---- Network ---- */
        .sp-network { padding: var(--space-3xl) 0; background: var(--white); }
        .sp-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-lg);
        }
        .sp-card {
          padding: var(--space-xl);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          transition: border-color var(--dur) var(--ease), transform var(--dur) var(--ease);
        }
        .sp-card:hover {
          border-color: rgba(11, 111, 191, 0.4);
          transform: translateY(-2px);
        }
        .sp-card h3 {
          font-size: 1.125rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .sp-card p {
          font-size: 0.9375rem;
          line-height: 1.6;
          color: var(--graphite);
          margin: 0 0 var(--space-md);
        }
        .sp-tags {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }
        .sp-tags li {
          padding: 0.3125rem 0.625rem;
          border-radius: 3px;
          background: var(--azure-light);
          color: var(--azure-dark);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        /* ---- Benefits ---- */
        .sp-benefits {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
        }
        .sp-benefit-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }
        .sp-benefit {
          padding-top: var(--space-lg);
          border-top: 2px solid var(--navy);
        }
        .sp-benefit svg { color: var(--azure); margin-bottom: var(--space-md); }
        .sp-benefit h3 {
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .sp-benefit p {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--graphite);
          margin: 0;
        }

        /* ---- CTA ---- */
        .sp-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .sp-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .sp-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
        }
        .sp-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 1000px) {
          .sp-benefit-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 700px) {
          .sp-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
          .sp-benefit-grid { grid-template-columns: 1fr; }
          .sp-cta-actions { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
