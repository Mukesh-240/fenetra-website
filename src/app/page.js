'use client';

import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { blogPosts } from '@/data/blog-posts';
import { industries } from '@/data/industries';
import { suppliers } from '@/data/suppliers';
import { RefreshCw, CircleDollarSign, FlaskConical, Truck } from 'lucide-react';
import Marquee from 'react-fast-marquee';
import Hero from '@/components/Hero';
import StatCounter from '@/components/StatCounter';

export default function Home() {
  return (
    <>
      <Hero />

      {/* SECTION 2: STATS STRIP
          Class is `stats-band`, not `stats-strip`: globals.css already defines
          `.stats-strip { display: grid; grid-template-columns: repeat(4,1fr) }`
          for a different markup shape, and that rule was landing on this
          <section>, squeezing its .container into a quarter-width grid cell. */}
      <section className="stats-band section--dark">
        <div className="container">
          <div className="stats-grid">
            <StatCounter value={15} suffix="+" label="Years Experience" index={0} />
            <StatCounter value={500} suffix="+" label="Industrial Clients" index={1} />
            <StatCounter value={5} suffix="+" label="Polymer Grades" index={2} />
            <StatCounter value={98} suffix="%" label="On-Time Delivery" index={3} />
          </div>
        </div>
      </section>

      {/* SECTION 3: WHO WE ARE */}
      <section className="who-we-are section--white">
        <div className="container">
          <div className="two-col">
            <div className="col-text">
              <div className="section-overline">WHO WE ARE</div>
              <h2>Leading Distributor of Virgin & Reprocessed Polymer Granules</h2>
              <p>
                Fenetra Industries is a trusted partner for manufacturing companies across India, providing high-quality polymer raw materials that power essential industries. We bridge the gap between global petrochemical giants and local manufacturers.
              </p>
              <div className="vision-mission">
                <div className="vm-block">
                  <h3>Our Vision</h3>
                  <p>To be India&rsquo;s most reliable and customer-centric polymer distribution network.</p>
                </div>
                <div className="vm-block">
                  <h3>Our Mission</h3>
                  <p>Delivering consistent quality, competitive pricing, and unparalleled technical support to empower manufacturers.</p>
                </div>
              </div>
              <Link href="/about" className="link-arrow">Learn More &rarr;</Link>
            </div>
            <div className="col-image">
              <div className="image-wrapper rounded-corner">
                <Image src="/images/products/pp.webp" alt="Polymer Pellets" width={600} height={400} className="rounded-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PRODUCT RANGE */}
      <section className="product-range section--grey">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-overline">OUR PRODUCTS</div>
            <h2>Industrial-Grade Polymer Granules</h2>
          </div>
          <div className="product-marquee-container">
            <Marquee direction="right" pauseOnHover={true} speed={40} gradient={false}>
              {/* Duplicate the array to ensure a seamless loop without gaps */}
              {[...products.slice(0, 5), ...products.slice(0, 5)].map((product, idx) => (
                <div className="card product-card marquee-card" key={`${product.slug}-${idx}`}>
                  <div className="card-image-wrap">
                    <Image src={product.image} alt={product.name} width={400} height={250} className="card-image" />
                  </div>
                  <div className="card-content">
                    <h3>{product.name}</h3>
                    <p className="full-name">{product.fullName}</p>
                    <div className="tags">
                      {product.properties.slice(0, 2).map((prop, i) => (
                        <span key={i} className="tag">{prop}</span>
                      ))}
                    </div>
                    <div className="primary-use">Use: {product.primaryUse}</div>
                    <div className="card-actions">
                      <Link href={`/products/${product.slug}`} className="btn btn--outline btn--small">View Spec Sheet</Link>
                      <Link href={`/contact?product=${product.slug}`} className="btn btn--amber btn--small">Request Quote</Link>
                    </div>
                  </div>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY FENETRA */}
      <section className="why-fenetra section--white">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-overline">WHY CHOOSE US</div>
            <h2>The Fenetra Advantage</h2>
          </div>
          <div className="advantage-grid">
            <div className="advantage-card">
              <div className="icon-circle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cobalt)' }}><RefreshCw size={32} strokeWidth={1.5} /></div>
              <h3>Batch-to-Batch Uniformity</h3>
              <p>Consistent quality control ensures your manufacturing process remains stable and uninterrupted, reducing rejection rates.</p>
            </div>
            <div className="advantage-card">
              <div className="icon-circle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cobalt)' }}><CircleDollarSign size={32} strokeWidth={1.5} /></div>
              <h3>Competitive Wholesale Pricing</h3>
              <p>Direct sourcing from manufacturers allows us to provide the best market rates for premium polymer grades.</p>
            </div>
            <div className="advantage-card">
              <div className="icon-circle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cobalt)' }}><FlaskConical size={32} strokeWidth={1.5} /></div>
              <h3>Dedicated Technical Support</h3>
              <p>Our material experts help you select the exact grade and specifications needed for your specific moulding applications.</p>
            </div>
            <div className="advantage-card">
              <div className="icon-circle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cobalt)' }}><Truck size={32} strokeWidth={1.5} /></div>
              <h3>On-Time Delivery</h3>
              <p>With our own transport fleet and strategic warehousing, we guarantee prompt delivery to keep your production lines running.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SUPPLIER TRUST STRIP */}
      <section className="supplier-strip section--white">
        <div className="container">
          <div className="trust-header text-center">
            <div className="section-overline">TRUSTED BY INDIA&rsquo;S LEADING MANUFACTURERS</div>
            <h2>Our Supply Partners</h2>
          </div>
          <Marquee direction="left" pauseOnHover={true} speed={50} gradient={false} className="supplier-marquee">
            {[...suppliers, ...suppliers].map((sup, idx) => (
              /* The logo used to load from logo.clearbit.com at runtime and
                 was hidden on error — so a rate-limit or an outage silently
                 deleted the "Reliance authorized" proof, the single most
                 valuable claim on the site. It also leaked every visitor's IP
                 to a third party. Wordmark set in type until licensed marks
                 are hosted locally. */
              <div key={`${sup.name}-${idx}`} className="supplier-marquee-card">
                <div className="supplier-name">
                  {sup.name}
                  {sup.badge && <span className="supplier-badge">{sup.badge}</span>}
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </section>

      {/* SECTION 7: CLIENT TRUST STRIP */}
      <section className="client-strip section--white">
        <div className="container">
          <div className="trust-strip client-strip-inner">
            <div className="trust-strip__text">Alpha Industries</div>
            <div className="trust-strip__text">Aultra Polymers</div>
            <div className="trust-strip__text">Vikas Polymers</div>
            <div className="trust-strip__text highlight">+ OEM & Tier-1 Partners</div>
          </div>
        </div>
      </section>

      {/* SECTION 8: INDUSTRIES SERVED */}
      <section className="industries-served section--grey">
        <div className="container">
          <div className="section-header text-center">
            <div className="section-overline">INDUSTRIES WE SERVE</div>
            <h2>Powering India&rsquo;s Manufacturing</h2>
          </div>
          <div className="industry-grid">
            {industries.map((ind, i) => (
              <div className="industry-card" key={ind.slug} data-reveal style={{ '--i': i }}>
                {/* Was {ind.icon} — a 🚗 emoji. In an industrial B2B context
                    that is the loudest amateur signal on the page. industries.js
                    already carries a line-icon `svgIcon` for each entry; it is
                    static local data, never user input. */}
                <div
                  className="industry-icon"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: ind.svgIcon }}
                />
                <h3>{ind.name}</h3>
                <p>{ind.description}</p>
                <div className="recommended-grades">
                  <strong>Recommended:</strong>
                  <div className="tags">
                    {ind.grades.map(g => <span key={g} className="tag tag--small">{g}</span>)}
                  </div>
                </div>
                <Link href="/industries" className="link-arrow">Learn More &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: QUALITY TEASER */}
      <section className="quality-teaser section--white">
        <div className="container">
          <div className="two-col quality-col">
            <div className="col-text">
              <div className="iso-badge">ISO 9001:2015 CERTIFIED</div>
              <h2>Uncompromising Quality Standards</h2>
              <p>We understand that raw material consistency is critical to your product&rsquo;s success. Our rigorous quality assurance protocol guarantees:</p>
              <ul className="quality-list">
                <li>Strict MFI consistency across all batches</li>
                <li>Zero contamination guarantee for virgin grades</li>
                <li>Custom colour matching with precise delta-E tolerance</li>
                <li>Moisture and density verification prior to dispatch</li>
              </ul>
              <Link href="/quality" className="btn btn--outline mt-4">View Quality Standards</Link>
            </div>
            <div className="col-image">
              <div className="image-wrapper rounded-corner">
                <Image src="/images/quality/lab-equipment.webp" alt="Quality Lab Equipment" width={600} height={500} className="rounded-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BLOG PREVIEW */}
      <section className="blog-preview section--grey">
        <div className="container">
          <div className="section-header">
            <h2>Latest Insights</h2>
          </div>
          <div className="blog-grid">
            {blogPosts.slice(0, 3).map(post => (
              <div key={post.slug} className="blog-card">
                <div className="blog-date">{post.date}</div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="link-arrow">Read More →</Link>
              </div>
            ))}
        </div>
          </div>
      </section>

      {/* SECTION 11: CLOSING CTA BAND */}
      <section className="cta-band">
        <div className="container text-center">
          <h2>Ready to Source Premium Polymer Granules?</h2>
          <p className="cta-subtitle">Get a quote within 24 hours. Our team is ready to help.</p>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn--white btn--large">Request a Quotation</Link>
            <a href="/Fenetra-Industries-Brochure.pdf" download className="btn btn--ghost btn--large">Download Brochure</a>
            <a href="tel:+919566326131" className="btn btn--ghost btn--large">Call +91 95663 26131</a>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* Global Section Styles */
        section {
          padding: 5rem 0;
        }
        
        .section--white { background-color: #ffffff; }
        .section--grey { background-color: var(--offwhite); }
        .section--dark { background-color: var(--navy); color: white; }
        
        .section-header { margin-bottom: 3.5rem; }
        .text-center { text-align: center; }
        .section-overline {
          font-family: var(--font-mono);
          font-size: 0.875rem;
          color: var(--cobalt);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 0.75rem;
          font-weight: 600;
        }
        h2 { font-size: 2.25rem; color: var(--navy); margin-bottom: 1.5rem; }
        .section--dark h2 { color: white; }
        .mt-4 { margin-top: 1.5rem; }

        /* ---- Buttons & links ----
           The whole .btn--* block that used to live here has been deleted. It
           redefined every variant with different padding, a different amber
           (#d97706 vs the brand --amber), and a 2px lift, so the homepage
           rendered buttons that did not match the same classes anywhere else
           on the site. globals.css is now the only definition.

           .link-arrow needs :global() because it sits on a next/link, and
           styled-jsx never stamps its scoping class onto a component — a bare
           .link-arrow rule here compiles to a selector that matches nothing. */
        .container :global(.link-arrow) {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          color: var(--cobalt);
          font-weight: 600;
          font-size: 0.9375rem;
          margin-top: 1rem;
          transition: gap var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);
        }

        .container :global(.link-arrow:hover) {
          color: var(--navy);
          gap: 0.625rem;
        }

        /* Section 2: Stats. Figures and their type now live in StatCounter. */
        .stats-band { padding: var(--space-2xl) 0; }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }

        /* Two Col Layouts */
        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .col-text p {
          color: var(--grey-600);
          line-height: 1.7;
          margin-bottom: 1.5rem;
          font-size: 1.125rem;
        }
        .vision-mission {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin: 2rem 0;
        }
        .vm-block h3 {
          font-size: 1.125rem;
          color: var(--navy);
          margin-bottom: 0.75rem;
          border-left: 3px solid var(--amber);
          padding-left: 0.75rem;
        }
        .vm-block p { font-size: 1rem; margin: 0; }
        .rounded-image {
          border-radius: 12px;
          object-fit: cover;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        /* Section 4: Products */
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
        }
        .product-card {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);
        }
        .card-image-wrap { position: relative; height: 200px; width: 100%; }
        .card-image { object-fit: cover; width: 100%; height: 100%; }
        .card-content { padding: 1.5rem; flex-grow: 1; display: flex; flex-direction: column; }
        .card-content h3 { font-size: 1.25rem; margin: 0 0 0.25rem 0; }
        .full-name { font-size: 0.875rem; color: var(--grey-500); margin-bottom: 1rem; }
        .tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
        .tag {
          font-size: 0.75rem;
          padding: 0.25rem 0.5rem;
          background: var(--grey-100);
          color: var(--navy);
          border-radius: 4px;
          font-weight: 500;
        }
        .primary-use {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--cobalt);
          margin-bottom: 1.5rem;
        }
        .card-actions {
          margin-top: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }

        /* Section 5: Advantage */
        .advantage-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
        .advantage-card {
          text-align: center;
          padding: 2rem 1.5rem;
          background: var(--offwhite);
          border-radius: 8px;
          transition: all 0.3s ease;
        }
        .advantage-card:hover { background: white; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
        .icon-circle {
          width: 64px;
          height: 64px;
          background: rgba(37,99,235,0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          font-size: 1.5rem;
        }
        .advantage-card h3 { font-size: 1.125rem; margin-bottom: 1rem; color: var(--navy); }
        .advantage-card p { color: var(--grey-600); font-size: 0.9375rem; line-height: 1.6; margin: 0; }

        /* Trust Strips */
        .trust-strip {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 3rem;
        }
        .trust-strip__text {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--grey-300);
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          line-height: 1;
        }
        .partner-name { color: var(--navy); }
        .partner-badge {
          font-size: 0.625rem;
          font-family: var(--font-mono);
          text-transform: uppercase;
          background: var(--amber);
          color: white;
          padding: 0.125rem 0.375rem;
          border-radius: 2px;
          margin-top: 0.375rem;
          letter-spacing: 0.05em;
        }
        .client-strip { padding: 3rem 0; border-top: 1px solid var(--grey-100); }
        .client-strip-inner .trust-strip__text { color: var(--grey-400); font-size: 1.25rem; }
        .client-strip-inner .highlight { color: var(--cobalt); font-size: 1rem; }

        /* Industries */
        .industry-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .industry-card {
          background: white;
          padding: 2.5rem;
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
        }
        .industry-icon {
          width: 40px;
          height: 40px;
          margin-bottom: 1.5rem;
          color: var(--cobalt);
        }
        .industry-icon :global(svg) {
          width: 100%;
          height: 100%;
        }
        .industry-card h3 { font-size: 1.5rem; margin-bottom: 1rem; }
        .industry-card p { color: var(--grey-600); line-height: 1.6; margin-bottom: 1.5rem; }
        .recommended-grades { margin-bottom: 1.5rem; }
        .recommended-grades strong { display: block; font-size: 0.875rem; color: var(--navy); margin-bottom: 0.5rem; }
        .tag--small { font-size: 0.6875rem; }

        /* Quality Teaser */
        .iso-badge {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.375rem 0.75rem;
          background: rgba(37,99,235,0.1);
          color: var(--cobalt);
          border-radius: 4px;
          margin-bottom: 1.5rem;
        }
        .quality-list {
          list-style: none;
          padding: 0;
          margin: 1.5rem 0 2rem;
        }
        .quality-list li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
          color: var(--grey-600);
          line-height: 1.5;
        }
        .quality-list li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--cobalt);
          font-weight: bold;
        }

        /* Blog Preview */
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .blog-card {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
        }
        .blog-date {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--grey-500);
          margin-bottom: 1rem;
        }
        .blog-card h3 { font-size: 1.25rem; margin-bottom: 1rem; line-height: 1.4; color: var(--navy); }
        .blog-card p { color: var(--grey-600); font-size: 0.9375rem; margin-bottom: 1.5rem; line-height: 1.6; }

        /* CTA Band.
           globals.css sets .cta-band .container to display:flex with
           justify-content:space-between, for the split layout used on inner
           pages. Here the band is centred, and that flex rule was spreading
           the heading, subtitle and buttons apart into a half-empty row. */
        .cta-band {
          background: var(--cobalt);
          color: white;
          padding: var(--section-y) 0;
        }
        .cta-band .container {
          display: block;
        }
        .cta-band h2 { color: white; margin-bottom: 1rem; font-size: 2.5rem; }
        .cta-subtitle { font-size: 1.25rem; color: rgba(255,255,255,0.9); margin-bottom: 3rem; }
        .cta-actions { display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; }

        /* Marquee Specific Styles */
        .product-marquee-container {
          margin: 0 -1.5rem; /* Allow marquee to touch edges on mobile */
          padding: 1rem 0;
        }
        .marquee-card {
          margin: 0 1rem;
          width: 350px; /* Fixed width for marquee cards */
        }
        .supplier-marquee {
          margin-top: 2rem;
        }
        .supplier-marquee-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background: white;
          padding: 1.5rem 2rem;
          border-radius: 12px;
          margin: 0 1rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          border: 1px solid rgba(0,0,0,0.05);
          transition: transform 0.3s;
        }
        .supplier-marquee-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }
        .supplier-logo {
          height: 40px;
          width: auto;
          object-fit: contain;
          border-radius: 4px;
        }
        .supplier-name {
          font-weight: 700;
          color: var(--navy);
          font-size: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .supplier-badge {
          font-size: 0.75rem;
          background: rgba(201, 146, 46, 0.15);
          color: var(--amber);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          display: inline-block;
          width: fit-content;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .stats-grid, .advantage-grid { grid-template-columns: repeat(2, 1fr); }
          .industry-grid, .blog-grid { grid-template-columns: repeat(2, 1fr); }
          .hero h1 { font-size: 3rem; }
        }
        
        @media (max-width: 768px) {
          .two-col { grid-template-columns: 1fr; gap: 3rem; }

          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .industry-grid, .blog-grid, .advantage-grid { grid-template-columns: 1fr; }
          .vision-mission { grid-template-columns: 1fr; }
          .product-grid { grid-template-columns: 1fr; }
          .card-actions { grid-template-columns: 1fr; }
          
          .cta-actions { flex-direction: column; width: 100%; max-width: 300px; margin: 0 auto; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr; }
          .trust-strip { gap: 2rem; }
        }
      `}</style>
    </>
  );
}
