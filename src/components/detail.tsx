import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Post, Project, Section } from "@/lib/content";
import { safeLink } from "@/lib/utils";
import { Art, Tags } from "./studio";

export function Breadcrumb({
  label,
  href,
  current,
}: {
  label: string;
  href: string;
  current: string;
}) {
  return (
    <nav className="wrap breadcrumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <ChevronRight size={14} />
      <Link href={href}>{label}</Link>
      <ChevronRight size={14} />
      <span aria-current="page">{current}</span>
    </nav>
  );
}
export function Neighbors({
  base,
  previous,
  next,
}: {
  base: string;
  previous?: { slug: string; title: string };
  next?: { slug: string; title: string };
}) {
  return (
    <nav className="prev-next" aria-label="More content">
      {previous && (
        <Link className="text-link" href={base + previous.slug}>
          ← {previous.title}
        </Link>
      )}
      {next && (
        <Link className="text-link" href={base + next.slug}>
          {next.title} →
        </Link>
      )}
    </nav>
  );
}
export function Mockups({ project }: { project: Project }) {
  return (
    <div className="gallery-grid">
      {[false, true].map((mobile) => (
        <figure
          className={"device " + (mobile ? "device-mobile" : "")}
          key={String(mobile)}
        >
          <Art
            src={
              mobile
                ? project.content.mobile_mockup || project.cover_image
                : project.cover_image
            }
            alt={
              project.title +
              " concept artwork in " +
              (mobile ? "mobile" : "desktop") +
              " composition"
            }
            sizes={mobile ? "288px" : "55vw"}
          />
          <p>{project.title}</p>
          <Tags items={project.content.features} />
          <figcaption className="eyebrow">
            {mobile ? "Mobile composition" : "Desktop composition"}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
type RichNode = {
  type?: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: RichNode[];
  content?: RichNode[];
};
function Rich({ node }: { node: RichNode }): React.ReactNode {
  if (node.type === "text") {
    return (node.marks || []).reduce<React.ReactNode>((child, mark) => {
      switch (mark.type) {
        case "bold":
          return <strong>{child}</strong>;
        case "italic":
          return <em>{child}</em>;
        case "underline":
          return <u>{child}</u>;
        case "strike":
          return <s>{child}</s>;
        case "code":
          return <code>{child}</code>;
        case "link": {
          const href = safeLink(mark.attrs?.href);
          return href ? (
            <a href={href} rel="noreferrer">
              {child}
            </a>
          ) : (
            child
          );
        }
        default:
          return child;
      }
    }, node.text || "");
  }
  const content = node.content?.map((child, i) => (
    <Rich node={child} key={i} />
  ));
  switch (node.type) {
    case "doc":
      return content;
    case "paragraph":
      return <p>{content}</p>;
    case "heading":
      return node.attrs?.level === 3 ? <h3>{content}</h3> : <h2>{content}</h2>;
    case "bulletList":
      return <ul>{content}</ul>;
    case "orderedList":
      return (
        <ol
          start={
            typeof node.attrs?.start === "number" ? node.attrs.start : undefined
          }
        >
          {content}
        </ol>
      );
    case "listItem":
      return <li>{content}</li>;
    case "blockquote":
      return <blockquote>{content}</blockquote>;
    case "codeBlock":
      return (
        <pre>
          <code>{content}</code>
        </pre>
      );
    case "hardBreak":
      return <br />;
    case "horizontalRule":
      return <hr />;
    default:
      return null;
  }
}
export function articleHeadings(content: Post["content"]) {
  return Array.isArray(content)
    ? content.map((s, i) => ({ id: "section-" + (i + 1), title: s.heading }))
    : ((content as RichNode).content || []).flatMap((node, i) =>
        node.type === "heading"
          ? [
              {
                id: "section-" + (i + 1),
                title: (node.content || []).map((n) => n.text || "").join(""),
              },
            ]
          : [],
      );
}
export function ArticleBody({ content }: { content: Post["content"] }) {
  if (Array.isArray(content))
    return content.map((s: Section, i) => (
      <section key={i} id={"section-" + (i + 1)}>
        <h2>{s.heading}</h2>
        <p>{s.text}</p>
      </section>
    ));
  return ((content as RichNode).content || []).map((n, i) =>
    n.type === "heading" ? (
      <div key={i} id={"section-" + (i + 1)}>
        <Rich node={n} />
      </div>
    ) : (
      <Rich node={n} key={i} />
    ),
  );
}
