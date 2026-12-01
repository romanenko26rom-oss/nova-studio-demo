import { JournalListing } from "@/components/listings";
import { PageHero } from "@/components/studio";
import { posts } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "/insights",
  "Insights",
  "Notes on design, development, automation and building digital products.",
);
export default async function Insights() {
  return (
    <>
      <PageHero
        label="Studio journal"
        title="Ideas worth sharing."
        description="Practical notes on designing, developing and maintaining useful digital products."
      />
      <JournalListing items={await posts()} />
    </>
  );
}
