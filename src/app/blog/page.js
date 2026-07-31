'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { blogPosts, blogCategories } from '@/data/blog-posts';

/* Dates in the data are ISO strings. Formatted once here so the cards and any
   future listing agree, and so a raw 2024-12-15 never reaches the page. */
const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const posts = useMemo(
    () =>
      activeCategory === 'All'
        ? blogPosts
        : blogPosts.filter((post) => post.category === activeCategory),
    [activeCategory]
  );

  return (
    <>
      <section className="bl-hero">
        <div className="container">
          <span className="bl-overline">Insights</span>
          <h1>Notes from the warehouse floor.</h1>
          <p className="bl-lede">
            Product guides, sustainability notes and industry updates on virgin
            and reprocessed polymer.
          </p>
        </div>
      </section>

      <section className="bl-content">
        <div className="container">
          <div className="bl-toolbar">
            <div className="bl-filters" role="group" aria-label="Filter by category">
              {blogCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeCategory === category ? 'bl-chip is-on' : 'bl-chip'}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <p className="bl-count" aria-live="polite">
              {posts.length} {posts.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          {posts.length > 0 ? (
            /* Keyed on the category so the cards replay their entrance when the
               set changes — the grid visibly re-forms instead of swapping. */
            <ul className="bl-grid" key={activeCategory} role="list">
              {posts.map((post, i) => (
                <li key={post.slug} style={{ '--i': i }}>
                  <Link href={`/blog/${post.slug}`} className="bl-card">
                    <span className="bl-shot">
                      <Image
                        src={post.image}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px"
                        className="bl-img"
                      />
                    </span>

                    <span className="bl-body">
                      <span className="bl-meta">
                        <span className="bl-cat">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </span>

                      <span className="bl-title">{post.title}</span>
                      <span className="bl-excerpt">{post.excerpt}</span>

                      <span className="bl-go">
                        Read article
                        <ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="bl-empty">
              <p>Nothing published in {activeCategory} yet.</p>
              <button type="button" className="bl-chip" onClick={() => setActiveCategory('All')}>
                Show all articles
              </button>
            </div>
          )}
        </div>
      </section>

      <style jsx>{`
        /* ---- Hero ---- */
        .bl-hero {
          background: linear-gradient(160deg, var(--navy) 0%, var(--navy-deep) 100%);
          color: var(--white);
          padding: var(--space-3xl) 0;
        }
        .bl-overline {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--azure);
          margin-bottom: var(--space-md);
        }
        .bl-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--white);
          max-width: 20ch;
          margin: 0 0 var(--space-lg);
        }
        .bl-lede {
          font-size: 1.0625rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
          max-width: 56ch;
          margin: 0;
        }

        /* ---- Toolbar ----
           Same chip as the products list, so a filter looks like a filter
           everywhere on the site. The previous version hardcoded #0056b3, a
           blue that appears nowhere else. */
        .bl-content {
          padding: var(--space-3xl) 0;
          background: var(--offwhite);
          min-height: 60vh;
        }
        .bl-toolbar {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: var(--space-md);
          flex-wrap: wrap;
          margin-bottom: var(--space-xl);
        }
        .bl-filters {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .bl-chip {
          padding: 0.5rem 1.125rem;
          border: 1px solid var(--coolgrey);
          border-radius: 100px;
          background: var(--white);
          color: var(--graphite);
          font-size: 0.8125rem;
          font-weight: 600;
          cursor: pointer;
          transition:
            background var(--dur-fast) var(--ease),
            border-color var(--dur-fast) var(--ease),
            color var(--dur-fast) var(--ease);
        }
        .bl-chip:hover {
          border-color: var(--azure);
          color: var(--azure);
        }
        .bl-chip.is-on {
          background: var(--navy);
          border-color: var(--navy);
          color: var(--white);
        }
        .bl-count {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--grey-500);
        }

        /* ---- Grid ---- */
        .bl-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .bl-grid li {
          animation: cardIn var(--dur-slow) var(--ease) both;
          animation-delay: calc(var(--i) * 70ms);
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translate3d(0, 18px, 0); }
          to   { opacity: 1; transform: none; }
        }

        /* next/link never receives the styled-jsx scoping class, so every rule
           below reaches the anchor through :global() off a hashed ancestor. */
        .bl-grid :global(.bl-card) {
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
        .bl-grid :global(.bl-card:hover) {
          border-color: rgba(11, 111, 191, 0.4);
          box-shadow: 0 18px 40px rgba(10, 42, 78, 0.09);
          transform: translateY(-2px);
        }
        .bl-grid :global(.bl-shot) {
          position: relative;
          display: block;
          aspect-ratio: 16 / 10;
          background: var(--navy-deep);
          overflow: hidden;
        }
        .bl-grid :global(.bl-img) {
          object-fit: cover;
          transition: transform var(--dur-slow) var(--ease);
        }
        .bl-grid :global(.bl-card:hover .bl-img) { transform: scale(1.04); }

        .bl-grid :global(.bl-body) {
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 0.5rem;
          padding: var(--space-lg);
        }
        .bl-grid :global(.bl-meta) {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--grey-500);
        }
        .bl-grid :global(.bl-cat) { color: var(--azure); }
        .bl-grid :global(.bl-title) {
          font-size: 1.0625rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          line-height: 1.35;
          color: var(--navy);
        }
        .bl-grid :global(.bl-excerpt) {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--graphite);
        }
        /* margin-top:auto pins the affordance to the card foot, so cards of
           different excerpt lengths still line their arrows up. */
        .bl-grid :global(.bl-go) {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          margin-top: auto;
          padding-top: var(--space-md);
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--azure);
        }
        .bl-grid :global(.bl-go svg) { transition: transform var(--dur) var(--ease); }
        .bl-grid :global(.bl-card:hover .bl-go svg) { transform: translateX(4px); }

        /* ---- Empty ----
           The old empty state was a dead sentence. This one gives the reader the
           way back out of the filter they just applied. */
        .bl-empty {
          padding: var(--space-3xl) var(--space-xl);
          text-align: center;
          background: var(--white);
          border: 1px solid var(--coolgrey);
          border-radius: var(--radius-lg);
        }
        .bl-empty p {
          margin: 0 0 var(--space-lg);
          font-size: 1rem;
          color: var(--grey-600);
        }

        @media (max-width: 1100px) {
          .bl-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 700px) {
          .bl-grid { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .bl-grid li { animation: none; }
          .bl-grid :global(.bl-card:hover) { transform: none; }
          .bl-grid :global(.bl-card:hover .bl-img) { transform: none; }
        }
      `}</style>
    </>
  );
}
