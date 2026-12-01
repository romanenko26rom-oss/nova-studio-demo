"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Settings } from "@/lib/content";

import { dashboardLink, links, startProjectLink } from "@/lib/navigation";
export function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      ✳
    </span>
  );
}
export function Logo({ name = "Nova Studio" }: { name?: string }) {
  return (
    <Link className="brand" href="/" aria-label={name + " home"}>
      <Mark />
      <span>{name}</span>
    </Link>
  );
}

function subscribe(update: () => void) {
  window.addEventListener("nova-theme", update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener("nova-theme", update);
    window.removeEventListener("storage", update);
  };
}
export function ThemeToggle() {
  const light = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("nova-theme", theme);
    } catch {}
    window.dispatchEvent(new Event("nova-theme"));
  }
  return (
    <button
      className="icon-button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
    >
      {light ? <Moon size={17} /> : <Sun size={17} />}
    </button>
  );
}

export function Header({ settings }: { settings: Settings }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () =>
      header.current?.toggleAttribute("data-scrolled", scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <header ref={header} className="header">
      <div className="nav-inner wrap">
        <Logo name={settings.name} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {[...links, startProjectLink].map(([name, url]) => (
            <Link
              aria-current={active(url) ? "page" : undefined}
              key={url}
              href={url}
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link href={dashboardLink[1]} className="nav-cta nav-dashboard">
            {dashboardLink[0]} <ArrowUpRight size={16} />
          </Link>
          <button
            className="icon-button menu-trigger"
            aria-label="Open menu"
            onClick={() => dialog.current?.showModal()}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="mobile-menu" aria-label="Main navigation">
        <div className="menu-head">
          <Logo name={settings.name} />
          <button
            className="icon-button"
            aria-label="Close menu"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {[
            ...links,
            ["Contact", "/contact"],
            startProjectLink,
            dashboardLink,
          ].map(([name, url], i) => (
            <Link
              key={url}
              href={url}
              className={
                url === dashboardLink[1] ? "mobile-dashboard" : undefined
              }
              style={{ animationDelay: i * 45 + "ms" }}
              aria-current={active(url) ? "page" : undefined}
              onClick={() => dialog.current?.close()}
            >
              {name}
              <ArrowUpRight size={22} />
            </Link>
          ))}
        </nav>
        {settings.email && (
          <a href={"mailto:" + settings.email}>{settings.email}</a>
        )}
        <div className="tags">
          {settings.socials.map((social: string) => (
            <a key={social} href={social}>
              {new URL(social).hostname}
            </a>
          ))}
        </div>
      </dialog>
    </header>
  );
}

export function BackToTop() {
  return (
    <button
      className="text-link"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        })
      }
    >
      Back to top ↑
    </button>
  );
}
