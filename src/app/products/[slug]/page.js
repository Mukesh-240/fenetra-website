import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { Check, ArrowRight, ArrowLeft, FileText } from 'lucide-react';

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find(p => p.slug === slug);
  return {
    title: product ? `${product.name} - ${product.fullName} | Fenetra Industries` : 'Product Not Found',
    description: product?.shortDesc || 'Product details',
  };
}

/* The four figures published on the list page, in the same order, so a buyer
   who compared grades there finds them in the same sequence here. Material
   type follows as the fifth row because it qualifies all four.

   No test-method column. ASTM D1238/D792/D648/D638 are the usual methods for
   these properties, but whether Fenetra's datasheets cite ASTM or the ISO
   equivalents is not recorded anywhere in this repo — and a method printed
   beside a figure is a claim a buyer can rely on. It goes in once the client
   confirms it, not before. */
const SPEC_ROWS = [
  ['Melt Flow Index', 'mfi'],
  ['Density', 'density'],
  ['Heat Deflection Temp', 'hdt'],
  ['Tensile Strength', 'tensile'],
];

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = products.find(p => p.slug === slug);

  if (!product) {
    notFound();
  }

  /* A detail page with no way onward is a dead end — the buyer either converts
     or leaves. Three sibling grades keep the catalogue reachable. */
  const related = products.filter(p => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="pd-hero">
        <div className="container">
          <nav className="pd-crumbs" aria-label="Breadcrumb">
            <Link href="/products" className="pd-crumb-back">
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
              All grades
            </Link>
            <span className="pd-crumb-current">{product.name}</span>
          </nav>

          <div className="pd-hero-grid">
            <div className="pd-hero-copy">
              {/* Mono azure, no rule around it. The bordered amber pill this
                  replaced broke the one hard brand rule on this site: amber is
                  the CTA colour and nothing else. */}
              <span className="pd-overline">
                {product.type} grade · {product.primaryUse}
              </span>

              <h1>{product.name}</h1>
              <p className="pd-fullname">{product.fullName}</p>
              <p className="pd-lede">{product.shortDesc}</p>

              <ul className="pd-props" role="list">
                {product.properties.map(prop => (
                  <li key={prop}>{prop}</li>
                ))}
              </ul>

              <div className="pd-actions">
                <Link href={`/contact?product=${product.slug}`} className="btn btn--amber btn--large">
                  Request a Quote
                </Link>
                <a
                  href="/Fenetra-Industries-Brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--large"
                >
                  <FileText size={17} strokeWidth={2} aria-hidden="true" />
                  Download Datasheet
                </a>
              </div>
            </div>

            {/* Same treatment as the list rows: the shot sits on navy-deep,
                which is the ground the photography was taken on, so any
                letterboxing blends instead of showing a grey band. */}
            <div className="pd-shot">
              <Image
                src={product.image}
                alt={`${product.fullName} granules`}
                width={900}
                height={900}
                sizes="(max-width: 900px) 100vw, 520px"
                className="pd-shot-img"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pd-specs">
        <div className="container">
          <div className="pd-section-head" data-reveal-group>
            <span className="pd-eyebrow" data-reveal="fade">Technical Data</span>
            <h2 data-reveal="text">Every figure published</h2>
          </div>

          {/* No data-reveal on the table. Specification figures are the reason
              a buyer is on this page; gating them behind an IntersectionObserver
              means anything that stops the observer firing leaves the numbers
              hidden rather than merely un-animated. */}
          <div className="pd-table" data-reveal="lift">
            <div className="pd-table-head">
              <span>Property</span>
              <span>Typical value</span>
            </div>

            {SPEC_ROWS.map(([label, key]) => (
              <div className="pd-table-row" key={key}>
                <span className="pd-prop">{label}</span>
                <span className="pd-value">{product[key]}</span>
              </div>
            ))}

            <div className="pd-table-row">
              <span className="pd-prop">Material type</span>
              <span className="pd-value">{product.type}</span>
            </div>

            <p className="pd-disclaimer">
              Typical values, not a guarantee of performance. Request the batch
              datasheet for the figures that apply to your consignment.
            </p>
          </div>
        </div>
      </section>

      <section className="pd-detail">
        <div className="container">
          <div className="pd-detail-grid">
            <div className="pd-desc" data-reveal="left">
              <h2>About this grade</h2>
              {product.description.split('\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              <h3>Sourced from</h3>
              <ul className="pd-suppliers" role="list">
                {product.suppliers.map(supplier => (
                  <li key={supplier}>{supplier}</li>
                ))}
              </ul>
            </div>

            <aside className="pd-aside" data-reveal="right">
              <h2>Applications</h2>
              <ul className="pd-apps" role="list">
                {product.applications.map(app => (
                  <li key={app}>
                    <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>

              <h3>Industries served</h3>
              <ul className="pd-inds" role="list">
                {product.industries.map(ind => (
                  <li key={ind}>{ind}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="pd-related">
        <div className="container">
          <div className="pd-section-head" data-reveal-group>
            <span className="pd-eyebrow" data-reveal="fade">Also Available</span>
            <h2 data-reveal="text">Other grades in the range</h2>
          </div>

          <ul className="pd-related-grid" role="list" data-reveal-group>
            {related.map(p => (
              <li key={p.slug} data-reveal>
                <Link href={`/products/${p.slug}`} className="pd-card">
                  <span className="pd-card-shot">
                    <Image
                      src={p.image}
                      alt=""
                      width={520}
                      height={520}
                      sizes="(max-width: 900px) 100vw, 360px"
                      className="pd-card-img"
                    />
                  </span>
                  <span className="pd-card-body">
                    <span className="pd-card-name">{p.name}</span>
                    <span className="pd-card-full">{p.fullName}</span>
                    <span className="pd-card-go">
                      View specification
                      <ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pd-cta">
        <div className="container">
          <h2 data-reveal="text">Ready to order {product.name}?</h2>
          <p>
            Tell us your volume and processing conditions. Technical sales will
            confirm current pricing, lead time and batch availability.
          </p>
          <Link href={`/contact?product=${product.slug}`} className="btn btn--amber btn--large">
            Request a Quote
          </Link>
        </div>
      </section>

      {/* Plain <style>, deliberately: this is a Server Component and styled-jsx
          is a client-only runtime. The tag is global while the page is mounted,
          so every selector below is prefixed pd- to keep it page-specific. The
          previous version redefined bare .container, .tag, .mono and .spec-row,
          which leaked onto every component rendered alongside it. */}
      <style>{`
        /* ---- Hero ---- */
        .pd-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-2xl) 0 var(--space-3xl);
        }

        .pd-crumbs {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: var(--space-2xl);
        }
        .pd-crumb-back {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: rgba(255,255,255,0.65);
          transition: color var(--dur-fast) var(--ease);
        }
        .pd-crumb-back:hover { color: var(--white); }
        .pd-crumb-current { color: var(--azure); }

        .pd-hero-grid {
          display: grid;
          grid-template-columns: 1fr 480px;
          gap: var(--space-3xl);
          align-items: center;
        }

        .pd-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }

        .pd-hero h1 {
          font-size: clamp(2.5rem, 5vw, 3.75rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: var(--white);
          margin: 0 0 0.35rem;
        }
        .pd-fullname {
          font-size: clamp(1.0625rem, 1.7vw, 1.375rem);
          font-weight: 400;
          color: rgba(255,255,255,0.62);
          margin: 0 0 var(--space-lg);
        }
        .pd-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.78);
          max-width: 54ch;
          margin: 0 0 var(--space-xl);
        }

        /* Properties are claims, so they read as plain marks on a rule rather
           than as pill-shaped buttons that invite a click they cannot take. */
        .pd-props {
          list-style: none;
          margin: 0 0 var(--space-xl);
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm) var(--space-lg);
        }
        .pd-props li {
          position: relative;
          padding-left: 0.95rem;
          font-size: 0.875rem;
          color: rgba(255,255,255,0.72);
        }
        .pd-props li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.52em;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--azure);
        }

        .pd-actions {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        .pd-shot {
          position: relative;
          aspect-ratio: 4 / 3;
          background: var(--navy-deep);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .pd-shot-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* ---- Section heads ---- */
        .pd-section-head { margin-bottom: var(--space-2xl); }
        .pd-eyebrow {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .pd-section-head h2 {
          font-size: clamp(1.5rem, 2.6vw, 2.125rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin: 0;
          max-width: 24ch;
        }

        /* ---- Spec table ----
           A ledger, not a card: hairline rules, mono figures, tabular numerals
           so the digits line up column-wise down the page. */
        .pd-specs {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
        }
        .pd-table {
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .pd-table-head,
        .pd-table-row {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: var(--space-md);
          align-items: center;
          padding: var(--space-md) var(--space-xl);
        }
        .pd-table-head {
          background: var(--offwhite);
          border-bottom: 1px solid var(--coolgrey);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--grey-500);
        }
        .pd-table-row { border-bottom: 1px solid var(--coolgrey); }
        .pd-prop {
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--navy);
        }
        .pd-value {
          font-family: var(--font-mono);
          font-size: 0.9375rem;
          color: var(--navy);
          font-variant-numeric: tabular-nums;
        }
        .pd-disclaimer {
          margin: 0;
          padding: var(--space-md) var(--space-xl);
          background: var(--offwhite);
          font-size: 0.8125rem;
          line-height: 1.5;
          color: var(--grey-500);
        }

        /* ---- Description + applications ---- */
        .pd-detail {
          padding: var(--space-3xl) 0;
          background: var(--white);
        }
        .pd-detail-grid {
          display: grid;
          grid-template-columns: 1.7fr 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }
        .pd-desc h2,
        .pd-aside h2 {
          font-size: 1.375rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
          margin: 0 0 var(--space-lg);
        }
        .pd-desc h3,
        .pd-aside h3 {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--grey-500);
          font-weight: 500;
          margin: var(--space-2xl) 0 var(--space-md);
        }
        .pd-desc p {
          font-size: 1.0625rem;
          line-height: 1.75;
          color: var(--graphite);
          margin: 0 0 var(--space-md);
        }
        .pd-suppliers {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }
        .pd-suppliers li {
          padding: 0.375rem 0.75rem;
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--graphite);
        }

        .pd-aside {
          padding: var(--space-xl);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
        }
        .pd-apps {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.75rem;
        }
        .pd-apps li {
          display: flex;
          align-items: flex-start;
          gap: 0.625rem;
          font-size: 0.9375rem;
          line-height: 1.5;
          color: var(--graphite);
        }
        .pd-apps svg {
          color: var(--azure);
          flex-shrink: 0;
          margin-top: 3px;
        }
        .pd-inds {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }
        .pd-inds li {
          padding: 0.3125rem 0.625rem;
          border-radius: 3px;
          background: var(--azure-light);
          color: var(--azure-dark);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        /* ---- Related ---- */
        .pd-related {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          border-top: 1px solid var(--coolgrey);
        }
        .pd-related-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .pd-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition:
            border-color var(--dur) var(--ease),
            box-shadow var(--dur) var(--ease),
            transform var(--dur) var(--ease);
        }
        .pd-card:hover {
          border-color: rgba(11, 111, 191, 0.4);
          box-shadow: 0 18px 40px rgba(10, 42, 78, 0.09);
          transform: translateY(-2px);
        }
        .pd-card-shot {
          display: block;
          aspect-ratio: 16 / 10;
          background: var(--navy-deep);
          overflow: hidden;
        }
        .pd-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform var(--dur-slow) var(--ease);
        }
        .pd-card:hover .pd-card-img { transform: scale(1.04); }
        .pd-card-body {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: var(--space-lg);
        }
        .pd-card-name {
          font-size: 1.125rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
        }
        .pd-card-full {
          font-size: 0.8125rem;
          color: var(--grey-500);
          line-height: 1.4;
        }
        .pd-card-go {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          margin-top: var(--space-md);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--azure);
        }
        .pd-card-go svg { transition: transform var(--dur) var(--ease); }
        .pd-card:hover .pd-card-go svg { transform: translateX(4px); }

        /* ---- Closing ---- */
        .pd-cta {
          padding: var(--section-y) 0;
          background: var(--navy);
          color: var(--white);
          text-align: center;
        }
        .pd-cta h2 {
          font-size: clamp(1.625rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--white);
          margin: 0 0 var(--space-md);
        }
        .pd-cta p {
          max-width: 56ch;
          margin: 0 auto var(--space-xl);
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
        }

        @media (max-width: 1000px) {
          .pd-hero-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .pd-shot { order: -1; aspect-ratio: 16 / 9; }
          .pd-detail-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .pd-related-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 700px) {
          .pd-related-grid { grid-template-columns: 1fr; }
          .pd-table-head,
          .pd-table-row {
            grid-template-columns: 1fr auto;
            padding: var(--space-md) var(--space-lg);
          }
          .pd-disclaimer { padding: var(--space-md) var(--space-lg); }
          .pd-actions .btn { width: 100%; }
        }
      `}</style>
    </>
  );
}
