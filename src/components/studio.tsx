import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Layers3,
  PenTool,
  ShoppingBag,
  Sparkles,
  Workflow,
} from "lucide-react";
import { faq, type Post, type Project, type Service } from "@/lib/content";
import { Magnetic } from "./motion";
import { Art } from "./art";
import { FaqAccordion } from "./faq";
export { Art } from "./art";

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="label-slash">{"//"}</span> {children}
    </span>
  );
}
export function Action({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <Magnetic>
      <Link
        href={href}
        className={
          primary ? "button button-primary" : "button button-secondary"
        }
      >
        {children}
        <ArrowUpRight size={18} />
      </Link>
    </Magnetic>
  );
}
export function PageHero({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-hero wrap">
      <Label>{label}</Label>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function SectionHeading({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-head" data-reveal>
      <div>
        <Label>{label}</Label>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link className="project-card" href={"/work/" + project.slug} data-reveal>
      <div className="project-cover">
        <Art
          src={project.cover_image}
          alt={project.title + " concept artwork"}
        />
        <span className="project-number">
          {String(index + 1).padStart(2, "0")} /{" "}
          {project.featured ? "FEATURED CONCEPT" : "CONCEPT"}
        </span>
        <span className="preview-arrow">
          <ArrowUpRight size={23} />
        </span>
      </div>
      <div className="project-info">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.short_description}</p>
        </div>
        <span className="eyebrow">{project.project_year}</span>
      </div>
    </Link>
  );
}
const icons = {
  code: Braces,
  design: PenTool,
  layers: Layers3,
  spark: Sparkles,
  workflow: Workflow,
  shop: ShoppingBag,
};
export function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <div className="service-grid">
      {items.map((service, i) => {
        const Icon = icons[service.icon as keyof typeof icons] || Sparkles;
        return (
          <Link
            data-reveal
            className="service-card"
            key={service.slug}
            href={"/services/" + service.slug}
          >
            <div className="service-card-top">
              <Icon />
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div>
              <h3>{service.title}</h3>
              <p>{service.short_description}</p>
              <Tags items={service.technologies} />
            </div>
            <ArrowUpRight className="service-arrow" size={20} />
          </Link>
        );
      })}
    </div>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function DateLabel({ date }: { date: string | null }) {
  return (
    date && (
      <time dateTime={date}>
        {new Intl.DateTimeFormat("en", {
          dateStyle: "medium",
          timeZone: "UTC",
        }).format(new Date(date))}
      </time>
    )
  );
}
export function ArticleCard({ post }: { post: Post }) {
  return (
    <Link className="article-card" href={"/insights/" + post.slug} data-reveal>
      <Art src={post.cover_image} alt="" />
      <p className="eyebrow article-meta">
        <span>{post.category}</span>
        <DateLabel date={post.published_at} />
        <span>{post.reading_time} min</span>
      </p>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="text-link">
        Read article <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}
export function FAQ({ items = faq }: { items?: string[][] }) {
  return <FaqAccordion items={items} />;
}

export function Callout({ similar = false }: { similar?: boolean }) {
  return (
    <section className="callout">
      <div className="wrap callout-content" data-reveal>
        <Label>Let’s collaborate</Label>
        <h2>
          Have something
          <br />
          ambitious in mind?
        </h2>
        <p>Let’s turn your next idea into something exceptional.</p>
        <Action href="/start-project" primary>
          {similar ? "Start a Similar Project" : "Start a Project"}
        </Action>
      </div>
    </section>
  );
}
export function Hero({ available }: { available: boolean }) {
  return (
    <section className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-image" data-orbit>
        <Image
          src="/images/orbit-transparent.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 760px) 100vw, 65vw"
        />
      </div>
      <div className="wrap hero-content">
        <div className="hero-label">
          <span className="plus-mark">✳</span> INDEPENDENT DIGITAL STUDIO
        </div>
        <h1>
          <span>Digital experiences.</span>
          <span>Built for what’s next.</span>
        </h1>
        <p>
          We combine strategy, design and technology to create exceptional
          websites, digital products and intelligent solutions.
        </p>
        <div className="hero-actions">
          <Action href="/work" primary>
            Explore Our Work
          </Action>
          <Action href="/start-project">Start a Project</Action>
        </div>
      </div>
      <div className="wrap hero-bottom">
        <a href="#studio" className="scroll-link">
          <ArrowDown size={16} /> Scroll to explore
        </a>
        <span className="hero-index" aria-hidden="true">
          DESIGN / DEVELOPMENT / TECHNOLOGY
        </span>
        <span className="availability">
          <i className={available ? "available" : ""} />
          {available ? "Available for projects" : "Currently at capacity"}
        </span>
      </div>
    </section>
  );
}
