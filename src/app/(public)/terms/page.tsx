import { Label } from "@/components/studio";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "/terms",
  "Terms",
  "Terms and website information for the Nova Studio portfolio demonstration.",
);
export default function Terms() {
  return (
    <article className="legal">
      <Label>Demonstration template · November 2026</Label>
      <h1>Website terms</h1>
      <p>
        This demonstration template requires review and adaptation before
        commercial use.
      </p>
      <h2>Portfolio concepts</h2>
      <p>
        Nova Studio presents self-initiated design and engineering concepts.
        Case studies describe proposed experiences and illustrative design
        decisions.
      </p>
      <h2>Project inquiries</h2>
      <p>
        The inquiry illustrates how a project brief can be structured. Enter
        sample details to try it.
      </p>
      <h2>Use of this site</h2>
      <p>
        Explore the portfolio and its sample interactions for demonstration
        purposes.
      </p>
    </article>
  );
}
