import { notFound } from "next/navigation";
import { Art, Callout, PageHero, ProjectCard, Tags } from "@/components/studio";
import { Breadcrumb, Mockups, Neighbors } from "@/components/detail";
import { gallery, projects } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { safeLink } from "@/lib/utils";

export function generateStaticParams() {
  return projects().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = (await projects()).find((x) => x.slug === slug);
  return p
    ? pageMetadata(
        "/work/" + slug,
        p.seo_title || p.title,
        p.seo_description || p.short_description,
        p.cover_image,
      )
    : {};
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const all = await projects();
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = all.indexOf(p);
  const images = await gallery(p);
  const live = safeLink(p.live_url);
  const related = all
    .filter((x) => x.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.content.tags.some((t) => p.content.tags.includes(t))) -
        Number(a.content.tags.some((t) => p.content.tags.includes(t))),
    )
    .slice(0, 2);
  return (
    <>
      <Breadcrumb label="Work" href="/work" current={p.title} />
      <PageHero
        label={p.project_type}
        title={p.title}
        description={p.short_description}
      />
      <div className="wrap detail-cover">
        <Art
          src={p.cover_image}
          alt={p.title + " concept cover"}
          sizes="92vw"
          priority
        />
        <dl className="metadata-grid">
          {[
            ["Category", p.category],
            ["Project type", p.project_type],
            ["Year", p.project_year],
            ["Services", p.content.tags.join(", ")],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="eyebrow">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="wrap content-flow">
        <section className="detail-split">
          <div className="prose">
            {[
              ["Project overview", p.content.overview],
              ["Design challenge", p.content.challenge],
              ["Proposed solution", p.content.solution],
            ].map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
            {live && (
              <a className="text-link" href={live}>
                Live Demo
              </a>
            )}
          </div>
          <aside>
            <h3>Technology</h3>
            <Tags items={p.technologies} />
            <h3>Color palette</h3>
            <div className="swatches">
              {p.color_palette.map((c) => (
                <div key={c}>
                  <i style={{ background: c }} />
                  {c}
                </div>
              ))}
            </div>
            <h3>Typography</h3>
            <p>{p.typography}</p>
          </aside>
        </section>
        <section>
          <h2>Design strategy</h2>
          <p>{p.content.strategy || p.content.solution}</p>
          <Mockups project={p} />
        </section>
        <section>
          <h2>Image gallery</h2>
          <div className="project-grid">
            {images.map((image) => (
              <figure key={image.image_url}>
                <Art src={image.image_url} alt={image.alt_text} />
                <figcaption className="eyebrow">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section>
          <h2>Design decisions</h2>
          <p>{p.content.decisions || p.content.challenge}</p>
          <h3>Planned functionality</h3>
          <ul className="feature-list">
            {p.content.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h3>Conclusion</h3>
          <p>
            {p.content.conclusion ||
              "The proposed product flows would be the next focus of interactive prototyping."}
          </p>
        </section>
        <Neighbors base="/work/" previous={all[i - 1]} next={all[i + 1]} />
        {related.length > 0 && (
          <section>
            <h2>Related projects</h2>
            <div className="project-grid">
              {related.map((r) => (
                <ProjectCard key={r.slug} project={r} index={all.indexOf(r)} />
              ))}
            </div>
          </section>
        )}
      </div>
      <Callout similar />
    </>
  );
}
