"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { processSteps } from "@/lib/content";

export function PageMotion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;
    const activate = () => {
      void Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ])
        .then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const fine = matchMedia("(pointer: fine)").matches;
          const lenis = fine
            ? new Lenis({ autoRaf: true, anchors: true })
            : null;
          lenis?.on("scroll", ScrollTrigger.update);
          const context = gsap.context(() => {
            document
              .querySelectorAll<HTMLElement>("[data-reveal]")
              .forEach((el) => {
                if (el.getBoundingClientRect().top < innerHeight) return;
                gsap.from(el, {
                  opacity: 0,
                  y: 22,
                  duration: 0.62,
                  ease: "power2.out",
                  scrollTrigger: { trigger: el, start: "top 96%", once: true },
                });
              });
            if (fine)
              gsap.to("[data-orbit]", {
                yPercent: 12,
                scrollTrigger: {
                  trigger: ".hero",
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              });
          });
          cleanup = () => {
            context.revert();
            lenis?.destroy();
          };
        })
        .catch(() => {});
    };
    window.addEventListener("scroll", activate, { once: true, passive: true });
    if (scrollY > 100) {
      window.removeEventListener("scroll", activate);
      activate();
    }
    return () => {
      window.removeEventListener("scroll", activate);
      cancelled = true;
      cleanup();
    };
  }, [path]);
  return null;
}
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      className="magnetic"
      ref={ref}
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const rect = e.currentTarget.getBoundingClientRect();
        ref.current?.style.setProperty(
          "--mx",
          (e.clientX - rect.left - rect.width / 2) * 0.075 + "px",
        );
        ref.current?.style.setProperty(
          "--my",
          (e.clientY - rect.top - rect.height / 2) * 0.15 + "px",
        );
      }}
      onPointerLeave={() => {
        ref.current?.style.removeProperty("--mx");
        ref.current?.style.removeProperty("--my");
      }}
    >
      {children}
    </span>
  );
}
export function Process() {
  const [step, setStep] = useState(0);
  return (
    <div className="process" data-reveal>
      <div
        className="process-steps"
        aria-label="Development stages"
        style={
          {
            "--progress": (step / (processSteps.length - 1)) * 100 + "%",
          } as React.CSSProperties
        }
      >
        {processSteps.map(([name], i) => (
          <button
            type="button"
            aria-pressed={step === i}
            key={name}
            onClick={() => setStep(i)}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            {name}
          </button>
        ))}
      </div>
      <div key={step} className="process-copy" aria-live="polite">
        <h3>{processSteps[step][0]}</h3>
        <p>{processSteps[step][1]}</p>
      </div>
    </div>
  );
}
