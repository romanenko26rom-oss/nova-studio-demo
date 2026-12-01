"use client";
import { useState } from "react";
import { Grid2X2, List, Search } from "lucide-react";
import { ArticleCard, ProjectCard } from "./studio";
import type { Post, Project } from "@/lib/content";

const workCategories = [
  "Web Development",
  "UI/UX Design",
  "SaaS",
  "E-commerce",
  "Artificial Intelligence",
  "Branding",
];
function SearchBar({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: (value: string) => void;
}) {
  return (
    <label>
      <Search size={19} aria-hidden="true" />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  );
}
function Filters({
  items,
  selected,
  change,
  all,
}: {
  items: string[];
  selected: string;
  change: (value: string) => void;
  all: string;
}) {
  return (
    <div className="filters" aria-label="Filter by category">
      {[all, ...items].map((c) => (
        <button
          type="button"
          className="filter"
          key={c}
          aria-pressed={selected === c}
          onClick={() => change(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
function Empty({ reset }: { reset: () => void }) {
  return (
    <div className="empty">
      <p role="status">No results match these filters.</p>
      <button className="text-link" onClick={reset}>
        Clear filters
      </button>
    </div>
  );
}
export function WorkListing({ items }: { items: Project[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Projects");
  const [list, setList] = useState(false);
  const matches = items.filter(
    (p) =>
      (category === "All Projects" || p.content.tags.includes(category)) &&
      [p.title, ...p.technologies]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return (
    <section className="wrap listing" aria-label="Project portfolio">
      <div className="controls">
        <SearchBar
          label="Search projects or tech"
          value={search}
          change={setSearch}
        />
        <button
          className="icon-button"
          aria-pressed={!list}
          aria-label="Grid view"
          onClick={() => setList(false)}
        >
          <Grid2X2 size={18} />
        </button>
        <button
          className="icon-button"
          aria-pressed={list}
          aria-label="List view"
          onClick={() => setList(true)}
        >
          <List size={20} />
        </button>
      </div>
      <Filters
        items={workCategories}
        selected={category}
        change={setCategory}
        all="All Projects"
      />
      {matches.length ? (
        <div
          className={"project-grid results-swap " + (list ? "list-view" : "")}
          key={category}
        >
          {matches.map((p) => (
            <ProjectCard project={p} index={items.indexOf(p)} key={p.slug} />
          ))}
        </div>
      ) : (
        <Empty
          reset={() => {
            setCategory("All Projects");
            setSearch("");
          }}
        />
      )}
    </section>
  );
}
export function JournalListing({ items }: { items: Post[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Articles");
  const [limit, setLimit] = useState(4);
  const categories = Array.from(new Set(items.map((p) => p.category)));
  const matches = items.filter(
    (p) =>
      (category === "All Articles" || p.category === category) &&
      [p.title, p.excerpt, p.category]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const showFeatured = category === "All Articles" && !search.trim();
  const featured = showFeatured ? matches.find((p) => p.featured) : undefined;
  const rest = matches.filter((p) => p !== featured);
  return (
    <section className="wrap listing" aria-label="Studio journal">
      <div className="controls">
        <SearchBar
          label="Search articles"
          value={search}
          change={(value) => {
            setSearch(value);
            setLimit(4);
          }}
        />
      </div>
      <Filters
        items={categories}
        selected={category}
        change={(value) => {
          setCategory(value);
          setLimit(4);
        }}
        all="All Articles"
      />
      {featured && (
        <div className="featured-article">
          <p className="eyebrow">Featured article</p>
          <ArticleCard post={featured} />
        </div>
      )}
      {matches.length ? (
        <div className="articles-grid">
          {rest.slice(0, limit).map((p) => (
            <ArticleCard key={p.slug} post={p} />
          ))}
        </div>
      ) : (
        <Empty
          reset={() => {
            setCategory("All Articles");
            setSearch("");
            setLimit(4);
          }}
        />
      )}
      {rest.length > limit && (
        <button
          className="button button-secondary more-button"
          onClick={() => setLimit(limit + 4)}
        >
          Load more
        </button>
      )}
    </section>
  );
}
