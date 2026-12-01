import { Label } from "@/components/studio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy",
  "Privacy information for the Nova Studio frontend demo.",
);
export default function Privacy() {
  return (
    <article className="legal">
      <Label>Portfolio demonstration</Label>
      <h1>Privacy information</h1>
      <h2>Demo forms</h2>
      <p>
        Use sample details to explore the contact form and project inquiry. The
        forms validate and process input in your browser. Form entries are never
        sent or saved by the demo.
      </p>
      <h2>Theme preference</h2>
      <p>
        The site uses browser storage to remember your light or dark theme
        preference.
      </p>
    </article>
  );
}
