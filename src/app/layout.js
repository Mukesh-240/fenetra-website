import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

/* One grotesk, not two. Montserrat and Plus Jakarta were fighting for the
   same job; Plus Jakarta now serves both display and body, which drops a
   whole font family from the critical path and makes the type coherent. */
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  // Without this, Open Graph image URLs resolve relatively and break when shared.
  metadataBase: new URL('https://fenetraindustries.com'),
  title: {
    default: 'Fenetra Industries — Premium Polymer & Plastic Raw Material Supplier',
    template: '%s | Fenetra Industries',
  },
  description: 'Fenetra Industries is a leading manufacturer and trader of virgin and reprocessed plastic polymer granules — PP, ABS, PC, PPCP, RP-PPCP, PP-B120MA. Serving automotive, packaging, and consumer goods industries across India. Reliance Authorized Distributor.',
  keywords: ['polymer granules', 'plastic raw material', 'PP granules', 'ABS granules', 'PPCP', 'reprocessed plastic', 'polymer supplier India', 'Fenetra Industries', 'Sriperumbudur', 'Reliance distributor'],
  authors: [{ name: 'Fenetra Industries' }],
  openGraph: {
    title: 'Fenetra Industries — Premium Polymer & Plastic Raw Material Supplier',
    description: 'Leading manufacturer and trader of virgin and reprocessed plastic polymer granules across India.',
    url: 'https://fenetraindustries.com',
    siteName: 'Fenetra Industries',
    type: 'website',
    locale: 'en_IN',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
