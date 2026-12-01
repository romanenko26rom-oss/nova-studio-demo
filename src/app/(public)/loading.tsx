export default function Loading() {
  return (
    <div className="wrap listing" aria-busy="true" aria-label="Loading content">
      <div className="page-hero">
        <div className="skeleton" />
      </div>
      <div className="project-grid">
        <div className="skeleton" />
        <div className="skeleton" />
      </div>
    </div>
  );
}
