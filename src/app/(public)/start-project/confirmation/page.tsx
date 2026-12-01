import { Action, Label } from "@/components/studio";

export const metadata = {
  title: "Inquiry demo complete",
  robots: { index: false, follow: false },
};
export default function Confirmation() {
  return (
    <section className="success">
      <Label>Portfolio demo</Label>
      <h1>Demo submission complete.</h1>
      <p>The six-step project inquiry runs entirely in your browser.</p>
      <Action primary href="/work">
        Explore Our Work
      </Action>
    </section>
  );
}
