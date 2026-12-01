import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import {
  Action,
  ArticleCard,
  Callout,
  FAQ,
  Hero,
  Label,
  ProjectCard,
  SectionHeading,
  ServiceGrid,
} from "@/components/studio";
import { Process } from "@/components/motion";
import { technologies } from "@/lib/content";
import { posts, projects, services, settings } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const config = await settings();
  return pageMetadata(
    "/",
    config.seoTitle,
    config.seoDescription,
    config.sharingImage,
    true,
  );
}
export default async function Home() {
  const [work, offers, articles, config] = await Promise.all([
    projects(),
    services(),
    posts(),
    settings(),
  ]);
  const selected = (config.featuredProjects as string[]).length
    ? work.filter((p) => (config.featuredProjects as string[]).includes(p.slug))
    : work.filter((p) => p.featured);
  const journal = (config.featuredPosts as string[]).length
    ? articles.filter((p) =>
        (config.featuredPosts as string[]).includes(p.slug),
      )
    : articles.filter((p) => p.featured);
  return (
    <>
      <Hero available={config.available} />
      <section id="studio" className="wrap section intro" data-reveal>
        <div>
          <Label>01 / The studio</Label>
          <h2>
            Good design is only
            <br />
            the <em>beginning.</em>
          </h2>
        </div>
        <div className="intro-copy">
          <Asterisk aria-hidden="true" size={45} />
          <p>
            Nova Studio is an independent digital studio working across design,
            development and emerging technology. We take ambitious ideas from
            early questions to thoughtful digital experiences.
          </p>
          <Link className="text-link" href="/about">
            Meet the studio <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <SectionHeading
            label="02 / Portfolio"
            title="Selected Work."
            description="A selection of digital experiences, products and creative concepts."
          >
            <Action href="/work">View All Projects</Action>
          </SectionHeading>
          <div className="project-grid featured-grid">
            {selected.slice(0, 4).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
          {!selected.length && (
            <p className="empty">
              Featured projects will appear here when published.
            </p>
          )}
        </div>
      </section>
      <section className="wrap section">
        <SectionHeading
          label="03 / What we do"
          title="Everything you need to build what’s next."
        >
          <Action href="/services">Explore Services</Action>
        </SectionHeading>
        <ServiceGrid items={offers} />
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <SectionHeading
            label="04 / Our process"
            title="From idea to impact."
          />
          <Process />
        </div>
      </section>
      <section className="wrap section">
        <SectionHeading
          label="05 / Our stack"
          title="Built with modern technology."
        />
        <ul className="technology-grid">
          {technologies.map((t) => (
            <li key={t} data-reveal>
              {t}
            </li>
          ))}
        </ul>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <SectionHeading label="06 / Insights" title="Ideas worth sharing.">
            <Action href="/insights">Read the Journal</Action>
          </SectionHeading>
          <div className="articles-grid">
            {journal.slice(0, 3).map((p) => (
              <ArticleCard post={p} key={p.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section faq-layout">
        <SectionHeading label="07 / Common questions" title="FAQ." />
        <FAQ />
      </section>
      <Callout />
    </>
  );
}
