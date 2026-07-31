/* page.js has to be a Client Component because styled-jsx is a client-only
   runtime, and a Client Component cannot export `metadata`. Holding it here
   keeps the page's SEO tags without pushing the styles back into a global
   <style> tag. Child routes set their own metadata and override this. */
export const metadata = {
  title: 'Products',
  description:
    'Virgin and reprocessed PP, ABS, PC, and PPCP grades for injection moulding, automotive, packaging, and consumer goods applications. Published MFI, density, HDT and tensile figures for every grade.',
};

export default function ProductsLayout({ children }) {
  return children;
}
