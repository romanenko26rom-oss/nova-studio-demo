import Link from "next/link";
import { BackToTop, Header, Logo, ThemeToggle } from "@/components/navigation";
import { dashboardLink, links } from "@/lib/navigation";
import { PageMotion } from "@/components/motion";
import { services, settings } from "@/lib/queries";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [config, offers] = await Promise.all([settings(), services()]);
  return (
    <>
      <PageMotion />
      <Header settings={config} />
      <main id="main-content">{children}</main>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Logo name={config.name} />
              <p>{config.description}</p>
              <ThemeToggle />
            </div>
            <div>
              <p className="eyebrow">Explore</p>
              {[...links, ["Contact", "/contact"], dashboardLink].map(
                ([title, href]) => (
                  <Link key={href} href={href}>
                    {title}
                  </Link>
                ),
              )}
            </div>
            <div>
              <p className="eyebrow">Services</p>
              {offers.map((s) => (
                <Link key={s.slug} href={"/services/" + s.slug}>
                  {s.title}
                </Link>
              ))}
            </div>
            <div>
              <p className="eyebrow">Get in touch</p>
              <Link href="/start-project">Start a Project</Link>
              {config.email && (
                <a href={"mailto:" + config.email}>{config.email}</a>
              )}
              {config.socials.map((s: string) => (
                <a key={s} href={s}>
                  {new URL(s).hostname}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {config.name}. {config.footer}
            </span>
            <div>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <BackToTop />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
