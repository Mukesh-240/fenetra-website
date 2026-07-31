'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';

const FORM_ENDPOINT = 'https://formspree.io/f/xvgndpeb';

/* Locality lines only — the full postal addresses live in the sidebar card, so
   repeating them at the foot of the same page reads as padding. The map links
   are the client's own short links, not a geocode we guessed. */
const BRANCHES = [
  {
    role: 'Headquarters',
    name: 'Branch 1',
    where: 'Chennai–Bangalore Highway, Sriperumbudur',
    maps: 'https://maps.app.goo.gl/ut2J4rckmFNXMJ9b6',
  },
  {
    role: 'Warehouse & Distribution',
    name: 'Branch 2',
    where: 'Mannur Village, Sriperumbudur – 602105',
    maps: 'https://maps.app.goo.gl/hBPH14qsYuFbr5ot9',
  },
];

export default function ContactPage() {
  const [quoteForm, setQuoteForm] = useState({
    name: '', company: '', email: '', phone: '', product: '', quantity: '', message: ''
  });
  const [generalForm, setGeneralForm] = useState({
    name: '', email: '', phone: '', message: ''
  });
  const [quoteStatus, setQuoteStatus] = useState(null);
  const [generalStatus, setGeneralStatus] = useState(null);

  /* Both forms post to the same endpoint, distinguished by `type`.

     The general enquiry form previously did console.log(...) and then set its
     status to 'success' — so every message sent through it was written to the
     visitor's own browser console and discarded, while telling them it had
     been sent. Enquiries were being lost silently.

     A network throw also has to be caught: fetch rejects on network failure,
     and the unhandled rejection left the quote form stuck with no feedback. */
  const submitTo = async (payload, setStatus, reset) => {
    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      setStatus('success');
      reset();
      setTimeout(() => setStatus(null), 6000);
    } catch {
      setStatus('error');
    }
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    submitTo({ ...quoteForm, type: 'quote_request' }, setQuoteStatus, () =>
      setQuoteForm({ name: '', company: '', email: '', phone: '', product: '', quantity: '', message: '' })
    );
  };

  const handleGeneralSubmit = (e) => {
    e.preventDefault();
    submitTo({ ...generalForm, type: 'general_enquiry' }, setGeneralStatus, () =>
      setGeneralForm({ name: '', email: '', phone: '', message: '' })
    );
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p className="hero-subtitle">Request a quote, download our brochure, or reach out to our team.</p>
        </div>
      </div>

      <section className="contact-main bg-grey">
        <div className="container">
          <div className="contact-grid">
            
            {/* Left Column: Quote Form */}
            <div className="form-container">
              <h2>Request a Quotation</h2>
              <p className="form-desc">Fill out the details below and our sales team will get back to you with a competitive quote.</p>
              
              {/* The error branch previously did not exist: the handler set
                  'error' and nothing rendered it, so a failed send looked
                  identical to no send at all. */}
              {quoteStatus === 'success' && (
                <div className="toast success" role="status">
                  Your quote request has been sent. We will come back with pricing and availability.
                </div>
              )}
              {quoteStatus === 'error' && (
                <div className="toast error" role="alert">
                  That did not send. Please email <a href="mailto:info@fenetra.in">info@fenetra.in</a>{' '}
                  or call +91 95663 26131 and we will pick it up directly.
                </div>
              )}

              <form onSubmit={handleQuoteSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Name *</label>
                    <input type="text" required value={quoteForm.name} onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Company Name *</label>
                    <input type="text" required value={quoteForm.company} onChange={(e) => setQuoteForm({...quoteForm, company: e.target.value})} />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" required value={quoteForm.email} onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input type="tel" required value={quoteForm.phone} onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Product Grade</label>
                    <select value={quoteForm.product} onChange={(e) => setQuoteForm({...quoteForm, product: e.target.value})}>
                      <option value="">Select a product...</option>
                      <option value="PP">Polypropylene (PP)</option>
                      <option value="ABS">ABS</option>
                      <option value="PC">Polycarbonate (PC)</option>
                      <option value="PPCP">PPCP</option>
                      <option value="RP-PPCP">RP-PPCP</option>
                      <option value="PP-B120MA">PP-B120MA</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Expected Quantity (MT)</label>
                    <input type="text" value={quoteForm.quantity} onChange={(e) => setQuoteForm({...quoteForm, quantity: e.target.value})} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Additional Message / Specific Requirements</label>
                  <textarea rows="4" value={quoteForm.message} onChange={(e) => setQuoteForm({...quoteForm, message: e.target.value})}></textarea>
                </div>

                <button type="submit" className="btn btn--primary btn-block" disabled={quoteStatus === 'sending'}>
                  {quoteStatus === 'sending' ? 'Sending…' : 'Submit Request'}
                </button>
              </form>
            </div>

            {/* Right Column: Contact Info */}
            <div className="info-container">
              <div className="info-card">
                <h3>Contact Information</h3>
                <div className="info-item">
                  <span className="icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cobalt)' }}><Phone size={24} strokeWidth={1.5} /></span>
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:+919566326131">+91 9566326131</a>
                  </div>
                </div>
                <div className="info-item">
                  <span className="icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cobalt)' }}><Mail size={24} strokeWidth={1.5} /></span>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:info@fenetra.in">info@fenetra.in</a>
                  </div>
                </div>
                <div className="info-item">
                  <span className="icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cobalt)' }}><Clock size={24} strokeWidth={1.5} /></span>
                  <div>
                    <strong>Business Hours</strong>
                    <span>Monday - Saturday<br/>9:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="info-card addresses">
                <h3>Our Branches</h3>
                <div className="address-item">
                  <strong>Branch 1 (HQ)</strong>
                  <p>No. 158, BVL Blossom, Next to Sathyam Grand Hotel, Chennai–Bangalore Highway, Sriperumbudur</p>
                </div>
                <div className="address-item">
                  <strong>Branch 2</strong>
                  <p>Plot No. 10, Thiru Nagar, Mannur–Aranvoyal Road, Mannur Village, Sriperumbudur – 602105</p>
                </div>
                <Link href="/locations" className="text-link">View Maps &rarr;</Link>
              </div>

              <div className="brochure-card">
                <h3>Corporate Brochure</h3>
                <p>Download our complete product catalog and company profile.</p>
                <button className="btn btn--secondary btn-block">Download PDF</button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="general-enquiry bg-white">
        <div className="container">
          <div className="enquiry-content">
            <h2>General Enquiry</h2>
            <p>Have a question not related to a quotation? Use this form.</p>
            
            {generalStatus === 'success' && (
              <div className="toast success" role="status">Message sent. We will reply shortly.</div>
            )}
            {generalStatus === 'error' && (
              <div className="toast error" role="alert">
                That did not send. Please email <a href="mailto:info@fenetra.in">info@fenetra.in</a>{' '}
                or call +91 95663 26131 and we will pick it up directly.
              </div>
            )}

            <form onSubmit={handleGeneralSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" required value={generalForm.name} onChange={(e) => setGeneralForm({...generalForm, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" required value={generalForm.email} onChange={(e) => setGeneralForm({...generalForm, email: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" value={generalForm.phone} onChange={(e) => setGeneralForm({...generalForm, phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="4" required value={generalForm.message} onChange={(e) => setGeneralForm({...generalForm, message: e.target.value})}></textarea>
              </div>
              <button type="submit" className="btn btn--primary" disabled={generalStatus === 'sending'}>
                {generalStatus === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* This band used to be a 400px-tall grid sized for two map embeds that
          are no longer here, so it rendered as a heading, a button, and a large
          empty rectangle — with both children outside .container and therefore
          flush to the viewport edge. It is now sized by its own content. */}
      <section className="directions bg-grey">
        <div className="container">
          <div className="directions-head">
            <span className="overline">Visit Us</span>
            <h2>Two branches in Sriperumbudur</h2>
          </div>

          <div className="directions-grid">
            {BRANCHES.map((b) => (
              <a
                key={b.name}
                href={b.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="branch"
              >
                <span className="branch-role">{b.role}</span>
                <h3>{b.name}</h3>
                <p className="branch-where">{b.where}</p>
                <span className="branch-go">
                  <MapPin size={17} strokeWidth={2} aria-hidden="true" />
                  Get directions
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* styled-jsx, not a plain style tag. The comment that used to sit here
          claimed this was a Server Component — it is not, it has 'use client'
          and holds two forms' worth of state, so styled-jsx works fine. As a
          plain tag its bare "section", "label", "input", "select" and
          "textarea" rules were global for as long as this page was mounted,
          restyling form controls in any component rendered alongside it. */}
      <style jsx>{`
        .page-hero {
          background-color: var(--navy);
          color: white;
          padding: 80px 0;
          text-align: center;
        }
        .page-hero h1 { font-size: 3rem; margin-bottom: 1rem; }
        .hero-subtitle { font-size: 1.25rem; color: var(--coolgrey); }
        
        .bg-grey { background-color: var(--offwhite); }
        .bg-white { background-color: #ffffff; }
        
        section { padding: 80px 0; }

        /* Grid Layout */
        .contact-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 50px;
        }

        /* Forms */
        .form-container, .enquiry-content {
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        .enquiry-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .form-container h2, .enquiry-content h2 {
          color: var(--navy);
          font-size: 2rem;
          margin-bottom: 10px;
        }
        .form-desc {
          color: var(--graphite);
          margin-bottom: 30px;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .form-row {
          display: flex;
          gap: 20px;
        }
        .form-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        label {
          font-weight: 600;
          color: var(--navy);
          font-size: 0.95rem;
        }
        input, select, textarea {
          padding: 12px 15px;
          border: 1px solid var(--coolgrey);
          border-radius: 8px;
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.3s;
        }
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--cobalt);
        }
        .btn-block { width: 100%; }
        
        /* Toast */
        .toast {
          padding: 15px 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          font-weight: 600;
        }
        .toast.success {
          background-color: #d1fae5;
          color: #065f46;
          border: 1px solid #10b981;
        }
        .toast.error {
          background-color: #fdf1e7;
          color: #8a4b12;
          border: 1px solid #d98b45;
        }
        .toast.error a { color: inherit; text-decoration: underline; }
        button[disabled] { opacity: 0.6; cursor: not-allowed; }

        /* Info Cards */
        .info-container {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .info-card, .brochure-card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        .info-card h3, .brochure-card h3 {
          color: var(--navy);
          font-size: 1.3rem;
          margin-bottom: 25px;
          border-bottom: 2px solid var(--offwhite);
          padding-bottom: 15px;
        }
        .info-item {
          display: flex;
          gap: 15px;
          margin-bottom: 20px;
        }
        .info-item:last-child { margin-bottom: 0; }
        .info-item .icon { font-size: 1.5rem; }
        .info-item strong {
          display: block;
          color: var(--navy);
          margin-bottom: 5px;
        }
        .info-item a, .info-item span {
          color: var(--graphite);
          text-decoration: none;
        }
        .info-item a:hover { color: var(--cobalt); }
        
        .address-item {
          margin-bottom: 20px;
        }
        .address-item strong {
          display: block;
          color: var(--navy);
          margin-bottom: 5px;
        }
        .address-item p {
          color: var(--graphite);
          line-height: 1.5;
          font-size: 0.95rem;
        }
        /* next/link never receives the styled-jsx scoping class, so a bare
           .text-link rule would compile to .text-link.jsx-hash and match
           nothing. Reached through :global() off a hashed ancestor. */
        .addresses :global(.text-link) {
          color: var(--cobalt);
          font-weight: 600;
          text-decoration: none;
        }
        .brochure-card p {
          color: var(--graphite);
          margin-bottom: 20px;
          line-height: 1.5;
        }

        /* Directions band */
        .directions-head { margin-bottom: 40px; }
        .overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: 12px;
        }
        .directions-head h2 {
          color: var(--navy);
          font-size: clamp(1.6rem, 2.6vw, 2.1rem);
          margin: 0;
        }
        .directions-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        .branch {
          display: block;
          background: white;
          border: 1px solid var(--coolgrey);
          border-radius: 12px;
          padding: 32px;
          text-decoration: none;
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
        }
        .branch:hover {
          border-color: rgba(11, 111, 191, 0.4);
          box-shadow: 0 18px 40px rgba(10, 42, 78, 0.09);
          transform: translateY(-2px);
        }
        .branch-role {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--grey-500);
          margin-bottom: 10px;
        }
        .branch h3 {
          color: var(--navy);
          font-size: 1.5rem;
          margin: 0 0 8px;
        }
        .branch-where {
          color: var(--graphite);
          font-size: 0.95rem;
          line-height: 1.5;
          margin: 0 0 20px;
        }
        .branch-go {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--cobalt);
          font-weight: 600;
          font-size: 0.9375rem;
        }

        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr; }
          .form-row { flex-direction: column; gap: 20px; }
          .directions-grid { grid-template-columns: 1fr; gap: 20px; }
        }
      `}</style>
    </>
  );
}
