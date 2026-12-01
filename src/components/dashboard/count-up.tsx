"use client";

import { animate } from "motion";
import { useEffect, useRef } from "react";

export function CountUp({
  value,
  digits = 1,
}: {
  value: number;
  digits?: number;
}) {
  const number = useRef<HTMLSpanElement>(null);
  const finalValue = String(value).padStart(digits, "0");

  useEffect(() => {
    const target = number.current;
    if (
      !target ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const animation = animate(0, value, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (current) => {
        target.textContent = String(Math.round(current)).padStart(digits, "0");
      },
    });
    return () => animation.stop();
  }, [digits, value]);

  return (
    <>
      <span ref={number} aria-hidden="true" className="dashboard-number">
        {finalValue}
      </span>
      <span className="sr-only">{finalValue}</span>
    </>
  );
}
