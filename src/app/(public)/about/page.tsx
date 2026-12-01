import {
  Callout,
  PageHero,
  ProjectCard,
  SectionHeading,
  Tags,
} from "@/components/studio";
import { Process } from "@/components/motion";
import { technologies } from "@/lib/content";
import { projects } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "/about",
  "About",
  "Meet the independent design and development studio concept behind Nova Studio.",
);
const values = [
  "Creativity with purpose",
  "Quality over quantity",
  "Technology that solves real problems",
  "Transparent communication",
  "Continuous improvement",
];
export default async function About() {
  const work = await projects();
  return (
    <>
      <PageHero
        label="The studio"
        title="Good design is only the beginning."
        description="Nova Studio is an independent digital studio concept exploring what happens when strategy, craft and engineering share the same brief."
      />
      <section className="section section-alt">
        <div className="wrap detail-split">
          <div>
            <SectionHeading label="Our outlook" title="Useful by design." />
            <p>
              Our mission is to make digital experiences easier to understand
              and use. We see design and engineering as a shared practice, with
              creative decisions tested against real constraints.
            </p>
          </div>
          <div>
            <h3>Core values</h3>
            <ul className="feature-list">
              {values.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="wrap section">
        <SectionHeading label="How we work" title="From idea to impact." />
        <Process />
        <h3>Technology expertise</h3>
        <Tags items={technologies} />
      </div>
      <section className="section section-alt">
        <div className="wrap">
          <SectionHeading label="Concepts" title="Selected work." />
          <div className="project-grid">
            {work
              .filter((p) => p.featured)
              .slice(0, 2)
              .map((p) => (
                <ProjectCard key={p.slug} project={p} index={work.indexOf(p)} />
              ))}
          </div>
        </div>
      </section>
      <Callout />
    </>
  );
}
