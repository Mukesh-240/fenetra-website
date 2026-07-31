import Link from 'next/link';
import Image from 'next/image';
import { Recycle, Scale, Leaf, TriangleAlert, ArrowRight } from 'lucide-react';
import { products } from '@/data/products';

export const metadata = {
  title: 'Reprocessed PPCP | Fenetra Industries',
  description:
    'In-house reprocessed polypropylene copolymer — how it differs from virgin, where it belongs, and where virgin material is still the right answer.',
};

/* Generic materials behaviour, not a claim about our line: this is what
   reprocessing does to any polypropylene copolymer. */
const WHAT_CHANGES = [
  {
    Icon: Scale,
    title: 'The property band widens',
    body: 'Reprocessed feedstock comes from more than one original batch, so figures land in a range rather than on a point. That is fine where the part has margin, and wrong where it is holding a tolerance.',
  },
  {
    Icon: Recycle,
    title: 'Chain length shortens slightly',
    body: 'Every heat history a polymer passes through shortens its molecular chains a little. In practice that shows as a small drop in impact strength and a melt that flows a little more freely than the virgin equivalent.',
  },
  {
    Icon: Leaf,
    title: 'The carbon cost falls sharply',
    body: 'Reprocessing an existing polymer avoids the energy and feedstock of making a new one. For any part where the wider property band is acceptable, that is a genuine reduction rather than an offset.',
  },
];

const HONEST_FIT = {
  yes: [
    'Storage bins, crates and returnable packaging',
    'Plumbing and irrigation fittings',
    'Agricultural and construction components',
    'Non-food industrial packaging',
    'Internal, non-visible structural parts',
  ],
  no: [
    'Food-contact and medical applications',
    'Parts holding a tight dimensional tolerance',
    'Cosmetic, high-gloss visible surfaces',
    'Safety-critical or load-bearing structures',
    'Anything needing full batch traceability to a virgin mill',
  ],
};

export default function ReprocessingPage() {
  const grade = products.find((p) => p.slug === 'rp-ppcp');

  return (
    <>
      <section className="rp-hero">
        <div className="container">
          <div className="rp-hero-grid">
            <div>
              <span className="rp-overline">Reprocessed PPCP</span>
              <h1>Recycled, and honest about where it belongs.</h1>
              <p className="rp-lede">
                We reprocess polypropylene copolymer in-house. It costs less
                than virgin and carries a real environmental saving &mdash; and
                there are jobs it should not go near. This page covers both.
              </p>
              <div className="rp-hero-actions">
                <Link href="/contact" className="btn btn--amber btn--large">
                  Request a Sample
                </Link>
                {grade ? (
                  <Link href={`/products/${grade.slug}`} className="btn btn--ghost btn--large">
                    View specification
                  </Link>
                ) : null}
              </div>
            </div>

            {grade ? (
              <div className="rp-shot">
                <Image
                  src={grade.image}
                  alt="Reprocessed polypropylene copolymer granules"
                  width={900}
                  height={900}
                  sizes="(max-width: 1000px) 100vw, 440px"
                  className="rp-shot-img"
                  priority
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="rp-changes">
        <div className="container">
          <div className="rp-head" data-reveal-group>
            <span className="rp-eyebrow" data-reveal="fade">The Material</span>
            <h2 data-reveal="text">What reprocessing actually changes</h2>
          </div>

          <div className="rp-change-grid" data-reveal-group>
            {WHAT_CHANGES.map(({ Icon, title, body }) => (
              <article className="rp-change" key={title} data-reveal>
                <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rp-fit">
        <div className="container">
          <div className="rp-head" data-reveal-group>
            <span className="rp-eyebrow" data-reveal="fade">Where It Fits</span>
            <h2 data-reveal="text">Two lists, and the second matters more</h2>
          </div>

          <div className="rp-fit-grid">
            <div className="rp-col rp-col--yes" data-reveal="left">
              <h3>Good fit</h3>
              <ul role="list">
                {HONEST_FIT.yes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* A supplier that publishes only the first list is selling, not
                advising. The second is what stops a buyer specifying this into
                a part it will fail in. */}
            <div className="rp-col rp-col--no" data-reveal="right">
              <h3>
                <TriangleAlert size={17} strokeWidth={2} aria-hidden="true" />
                Specify virgin instead
              </h3>
              <ul role="list">
                {HONEST_FIT.no.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {grade ? (
        <section className="rp-specs">
          <div className="container">
            <div className="rp-spec-plate" data-reveal="lift">
              <div className="rp-spec-copy">
                <span className="rp-eyebrow rp-eyebrow--light">Published Figures</span>
                <h2>{grade.name}</h2>
                <p>{grade.fullName}</p>
                <Link href={`/products/${grade.slug}`} className="rp-spec-link">
                  Full specification
                  <ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" />
                </Link>
              </div>

              <dl className="rp-spec-figures">
                <div><dt>MFI</dt><dd>{grade.mfi}</dd></div>
                <div><dt>Density</dt><dd>{grade.density}</dd></div>
                <div><dt>HDT</dt><dd>{grade.hdt}</dd></div>
                <div><dt>Tensile</dt><dd>{grade.tensile}</dd></div>
              </dl>
            </div>

            <p className="rp-note">
              Typical values, not a guarantee of performance. Reprocessed grades
              carry a wider band than virgin by nature &mdash; request the batch
              datasheet for the consignment you would actually receive.
            </p>
          </div>
        </section>
      ) : null}

      <section className="rp-circular">
        <div className="container">
          <div className="rp-circ-grid">
            <div data-reveal="left">
              <span className="rp-eyebrow">Circular Economy</span>
              <h2>Why we run this line at all</h2>
              <p>
                Polypropylene is one of the most recyclable polymers in common
                use, and one of the most commonly landfilled. The gap between
                those two facts is largely a question of whether anyone has
                built the capacity to process it back into something usable.
              </p>
              <p>
                Reprocessing in-house rather than buying recycled stock on the
                open market means we control the input, so we know what went
                into the batch we are selling you. It also means the material
                never leaves our quality process &mdash; the same MFI and
                moisture checks apply to reprocessed as to virgin.
              </p>
              <Link href="/quality" className="rp-link">
                How every consignment is checked &rarr;
              </Link>
            </div>

            <blockquote data-reveal="right">
              To become a trusted and sustainable leader in the polymer industry
              by delivering high-quality recycled PPCP materials and reliable
              polymer solutions, creating value for customers while contributing
              to a greener future.
              <cite>Fenetra Industries &mdash; Vision</cite>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="rp-cta">
        <div className="container">
          <h2>Send us the part, not just the grade</h2>
          <p>
            Tell us what it does and what it has to survive. If reprocessed
            suits it we will say so, and if it does not we will tell you that
            too.
          </p>
          <div className="rp-cta-actions">
            <Link href="/contact" className="btn btn--amber btn--large">
              Talk to Technical Sales
            </Link>
            <Link href="/compare" className="btn btn--ghost btn--large">
              Compare all grades
            </Link>
          </div>
        </div>
      </section>

      {/* Plain <style>: Server Component. Every selector prefixed rp-. */}
      <style>{`
        .rp-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .rp-hero-grid {
          display: grid;
          grid-template-columns: 1fr 440px;
          gap: var(--space-3xl);
          align-items: center;
        }
        .rp-overline, .rp-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .rp-hero h1 {
          font-size: clamp(2rem, 4vw, 2.875rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          max-width: 18ch;
          margin: 0 0 var(--space-lg);
        }
        .rp-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
          max-width: 56ch;
          margin: 0 0 var(--space-xl);
        }
        .rp-hero-actions { display: flex; gap: var(--space-md); flex-wrap: wrap; }
        .rp-shot {
          aspect-ratio: 4 / 3;
          background: var(--navy-deep);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .rp-shot-img { width: 100%; height: 100%; object-fit: cover; display: block; }

        .rp-head { margin-bottom: var(--space-2xl); }
        .rp-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
        }

        /* ---- Changes ---- */
        .rp-changes { padding: var(--space-3xl) 0; background: var(--white); }
        .rp-change-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .rp-change {
          padding: var(--space-xl);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
        }
        .rp-change svg { color: var(--azure); margin-bottom: var(--space-md); }
        .rp-change h3 {
          font-size: 1.0625rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--navy);
          margin: 0 0 0.5rem;
        }
        .rp-change p {
          font-size: 0.9375rem;
          line-height: 1.65;
          color: var(--graphite);
          margin: 0;
        }

        /* ---- Fit ---- */
        .rp-fit {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
        }
        .rp-fit-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
        }
        .rp-col {
          padding: var(--space-xl);
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
        }
        .rp-col--yes { border-left: 3px solid var(--azure); }
        /* Graphite, not red. A "do not use here" list is guidance, not an
           error state, and the palette has no red in it. */
        .rp-col--no { border-left: 3px solid var(--graphite); }
        .rp-col h3 {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--grey-500);
          margin: 0 0 var(--space-lg);
        }
        .rp-col--no h3 svg { color: var(--graphite); }
        .rp-col ul { list-style: none; margin: 0; padding: 0; }
        .rp-col li {
          padding: 0.625rem 0;
          border-bottom: 1px solid var(--coolgrey);
          font-size: 0.9375rem;
          line-height: 1.5;
          color: var(--graphite);
        }
        .rp-col li:last-child { border-bottom: none; }

        /* ---- Specs ---- */
        .rp-specs { padding: var(--space-3xl) 0; background: var(--white); }
        .rp-spec-plate {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: var(--space-2xl);
          align-items: center;
          padding: var(--space-2xl);
          background: var(--navy);
          border-radius: var(--radius-lg);
        }
        .rp-eyebrow--light { color: var(--azure); }
        .rp-spec-copy h2 {
          font-size: clamp(1.5rem, 2.6vw, 2rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 0.25rem;
        }
        .rp-spec-copy p {
          margin: 0 0 var(--space-lg);
          font-size: 0.9375rem;
          color: rgba(255,255,255,0.6);
        }
        .rp-spec-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--azure);
        }
        .rp-spec-figures {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-lg);
          margin: 0;
        }
        .rp-spec-figures dt {
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 0.25rem;
        }
        .rp-spec-figures dd {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.9375rem;
          color: var(--white);
          font-variant-numeric: tabular-nums;
        }
        .rp-note {
          margin: var(--space-lg) 0 0;
          font-size: 0.8125rem;
          line-height: 1.5;
          color: var(--grey-500);
          max-width: 70ch;
        }

        /* ---- Circular ---- */
        .rp-circular {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
        }
        .rp-circ-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }
        .rp-circular h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0 0 var(--space-lg);
          max-width: 20ch;
        }
        .rp-circular p {
          font-size: 1.0625rem;
          line-height: 1.75;
          color: var(--graphite);
          margin: 0 0 var(--space-md);
          max-width: 62ch;
        }
        .rp-link {
          display: inline-block;
          margin-top: var(--space-sm);
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--azure);
        }
        .rp-circular blockquote {
          margin: 0;
          padding-left: var(--space-lg);
          border-left: 3px solid var(--azure);
          font-size: 1.0625rem;
          line-height: 1.6;
          letter-spacing: -0.01em;
          color: var(--navy);
        }
        .rp-circular cite {
          display: block;
          margin-top: var(--space-md);
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-style: normal;
          color: var(--grey-500);
        }

        /* ---- CTA ---- */
        .rp-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .rp-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .rp-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
        }
        .rp-cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        @media (max-width: 1000px) {
          .rp-hero-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .rp-shot { order: -1; aspect-ratio: 16 / 9; }
          .rp-change-grid { grid-template-columns: 1fr; }
          .rp-fit-grid { grid-template-columns: 1fr; }
          .rp-spec-plate { grid-template-columns: 1fr; }
          .rp-circ-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
        }
        @media (max-width: 560px) {
          .rp-hero-actions, .rp-cta-actions { flex-direction: column; }
          .rp-spec-figures { grid-template-columns: 1fr; gap: var(--space-md); }
        }
      `}</style>
    </>
  );
}
