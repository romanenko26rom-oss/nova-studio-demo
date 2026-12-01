import { notFound } from "next/navigation";
import {
  ArticleBody,
  articleHeadings,
  Breadcrumb,
  Neighbors,
} from "@/components/detail";
import { ReadingTools } from "@/components/reading";
import { Art, ArticleCard, DateLabel, PageHero } from "@/components/studio";
import { posts } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return posts().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = (await posts()).find((x) => x.slug === slug);
  return p
    ? pageMetadata(
        "/insights/" + slug,
        p.seo_title || p.title,
        p.seo_description || p.excerpt,
        p.cover_image,
      )
    : {};
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const all = await posts();
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = all.indexOf(p);
  const headings = articleHeadings(p.content);
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.published_at,
    author: { "@type": "Organization", name: "Nova Studio" },
    image: new URL(p.cover_image, siteUrl).href,
    mainEntityOfPage: new URL("/insights/" + slug, siteUrl).href,
  };
  return (
    <>
      <Breadcrumb label="Insights" href="/insights" current={p.title} />
      <article data-article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
        <PageHero label={p.category} title={p.title} description={p.excerpt} />
        <div className="wrap detail-cover">
          <div className="article-byline">
            <span>Nova Studio</span>
            <DateLabel date={p.published_at} />
            <span>{p.reading_time} min read</span>
            <ReadingTools />
          </div>
          <Art src={p.cover_image} alt="" sizes="92vw" priority />
        </div>
        <div className="wrap content-flow">
          <div className="article-body">
            <div className="prose">
              <ArticleBody content={p.content} />
            </div>
            {headings.length > 0 && (
              <nav className="toc" aria-label="Table of contents">
                <p className="eyebrow">In this article</p>
                {headings.map((h) => (
                  <a href={"#" + h.id} key={h.id}>
                    {h.title}
                  </a>
                ))}
              </nav>
            )}
          </div>
          <Neighbors
            base="/insights/"
            previous={all[i - 1]}
            next={all[i + 1]}
          />
          <section>
            <h2>Related articles</h2>
            <div className="articles-grid">
              {all
                .filter((a) => a !== p)
                .sort(
                  (a, b) =>
                    Number(b.category === p.category) -
                    Number(a.category === p.category),
                )
                .slice(0, 3)
                .map((a) => (
                  <ArticleCard post={a} key={a.slug} />
                ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
