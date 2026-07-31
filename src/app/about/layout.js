/* page.js has to stay a Client Component for styled-jsx, and a Client
   Component cannot export metadata. Same pattern as products/ and industries/. */
export const metadata = {
  title: 'About Us | Fenetra Industries',
  description:
    'Fenetra Industries distributes virgin and reprocessed polymer granules from Sriperumbudur, Chennai — a Reliance Authorized Distributor serving manufacturers across India.',
};

export default function AboutLayout({ children }) {
  return children;
}
