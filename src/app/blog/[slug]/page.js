import Image from 'next/image';
import Link from 'next/link';
import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';
import { blogPosts } from '@/data/blog-posts';

export function generateStaticParams() {
  return blogPosts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  return {
    title: post ? `${post.title}` : 'Blog Post',
    description: post?.excerpt || '',
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h1>Post not found</h1>
        <Link href="/blog">← Back to Blog</Link>
      </div>
    );
  }

  const html = DOMPurify.sanitize(await marked.parse(post.content));
  const relatedPosts = blogPosts.filter(p => p.slug !== slug).slice(0, 2);

  return (
    <div className="blog-post-page">
      <section className="hero">
        <div className="container hero-content">
          <span className="category-tag">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="meta">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      <section className="article-container">
        <article className="content" dangerouslySetInnerHTML={{ __html: html }} />
      </section>

      {relatedPosts.length > 0 && (
        <section className="related-posts">
          <div className="container">
            <h3>Related Articles</h3>
            <div className="posts-grid">
              {relatedPosts.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
                  <h4>{p.title}</h4>
                  <p>{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}


    </div>
  );
}
