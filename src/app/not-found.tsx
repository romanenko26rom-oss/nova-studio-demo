import { Action, Label } from "@/components/studio";
export default function NotFound() {
  return (
    <main id="main-content" className="error-page">
      <Label>404 / Page not found</Label>
      <h1>Looks like this page went exploring.</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <div className="hero-actions">
        <Action href="/" primary>
          Back to Home
        </Action>
        <Action href="/work">Explore Our Work</Action>
      </div>
    </main>
  );
}
