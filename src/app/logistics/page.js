import Link from 'next/link';
import { Thermometer, Truck, Clock, PackageCheck, Warehouse, ClipboardCheck } from 'lucide-react';

export const metadata = {
  title: 'Logistics & Delivery | Fenetra Industries',
  description:
    'Climate-controlled storage, an own transport fleet and scheduled dispatch from two branches in Sriperumbudur — how Fenetra Industries gets polymer to your line.',
};

const CAPABILITIES = [
  {
    Icon: Warehouse,
    title: 'Two branches, one stock position',
    body: 'Headquarters on the Chennai–Bangalore highway and a warehouse at Mannur, both in Sriperumbudur. An order is filled from whichever site holds the material rather than waiting on a transfer between them.',
  },
  {
    Icon: Thermometer,
    title: 'Climate-controlled storage',
    body: 'Polymer granules take up moisture from the air they sit in, and moisture is the most common cause of splay, voids and lost impact strength at the machine. Controlled storage protects the property band you were quoted between our door and your hopper.',
  },
  {
    Icon: Truck,
    title: 'Own transport fleet',
    body: 'Our own vehicles, not a third-party booking. A dispatch date does not depend on somebody else having capacity that week, and a part-load does not sit waiting for a full truck to justify the trip.',
  },
  {
    Icon: Clock,
    title: 'Scheduled against your calendar',
    body: 'Delivery planned around your production run rather than our dispatch convenience. A consignment that arrives late stops a line; one that arrives too early ties up your floor space and your working capital.',
  },
];

/* Generic industry practice, not a company-specific claim: what any competent
   polymer buyer should check on arrival, whoever supplied the material. */
const GOODS_IN = [
  {
    step: '01',
    title: 'Check the documentation first',
    body: 'Match the grade name and batch reference on the paperwork against what you ordered before anything is opened. A mis-picked grade is cheapest to resolve while it is still on the vehicle.',
  },
  {
    step: '02',
    title: 'Inspect the packaging',
    body: 'Look for torn bags, water staining and split pallet wrap. Damaged packaging means possible contamination and moisture ingress, both of which surface later as scrap rather than immediately as a delivery problem.',
  },
  {
    step: '03',
    title: 'Segregate before storing',
    body: 'Keep virgin and reprocessed stock physically apart, and keep grades apart from each other. Cross-contamination is almost always a storage-yard problem rather than a supplier problem.',
  },
  {
    step: '04',
    title: 'Store off the floor, out of the sun',
    body: 'Pallets, not bare concrete, and away from direct sunlight and heat sources. Concrete floors pass moisture upward; UV degrades polymer over long storage periods.',
  },
  {
    step: '05',
    title: 'Rotate stock first-in, first-out',
    body: 'Material has a practical shelf life even when stored well. Running the oldest stock first stops a forgotten pallet becoming a batch of parts nobody can account for.',
  },
  {
    step: '06',
    title: 'Dry before moulding where the grade needs it',
    body: 'Polypropylene is largely forgiving. ABS and polycarbonate are not — both are hygroscopic and need drying to the resin producer’s published figures before they reach the screw.',
  },
];

export default function LogisticsPage() {
  return (
    <>
      <section className="lg-hero">
        <div className="container">
          <span className="lg-overline">Logistics &amp; Delivery</span>
          <h1>A late consignment stops a line.</h1>
          <p className="lg-lede">
            Getting the specification right is half the job. The other half is
            the material arriving on the day you planned for it, in the
            condition it left in.
          </p>
        </div>
      </section>

      <section className="lg-caps">
        <div className="container">
          <div className="lg-head" data-reveal-group>
            <span className="lg-eyebrow" data-reveal="fade">What We Run</span>
            <h2 data-reveal="text">Storage, fleet and dispatch</h2>
          </div>

          <div className="lg-cap-grid" data-reveal-group>
            {CAPABILITIES.map(({ Icon, title, body }) => (
              <article className="lg-cap" key={title} data-reveal>
                <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lg-why">
        <div className="container">
          <div className="lg-why-grid">
            <div className="lg-why-copy" data-reveal="left">
              <span className="lg-eyebrow">Why Storage Matters</span>
              <h2>Moisture is the expensive one</h2>
              <p>
                Most polymer problems that surface at the machine were created
                somewhere in storage or transport, not at the mill. Granules sit
                in whatever air surrounds them, and the water they take up does
                not announce itself &mdash; it appears as splay on the part
                surface, as voids in thick sections, or as impact strength that
                quietly falls short of the datasheet.
              </p>
              <p>
                None of that shows up on a goods-in inspection. It shows up as
                scrap, three weeks later, on a run nobody can explain. Which is
                why the storage conditions between the mill and your hopper
                deserve as much attention as the grade selection itself.
              </p>
            </div>

            <aside className="lg-checklist" data-reveal="right">
              <h3>
                <ClipboardCheck size={18} strokeWidth={2} aria-hidden="true" />
                Ask any supplier
              </h3>
              <ul role="list">
                <li>How is stock stored between delivery and dispatch?</li>
                <li>Are virgin and reprocessed streams physically segregated?</li>
                <li>Is the batch reference traceable back to the producer?</li>
                <li>Who owns the vehicle, and what happens if it is unavailable?</li>
                <li>What is the actual lead time, not the best-case one?</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="lg-goodsin">
        <div className="container">
          <div className="lg-head" data-reveal-group>
            <span className="lg-eyebrow" data-reveal="fade">Goods-In Guide</span>
            <h2 data-reveal="text">Six checks worth doing on arrival</h2>
          </div>

          <ol className="lg-steps" data-reveal-group>
            {GOODS_IN.map(({ step, title, body }) => (
              <li key={step} data-reveal>
                <span className="lg-step">{step}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="lg-caveat">
            <PackageCheck size={17} strokeWidth={2} aria-hidden="true" />
            General good practice for handling polymer granules, applicable
            whoever supplied them. Follow your own quality procedures and the
            resin producer&rsquo;s published handling figures wherever they
            differ.
          </p>
        </div>
      </section>

      <section className="lg-cta">
        <div className="container">
          <h2>Tell us your production schedule</h2>
          <p>
            Give us the grade, the volume and the dates you are working to, and
            we will confirm what we can hold and when it can move.
          </p>
          <div className="lg-cta-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Discuss a Schedule
            </Link>
            <Link href="/locations" className="btn btn--ghost btn--large">
              See our locations
            </Link>
          </div>
        </div>
      </section>

      {/* Plain <style>: Server Component. Every selector prefixed lg-. */}
      <style>{`
        .lg-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .lg-overline, .lg-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .lg-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          max-width: 18ch;
          margin: 0 0 var(--space-lg);
        }
        .lg-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
          max-width: 58ch;
          margin: 0;
        }

        .lg-head { margin-bottom: var(--space-2xl); }
        .lg-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
        }

        /* ---- Capabilities ---- */
        .lg-caps { padding: var(--space-3xl) 0; background: var(--white); }
        .lg-cap-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-lg);
        }
        .lg-cap {
          padding: var(--space-xl);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          transition: border-color var(--dur) var(--ease), transform var(--dur) var(--ease);
        }
        .lg-cap:hover {
          border-color: rgba(11, 111, 191, 0.4);
          transform: translateY(-2px);
        }
        .lg-cap svg { color: var(--azure); margin-bottom: var(--space-md); }
        .lg-cap h3 {
          font-size: 1.0625rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .lg-cap p {
          font-size: 0.9375rem;
          line-height: 1.65;
          color: var(--graphite);
          margin: 0;
        }

        /* ---- Why ---- */
        .lg-why {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
        }
        .lg-why-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }
        .lg-why-copy h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0 0 var(--space-lg);
          max-width: 18ch;
        }
        .lg-why-copy p {
          font-size: 1.0625rem;
          line-height: 1.75;
          color: var(--graphite);
          margin: 0 0 var(--space-md);
          max-width: 62ch;
        }
        .lg-checklist {
          padding: var(--space-xl);
          background: var(--navy);
          border-radius: var(--radius-lg);
          color: rgba(255,255,255,0.78);
        }
        .lg-checklist h3 {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--white);
          margin: 0 0 var(--space-lg);
        }
        .lg-checklist h3 svg { color: var(--azure); }
        .lg-checklist ul { list-style: none; margin: 0; padding: 0; }
        .lg-checklist li {
          padding: var(--space-md) 0;
          border-bottom: 1px solid rgba(255,255,255,0.12);
          font-size: 0.9375rem;
          line-height: 1.5;
        }
        .lg-checklist li:last-child { border-bottom: none; }

        /* ---- Goods in ---- */
        .lg-goodsin { padding: var(--space-3xl) 0; background: var(--white); }
        .lg-steps {
          list-style: none;
          margin: 0;
          padding: 0;
          max-width: 860px;
          border-top: 1px solid var(--coolgrey);
        }
        .lg-steps li {
          display: grid;
          grid-template-columns: 72px 1fr;
          gap: var(--space-lg);
          padding: var(--space-lg) 0;
          border-bottom: 1px solid var(--coolgrey);
        }
        .lg-step {
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          letter-spacing: 0.1em;
          color: var(--azure);
          padding-top: 0.15rem;
        }
        .lg-steps h3 {
          font-size: 1.0625rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 0.375rem;
        }
        .lg-steps p {
          margin: 0;
          font-size: 1rem;
          line-height: 1.7;
          color: var(--graphite);
        }
        .lg-caveat {
          display: flex;
          align-items: flex-start;
          gap: 0.625rem;
          max-width: 860px;
          margin: var(--space-xl) 0 0;
          padding-left: var(--space-lg);
          border-left: 3px solid var(--azure);
          font-size: 0.9375rem;
          line-height: 1.65;
          color: var(--grey-600);
        }
        .lg-caveat svg { color: var(--azure); flex-shrink: 0; margin-top: 3px; }

        /* ---- CTA ---- */
        .lg-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .lg-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .lg-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
        }
        .lg-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 1000px) {
          .lg-cap-grid { grid-template-columns: 1fr; }
          .lg-why-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
        }
        @media (max-width: 560px) {
          .lg-steps li { grid-template-columns: 1fr; gap: 0.375rem; }
          .lg-cta-actions { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
