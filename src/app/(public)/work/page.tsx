import { PageHero } from "@/components/studio";
import { WorkListing } from "@/components/listings";
import { projects } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/work",
  "Work",
  "Explore six self-initiated digital product, website and design concepts.",
);
export default async function Work() {
  return (
    <>
      <PageHero
        label="Portfolio"
        title="Work with intent."
        description="Original concepts exploring how design and technology can make ambitious ideas clearer, more useful and more memorable."
      />
      <WorkListing items={await projects()} />
    </>
  );
}
