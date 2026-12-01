"use client";

import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  Tooltip,
} from "chart.js";
import { BarChart3 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./dashboard.module.css";

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

const months = [
  { label: "Jul", design: 36, development: 46 },
  { label: "Aug", design: 44, development: 53 },
  { label: "Sep", design: 38, development: 58 },
  { label: "Oct", design: 58, development: 64 },
  { label: "Nov", design: 48, development: 72 },
  { label: "Dec", design: 54, development: 66 },
];

const series = [
  { key: "design", label: "Design", color: "var(--accent)" },
  {
    key: "development",
    label: "Development",
    color: "var(--chart-development)",
  },
] as const;

function chartColors() {
  const root = getComputedStyle(document.documentElement);
  const color = (property: string) => root.getPropertyValue(property).trim();
  return {
    accent: color("--accent"),
    muted: color("--muted"),
    line: color("--line"),
  };
}

export function HoursChart() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart<"bar"> | null>(null);
  const [visible, setVisible] = useState([true, true]);

  useEffect(() => {
    if (!canvas.current) return;
    const { accent, muted, line } = chartColors();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const chart = new Chart(canvas.current, {
      type: "bar",
      data: {
        labels: months.map((month) => month.label),
        datasets: series.map(({ key, label }, index) => ({
          label,
          data: months.map((month) => month[key]),
          backgroundColor: index === 0 ? accent : "#34bfa9",
          borderRadius: 4,
          maxBarThickness: 26,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: reduced ? false : { duration: 720, easing: "easeOutQuart" },
        interaction: { mode: "index", intersect: false },
        scales: {
          x: {
            grid: { display: false },
            border: { color: line },
            ticks: { color: muted, font: { size: 10 }, maxRotation: 0 },
          },
          y: {
            beginAtZero: true,
            suggestedMax: 80,
            grid: { color: line },
            border: { display: false },
            ticks: {
              color: muted,
              font: { size: 10 },
              maxTicksLimit: 5,
              callback: (value) => value + " h",
            },
          },
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: (item) =>
                item.dataset.label + ": " + item.formattedValue + " h",
            },
          },
        },
      },
    });
    chartRef.current = chart;
    const observer = new MutationObserver(() => {
      const colors = chartColors();
      chart.data.datasets[0].backgroundColor = colors.accent;
      chart.options.color = colors.muted;
      const scales = chart.options.scales;
      if (scales?.x?.ticks) scales.x.ticks.color = colors.muted;
      if (scales?.x?.border) scales.x.border.color = colors.line;
      if (scales?.y?.ticks) scales.y.ticks.color = colors.muted;
      if (scales?.y?.grid) scales.y.grid.color = colors.line;
      chart.update("none");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => {
      observer.disconnect();
      chartRef.current = null;
      chart.destroy();
    };
  }, []);

  function toggle(index: number) {
    const next = visible.map((shown, item) =>
      item === index ? !shown : shown,
    );
    if (!next.some(Boolean)) return;
    const chart = chartRef.current;
    chart?.setDatasetVisibility(index, next[index]);
    chart?.update();
    setVisible(next);
  }

  return (
    <section
      className={styles.panel}
      aria-labelledby="hours-title"
      data-dashboard-entry="3"
    >
      <div className={styles.panelHeading}>
        <div>
          <h2 id="hours-title">Studio hours</h2>
          <p>Design and development by month</p>
        </div>
        <BarChart3 aria-hidden="true" size={19} />
      </div>
      <div
        className={styles.chartLegend}
        role="group"
        aria-label="Chart series"
      >
        {series.map((item, index) => (
          <button
            type="button"
            key={item.key}
            aria-pressed={visible[index]}
            onClick={() => toggle(index)}
            disabled={visible[index] && visible.filter(Boolean).length === 1}
          >
            <span aria-hidden="true" style={{ backgroundColor: item.color }} />
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.chartCanvas}>
        <canvas
          ref={canvas}
          role="img"
          aria-label="Monthly design and development hours"
        />
      </div>
      <details className={styles.chartData}>
        <summary>View monthly values</summary>
        <dl>
          {months.map((month) => (
            <div key={month.label}>
              <dt>{month.label}</dt>
              <dd>
                {month.design} h design · {month.development} h development
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
