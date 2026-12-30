import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { getLivePost, livePosts, resolveHref, resolveHtml } from '@/lib/blog';
import { pageMeta, breadcrumbSchema, faqSchema } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import '../../pricing/pricing.css';
import './blog.css';

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => livePosts.map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: Props): Metadata {
  const post = getLivePost(params.slug);
  if (!post) return {};
  return pageMeta({ title: `${post.title} | Iddion`, description: post.description, path: `/blog/${post.slug}` });
}

export default function BlogPostPage({ params }: Props) {
  const post = getLivePost(params.slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const plain = (s: string) => s.replace(/<[^>]+>/g, '');
  const related = livePosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);

  return (
    <div className="cp-page">
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': post.type === 'research' ? 'ScholarlyArticle' : 'BlogPosting',
          headline: post.title,
          description: post.description,
          image: [new URL(post.image, SITE_URL).href],
          datePublished: post.dateIso,
          dateModified: post.dateModifiedIso ?? post.dateIso,
          author: { '@type': post.authorIsPerson ? 'Person' : 'Organization', name: post.authorName },
          publisher: { '@id': `${SITE_URL}/#organization` },
          mainEntityOfPage: url,
          url,
        },
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: post.title, path: `/blog/${post.slug}` }]),
        post.faqs?.length ? faqSchema(post.faqs.map((f) => ({ q: f.question, a: plain(f.answer) }))) : null,
        post.howTo ? { '@context': 'https://schema.org', '@type': 'HowTo', name: post.howTo.name, description: post.howTo.description, totalTime: post.howTo.totalTime, step: post.howTo.steps.map((s) => ({ '@type': 'HowToStep', ...s })) } : null,
      ]} />
      <article className="post">
        <nav className="cp-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><span aria-current="page">{post.category}</span></li>
          </ol>
        </nav>
        <h1>{post.h1 ?? post.title}</h1>
        <p className="meta"><time dateTime={post.dateIso}>{post.date}</time> · {post.readMinutes} min read · {post.authorName}</p>
        {post.type === 'research' && post.dataSource ? <div className="box"><p><strong>Data source:</strong> {post.dataSource}</p></div> : null}
        <img className="hero" src={post.image} alt={post.imageAlt} />
        {post.summary ? <div className="box"><p><strong>Summary</strong></p><p>{post.summary}</p></div> : null}

        {post.sections.map((s, i) => (
          <div key={i}>
            {s.heading ? <h2>{s.heading}</h2> : null}
            {s.subheading ? <h3>{s.subheading}</h3> : null}
            {s.paragraphs.map((p, j) => <p key={j} dangerouslySetInnerHTML={{ __html: resolveHtml(p) }} />)}
            {s.list?.length ? <ul>{s.list.map((item) => <li key={item}>{item}</li>)}</ul> : null}
            {s.ctaLabel && s.ctaHref ? <a className="cp-btn cp-btn-primary" href={resolveHref(s.ctaHref)}>{s.ctaLabel}</a> : null}
            {s.table ? (
              <div className="cp-table-wrap">
                <table>
                  <thead><tr>{s.table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((row, k) => <tr key={k}>{row.map((cell, l) => <td key={l}>{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
            ) : null}
          </div>
        ))}

        {post.faqs?.length ? (
          <section>
            <h2>Frequently asked questions</h2>
            {post.faqs.map((f) => (
              <div className="box" key={f.question}>
                <p><strong>{f.question}</strong></p>
                <p dangerouslySetInnerHTML={{ __html: resolveHtml(f.answer) }} />
              </div>
            ))}
          </section>
        ) : null}

        {related.length ? (
          <aside>
            <h2>More articles</h2>
            <ul>{related.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>)}</ul>
          </aside>
        ) : null}
      </article>
    </div>
  );
}
