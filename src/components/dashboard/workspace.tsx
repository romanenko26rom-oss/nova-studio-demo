"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Clock3,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Search,
  Sparkles,
} from "lucide-react";
import { Logo, ThemeToggle } from "@/components/navigation";
import styles from "./dashboard.module.css";
import { CountUp } from "./count-up";
import { HoursChart } from "./hours-chart";

const sections = [
  { title: "Overview", anchor: "overview", Icon: LayoutDashboard },
  { title: "Projects", anchor: "projects", Icon: FolderKanban },
  { title: "Capacity", anchor: "capacity", Icon: Clock3 },
  { title: "Activity", anchor: "activity", Icon: Activity },
];

const metrics = [
  {
    label: "Active projects",
    value: 6,
    digits: 2,
    note: "Across 3 workstreams",
    Icon: FolderKanban,
  },
  {
    label: "New inquiries",
    value: 8,
    digits: 2,
    note: "This month",
    Icon: Mail,
  },
  {
    label: "Deliverables",
    value: 14,
    note: "Completed this month",
    Icon: Sparkles,
  },
  {
    label: "Booked hours",
    value: 96,
    note: "Out of 140 hours",
    Icon: Clock3,
  },
];

const lanes = [
  { title: "Discovery", count: 2, color: "var(--accent)" },
  { title: "In design", count: 3, color: "var(--accent)" },
  { title: "In build", count: 1, color: "#34bfa9" },
];

const activity = [
  {
    id: "NS-106",
    name: "Homepage concept review",
    project: "Neural AI",
    status: "Completed",
    date: "Dec 1, 2026",
  },
  {
    id: "NS-105",
    name: "Discovery brief received",
    project: "EstateFlow",
    status: "New",
    date: "Nov 30, 2026",
  },
  {
    id: "NS-104",
    name: "Dashboard layout exploration",
    project: "Finora",
    status: "In progress",
    date: "Nov 28, 2026",
  },
  {
    id: "NS-103",
    name: "Responsive prototype",
    project: "Maison",
    status: "Completed",
    date: "Nov 26, 2026",
  },
  {
    id: "NS-102",
    name: "Editorial moodboard",
    project: "Élan",
    status: "In progress",
    date: "Nov 24, 2026",
  },
];

const filters = ["All statuses", "New", "In progress", "Completed"];
const featured = [
  {
    name: "Neural AI",
    slug: "neural-ai",
    type: "Product design",
    image: "/images/neural-ai.webp",
  },
  {
    name: "EstateFlow",
    slug: "estateflow",
    type: "Brand and web",
    image: "/images/estateflow.webp",
  },
];

function ActivityStatus({ status }: { status: string }) {
  return (
    <span className={styles.status} data-status={status}>
      <i aria-hidden="true" />
      {status}
    </span>
  );
}

function RecentActivity() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(filters[0]);
  const normalized = search.trim().toLowerCase();
  const results = activity.filter(
    (row) =>
      (status === filters[0] || row.status === status) &&
      [row.name, row.project, row.id].some((value) =>
        value.toLowerCase().includes(normalized),
      ),
  );
  return (
    <section
      id="activity"
      className={styles.panel}
      aria-labelledby="activity-title"
      data-dashboard-entry="6"
    >
      <div className={styles.activityHeader}>
        <div>
          <h2 id="activity-title">Recent activity</h2>
          <p>Latest updates across the studio</p>
        </div>
        <div className={styles.activityControls}>
          <label className={styles.search}>
            <span className="sr-only">Search activity</span>
            <Search aria-hidden="true" size={16} />
            <input
              type="search"
              value={search}
              placeholder="Search activity"
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label>
            <span className="sr-only">Filter by status</span>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              {filters.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div
        className={styles.tableScroll}
        role="region"
        aria-labelledby="activity-title"
        tabIndex={0}
      >
        <table aria-labelledby="activity-title">
          <thead>
            <tr>
              {["Reference", "Activity", "Project", "Status", "Date"].map(
                (value) => (
                  <th key={value} scope="col">
                    {value}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {results.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.name}</td>
                <td>{row.project}</td>
                <td>
                  <ActivityStatus status={row.status} />
                </td>
                <td>{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {results.length === 0 && (
        <p className={styles.empty} role="status">
          No activity matches those filters.
        </p>
      )}
      {results.length > 0 && (
        <ul
          className={styles.activityList}
          aria-label="Recent activity on mobile"
        >
          {results.map((row) => (
            <li key={row.id}>
              <div>
                <strong>{row.name}</strong>
                <ActivityStatus status={row.status} />
              </div>
              <p>
                {row.project} · {row.id}
              </p>
              <p>{row.date}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  return (
    <div className={styles.workspace} data-dashboard-entry="0">
      <header className={styles.workspaceHeader}>
        <Logo />
        <span className={styles.sampleLabel}>
          <i /> Sample data
        </span>
        <div className={styles.workspaceActions}>
          <ThemeToggle />
          <button type="button" className={styles.signOut} onClick={onSignOut}>
            <LogOut aria-hidden="true" size={16} /> Sign out
          </button>
        </div>
      </header>
      <aside className={styles.rail}>
        <nav aria-label="Dashboard navigation">
          {sections.map(({ title, anchor, Icon }) => (
            <a key={anchor} href={"#" + anchor}>
              <Icon size={18} aria-hidden="true" />
              <span>{title}</span>
            </a>
          ))}
        </nav>
        <Link href="/" className={styles.portfolioExit}>
          <ArrowUpRight aria-hidden="true" size={17} />
          <span>Portfolio</span>
        </Link>
      </aside>
      <main id="main-content" className={styles.workspaceMain}>
        <div className={styles.welcome} id="overview" data-dashboard-entry="0">
          <p className="eyebrow">Studio workspace</p>
          <h1>Studio dashboard</h1>
          <p>Track project progress, studio capacity, and recent activity.</p>
        </div>
        <div className={styles.overviewGrid}>
          <section
            id="projects"
            className={styles.panel}
            aria-labelledby="pipeline-title"
            data-dashboard-entry="1"
          >
            <div className={styles.panelHeading}>
              <div>
                <h2 id="pipeline-title">Project pipeline</h2>
                <p>Current work in the studio</p>
              </div>
              <FolderKanban aria-hidden="true" size={19} />
            </div>
            <p className={styles.pipelineNumber}>
              <CountUp value={6} digits={2} /> <span>active projects</span>
            </p>
            <div className={styles.pipelineTrack} aria-hidden="true">
              {lanes.map((lane) => (
                <span
                  key={lane.title}
                  style={{ flex: lane.count, backgroundColor: lane.color }}
                />
              ))}
            </div>
            <dl className={styles.lanes}>
              {lanes.map((lane) => (
                <div key={lane.title}>
                  <dt>{lane.title}</dt>
                  <dd>
                    <CountUp value={lane.count} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section className={styles.metrics} aria-label="Studio metrics">
            {metrics.map(({ label, value, digits, note, Icon }, index) => (
              <article
                key={label}
                className={styles.metric}
                data-dashboard-entry={index + 2}
              >
                <div>
                  <h2>{label}</h2>
                  <Icon size={16} aria-hidden="true" />
                </div>
                <strong>
                  <CountUp value={value} digits={digits} />
                </strong>
                <p>{note}</p>
              </article>
            ))}
          </section>
          <HoursChart />
        </div>
        <div className={styles.detailGrid}>
          <div className={styles.detailStack}>
            <section
              id="capacity"
              className={styles.panel}
              aria-labelledby="capacity-title"
              data-dashboard-entry="4"
            >
              <div className={styles.panelHeading}>
                <div>
                  <h2 id="capacity-title">Monthly capacity</h2>
                  <p>December planning</p>
                </div>
                <Clock3 size={18} aria-hidden="true" />
              </div>
              <progress
                className={styles.progress}
                value={96}
                max={140}
                aria-labelledby="capacity-title"
              />
              <p className={styles.capacityCopy}>
                <strong>
                  <CountUp value={96} /> h booked
                </strong>
                <span>
                  <CountUp value={140} /> h available
                </span>
              </p>
            </section>
            <section
              className={styles.panel}
              aria-labelledby="featured-title"
              data-dashboard-entry="5"
            >
              <div className={styles.panelHeading}>
                <div>
                  <h2 id="featured-title">Featured concepts</h2>
                  <p>From the public portfolio</p>
                </div>
                <Link className="text-link" href="/work/">
                  View work <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className={styles.featuredCards}>
                {featured.map((project) => (
                  <Link
                    className={styles.featuredCard}
                    key={project.name}
                    href={"/work/" + project.slug + "/"}
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, #09090b22, #09090bf5), url('" +
                        project.image +
                        "')",
                    }}
                  >
                    <span>{project.type}</span>
                    <strong>{project.name}</strong>
                  </Link>
                ))}
              </div>
            </section>
          </div>
          <RecentActivity />
        </div>
      </main>
    </div>
  );
}
