import seed from "./seed.json";

export type Section = { heading: string; text: string };
export type Project = Omit<(typeof seed.projects)[number], "content"> & {
  content: Omit<
    (typeof seed.projects)[number]["content"],
    "strategy" | "decisions" | "conclusion" | "mobile_mockup"
  > & {
    strategy?: string;
    decisions?: string;
    conclusion?: string;
    mobile_mockup?: string;
  };
} & {
  id?: string;
  seo_title?: string;
  seo_description?: string;
  live_url?: string | null;
};
export type Service = (typeof seed.services)[number] & {
  id?: string;
  seo_title?: string;
  seo_description?: string;
};
export type Post = Omit<(typeof seed.blog_posts)[number], "content"> & {
  content: Section[] | Record<string, unknown>;
  id?: string;
  seo_title?: string;
  seo_description?: string;
};
export type Settings = typeof seed.settings;
export { seed };

export const processSteps = [
  [
    "Discover",
    "Define the audience, constraints and outcomes. A concise brief gives everyone a shared definition of success.",
  ],
  [
    "Design",
    "Explore the information architecture, build interactive prototypes and turn the strongest direction into a visual system.",
  ],
  [
    "Develop",
    "Build the responsive product, integrate its services and test real journeys on a range of devices.",
  ],
  [
    "Launch",
    "Verify the release, deploy it and document how to maintain it. Keep a short, prioritized list of follow-up improvements.",
  ],
];

export const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
  "GSAP",
  "Lenis",
  "Playwright",
];

export const faq = [
  [
    "What services does Nova Studio offer?",
    "The studio designs and builds websites, interfaces, SaaS MVPs, AI integrations, automations and e-commerce experiences.",
  ],
  [
    "How does the development process work?",
    "We start with discovery, agree on a scope, prototype the experience, then build, test and prepare it for launch.",
  ],
  [
    "How long does a project take?",
    "A focused landing page and a full product have different timelines. Discovery clarifies scope, feedback milestones and any integration dependencies so we can estimate responsibly.",
  ],
  [
    "What technologies do you use?",
    "This portfolio uses Next.js, React, TypeScript, Tailwind CSS and GSAP. The tools for a client project depend on its goals and requirements.",
  ],
  [
    "Do you build AI-powered applications?",
    "Yes. Potential projects include document workflows, search and assistants with a defined evaluation process and human review where needed.",
  ],
  [
    "Can you work with existing designs?",
    "Yes. We review your design files, interaction states and responsive behavior before agreeing on implementation scope.",
  ],
  [
    "Do you provide ongoing support?",
    "Maintenance and post-launch improvements can be included in the scope. The handover documents how to run and update the project.",
  ],
  [
    "How can I start a project?",
    "Try the project inquiry with sample goals, a timeline and a budget. The contact page also includes a shorter demo form.",
  ],
];
