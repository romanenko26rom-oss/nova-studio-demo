import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/detail";
import { Callout, FAQ, PageHero, ProjectCard, Tags } from "@/components/studio";
import { Process } from "@/components/motion";
import { projects, services } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
export function generateStaticParams() {
  return services().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = (await services()).find((x) => x.slug === slug);
  return s
    ? pageMetadata(
        "/services/" + slug,
        s.seo_title || s.title,
        s.seo_description || s.short_description,
      )
    : {};
}
export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const [all, work] = await Promise.all([services(), projects()]);
  const s = all.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = work
    .map((p, i) => ({
      p,
      i,
      score: p.technologies.filter((t) => s.technologies.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
  return (
    <>
      <Breadcrumb label="Services" href="/services" current={s.title} />
      <PageHero
        label="Studio service"
        title={s.title}
        description={s.short_description}
      />
      <div className="wrap content-flow">
        <section className="detail-split">
          <div>
            <h2>Overview</h2>
            <p>{s.content.overview}</p>
            <h3>What you get</h3>
            <p>{s.content.benefit}</p>
          </div>
          <div>
            <h2>Toolkit</h2>
            <Tags items={s.technologies} />
          </div>
        </section>
        <section>
          <h2>Deliverables</h2>
          <ul className="feature-list">
            {s.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Development process</h2>
          <Process />
        </section>
        {related.length > 0 && (
          <section>
            <h2>Related work</h2>
            <div className="project-grid">
              {related.map(({ p, i }) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </section>
        )}
        <section>
          <h2>Common questions</h2>
          <FAQ items={s.faqs.map((f) => [f.heading, f.text])} />
        </section>
      </div>
      <Callout />
    </>
  );
}
