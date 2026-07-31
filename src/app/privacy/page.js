import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Fenetra Industries',
  description:
    'What personal data the Fenetra Industries website collects, why, who processes it, and how to ask for it to be removed.',
};

/* -----------------------------------------------------------------------------
   NOT LEGAL ADVICE — have this reviewed before relying on it.

   Everything stated below was verified against the codebase rather than
   assumed, and was accurate as at the last edit:

     - The only personal data collected is what a visitor types into the two
       forms on /contact. The fields in DATA_COLLECTED match contact/page.js
       exactly.
     - Both forms POST to Formspree (formspree.io), which is therefore a
       third-party processor and is named as one.
     - There is NO analytics, tag manager, advertising pixel or session-replay
       script anywhere in the app — verified by grep across src/. If one is ever
       added, the "Cookies and tracking" section below becomes FALSE and must be
       corrected in the same commit that adds it.
     - The Google Maps references are ordinary outbound links, not embeds, so no
       third-party content loads until a visitor clicks one.

   STILL NEEDS THE CLIENT TO DECIDE:
     - A retention period. The page deliberately commits to no fixed figure
       because nobody has set one; state a real period once decided.
     - Whether a named grievance officer is required under the DPDP Act for the
       volume of data handled, and if so, who.
   --------------------------------------------------------------------------- */

const DATA_COLLECTED = [
  ['Name', 'Both forms. Required, so we know who we are replying to.'],
  ['Company name', 'Quotation form. Required, to price against the right account.'],
  ['Email address', 'Both forms. Required, as the primary route for our reply.'],
  ['Phone number', 'Required on the quotation form, optional on the general enquiry form.'],
  ['Product grade and quantity', 'Quotation form, optional. Used to prepare the quotation.'],
  ['Your message', 'Free text. Whatever you choose to put in it.'],
];

const SECTIONS = [
  {
    id: 'what-we-collect',
    title: 'What we collect',
    body: [
      'We collect personal data in one situation only: when you fill in a form on this website and submit it. We do not buy contact lists, and we do not collect anything about you in the background as you browse.',
      'The fields are listed in full above. There are no hidden fields — what you can see on the form is what is sent.',
    ],
  },
  {
    id: 'why',
    title: 'Why we use it',
    body: [
      'To answer the enquiry or prepare the quotation you asked for, and to follow up on it. That is the entire purpose.',
      'We do not use your details for marketing unrelated to your enquiry, and we do not sell, rent or share them with anyone for their own marketing.',
    ],
  },
  {
    id: 'processors',
    title: 'Who else handles it',
    body: [
      'Form submissions reach us through Formspree (formspree.io), a third-party form processing service. Your submission passes through and is stored on their systems in order to arrive in our inbox. Formspree processes it on our behalf, under their own privacy terms.',
      'Beyond that, your enquiry is handled by our own staff. We do not pass it to any other third party unless we are legally required to.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and tracking',
    body: [
      'This website runs no analytics, no advertising pixels, no tag manager and no session-recording scripts. We do not build a profile of you, and we do not track you across other sites.',
      'Links to Google Maps are ordinary links. Nothing from Google loads on our pages until you choose to click one, at which point Google’s own privacy terms apply.',
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: [
      'We keep enquiry and quotation correspondence for as long as it is needed for the commercial relationship it relates to, and for any period we are required to keep business records.',
      'If you would rather we did not keep it, say so and we will delete it — see below.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: [
      'You can ask what personal data of yours we hold, ask us to correct it if it is wrong, or ask us to delete it. You can also withdraw consent for us to hold it at any time.',
      'Email info@fenetra.in with the request. We will not ask you to justify it, and there is no charge.',
    ],
  },
  {
    id: 'security',
    title: 'Security',
    body: [
      'This site is served over HTTPS, and form submissions are sent over an encrypted connection. No transmission over the internet can be guaranteed completely secure, so please do not send confidential commercial terms or sensitive personal information through the website forms — email or call instead.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: [
      'If we change how we handle personal data, we will update this page. Material changes will be reflected in the date shown here.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="pv-hero">
        <div className="container">
          <span className="pv-overline">Legal</span>
          <h1>Privacy Policy</h1>
          <p className="pv-lede">
            What this website collects, why, who else touches it, and how to get
            it removed. In plain language, because a policy nobody can read
            protects nobody.
          </p>
        </div>
      </section>

      <section className="pv-body">
        <div className="container">
          <div className="pv-layout">
            {/* Sticky contents. Anchor targets carry scroll-margin-top so a jump
                never lands underneath the sticky header. */}
            <nav className="pv-toc" aria-label="On this page">
              <h2>On this page</h2>
              <ol>
                <li><a href="#data-table">What is collected</a></li>
                {SECTIONS.map((s) => (
                  <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
                ))}
              </ol>
            </nav>

            <div className="pv-content">
              <p className="pv-intro">
                This policy covers <strong>fenetraindustries.com</strong>,
                operated by Fenetra Industries, Sriperumbudur, Tamil Nadu, India.
              </p>

              <h2 id="data-table">What is collected</h2>
              <p>
                Only what you type into a form and submit. Every field is listed
                here.
              </p>

              <div className="pv-table-wrap">
                <table className="pv-table">
                  <thead>
                    <tr>
                      <th scope="col">Field</th>
                      <th scope="col">Where, and why</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DATA_COLLECTED.map(([field, why]) => (
                      <tr key={field}>
                        <th scope="row">{field}</th>
                        <td>{why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {SECTIONS.map((section) => (
                <section key={section.id}>
                  <h2 id={section.id}>{section.title}</h2>
                  {section.body.map((para) => (
                    <p key={para.slice(0, 40)}>{para}</p>
                  ))}
                </section>
              ))}

              <div className="pv-contact">
                <h2 id="contact">Contact us about your data</h2>
                <p>
                  Email <a href="mailto:info@fenetra.in">info@fenetra.in</a> or
                  call <a href="tel:+919566326131">+91 95663 26131</a>. Branch
                  addresses are on our <Link href="/locations">locations page</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plain <style>: Server Component. Prefixed pv-; the element rules are
          all descendants of .pv-content or .pv-table so none can leak. */}
      <style>{`
        .pv-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .pv-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .pv-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--white);
          margin: 0 0 var(--space-lg);
        }
        .pv-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255,255,255,0.72);
          max-width: 58ch;
          margin: 0;
        }

        .pv-body { padding: var(--space-3xl) 0; background: var(--white); }
        .pv-layout {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }

        .pv-toc {
          position: sticky;
          top: calc(var(--header-h-scrolled) + var(--space-lg));
          padding: var(--space-lg);
          background: var(--offwhite);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
        }
        .pv-toc h2 {
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--grey-500);
          margin: 0 0 var(--space-md);
        }
        .pv-toc ol { list-style: none; margin: 0; padding: 0; }
        .pv-toc li { margin-bottom: 0.5rem; }
        .pv-toc li:last-child { margin-bottom: 0; }
        .pv-toc a {
          font-size: 0.875rem;
          line-height: 1.4;
          color: var(--graphite);
          transition: color var(--dur-fast) var(--ease);
        }
        .pv-toc a:hover { color: var(--azure); }

        .pv-content { max-width: 72ch; }
        .pv-intro {
          padding-bottom: var(--space-lg);
          border-bottom: 1px solid var(--coolgrey);
          font-size: 1.0625rem;
          line-height: 1.7;
          color: var(--graphite);
        }
        .pv-content h2 {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--navy);
          margin: var(--space-2xl) 0 var(--space-md);
          scroll-margin-top: calc(var(--header-h-scrolled) + var(--space-lg));
        }
        .pv-content p {
          font-size: 1rem;
          line-height: 1.75;
          color: var(--graphite);
          margin: 0 0 var(--space-md);
        }
        .pv-content a { color: var(--azure); font-weight: 600; }
        .pv-content a:hover { text-decoration: underline; }

        .pv-table-wrap {
          overflow-x: auto;
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-lg);
        }
        .pv-table { width: 100%; border-collapse: collapse; min-width: 460px; }
        .pv-table th, .pv-table td {
          padding: var(--space-md) var(--space-lg);
          text-align: left;
          border-bottom: 1px solid var(--coolgrey);
          font-size: 0.9375rem;
          line-height: 1.55;
        }
        .pv-table thead th {
          background: var(--offwhite);
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--grey-500);
        }
        .pv-table tbody th { font-weight: 600; color: var(--navy); white-space: nowrap; }
        .pv-table tbody td { color: var(--graphite); }
        .pv-table tbody tr:last-child th,
        .pv-table tbody tr:last-child td { border-bottom: none; }

        .pv-contact {
          margin-top: var(--space-2xl);
          padding: var(--space-xl);
          background: var(--offwhite);
          border-left: 3px solid var(--azure);
          border-radius: var(--radius);
        }
        .pv-contact h2 { margin-top: 0; }
        .pv-contact p { margin-bottom: 0; }

        @media (max-width: 900px) {
          .pv-layout { grid-template-columns: 1fr; gap: var(--space-xl); }
          .pv-toc { position: static; }
        }
      `}</style>
    </>
  );
}
