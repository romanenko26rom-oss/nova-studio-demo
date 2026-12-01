"use client";
import { useEffect, useRef, useState } from "react";
export function ReadingTools() {
  const progress = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    const track = () => {
      const article = document.querySelector("[data-article]");
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const available = Math.max(1, rect.height - innerHeight * 0.5);
      progress.current?.style.setProperty(
        "transform",
        "scaleX(" +
          Math.max(
            0,
            Math.min(1, (innerHeight * 0.45 - rect.top) / available),
          ) +
          ")",
      );
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  return (
    <>
      <div
        className="reading-progress"
        style={{ transform: "scaleX(0)" }}
        ref={progress}
        aria-hidden="true"
      />
      <button
        className="text-link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href.split("#")[0]);
            setStatus("Link copied");
          } catch {
            setStatus("Copy from the address bar");
          }
        }}
      >
        Copy link
      </button>
      <span className="eyebrow" role="status">
        {status}
      </span>
    </>
  );
}
