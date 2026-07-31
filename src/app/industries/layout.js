/* page.js has to stay a Client Component for styled-jsx, and a Client
   Component cannot export metadata. It lives here instead — same pattern as
   src/app/products/layout.js. */
export const metadata = {
  title: 'Industries We Serve | Fenetra Industries',
  description:
    'Polymer grades for automotive, packaging and consumer goods manufacturers across India — supplied from Reliance and Indian Oil, verified before dispatch.',
};

export default function IndustriesLayout({ children }) {
  return children;
}
