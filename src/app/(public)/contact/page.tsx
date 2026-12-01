import { ContactForm } from "@/components/forms";
import { Action, FAQ, PageHero, SectionHeading } from "@/components/studio";
import { settings } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Ask Nova Studio a question or tell us about a digital project.",
);
export default async function Contact() {
  const config = await settings();
  return (
    <>
      <PageHero
        label="Get in touch"
        title="Let’s talk."
        description="Tell us what you’re working on, ask a question or share an idea you’d like to explore."
      />
      <div className="wrap contact-layout">
        <ContactForm />
        <aside>
          <h3>Have a brief?</h3>
          <p>Share your goals, budget and timing in the project inquiry.</p>
          <Action primary href="/start-project">
            Start a Project
          </Action>
          {config.email && (
            <a className="text-link" href={"mailto:" + config.email}>
              {config.email}
            </a>
          )}
          {config.socials.map((s: string) => (
            <a className="text-link" key={s} href={s}>
              {new URL(s).hostname}
            </a>
          ))}
        </aside>
      </div>
      <section className="wrap section faq-layout">
        <SectionHeading label="Common questions" title="FAQ." />
        <FAQ />
      </section>
    </>
  );
}
