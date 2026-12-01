import {
  Callout,
  PageHero,
  SectionHeading,
  ServiceGrid,
} from "@/components/studio";
import { Process } from "@/components/motion";
import { services } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/services",
  "Services",
  "Website development, design, SaaS, AI, automation and commerce services.",
);
export default async function Services() {
  return (
    <>
      <PageHero
        label="What we do"
        title="Everything you need to build what’s next."
        description="Strategy, design and implementation for ambitious websites and digital products."
      />
      <section className="wrap listing">
        <ServiceGrid items={await services()} />
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <SectionHeading label="Our process" title="From idea to impact." />
          <Process />
        </div>
      </section>
      <Callout />
    </>
  );
}
