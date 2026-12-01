import { ProjectInquiry } from "@/components/forms";
import { PageHero } from "@/components/studio";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "/start-project",
  "Start a Project",
  "Tell Nova Studio about your project in six guided steps.",
);
export default function StartProject() {
  return (
    <>
      <PageHero
        label="Project inquiry"
        title="Let’s build what’s next."
        description="Explore the inquiry process with sample goals, a timeline, and a budget. You can review your answers at the end."
      />
      <ProjectInquiry />
    </>
  );
}
