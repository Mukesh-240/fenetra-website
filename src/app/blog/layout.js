/* page.js has to stay a Client Component — it holds the category filter state
   and uses styled-jsx. A Client Component cannot export metadata, so it lives
   here. Same pattern as products/, industries/ and about/.

   This also wraps blog/[slug], which exports its own generateMetadata; a
   route's own metadata takes precedence over an ancestor layout's, so the
   article pages keep their per-post titles. */
export const metadata = {
  title: 'Insights | Fenetra Industries',
  description:
    'Product guides, sustainability notes and industry updates on virgin and reprocessed polymer from Fenetra Industries.',
};

export default function BlogLayout({ children }) {
  return children;
}
