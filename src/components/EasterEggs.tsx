"use client";

import { useEffect, useState } from "react";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];
const AWAY_TITLE = "Still here when you're ready ✦";

// Module-level, so React's dev-mode double effect doesn't print it twice.
let greeted = false;

const greet = () => {
  if (greeted) return;
  greeted = true;
  console.log(
    "%cIbrahim Muhammad%c\nFrontend developer. This site is hand-built with Next.js, Tailwind CSS and GSAP.\n%cPsst: try the Konami code ↑↑↓↓←→←→BA (or press G).",
    // The name is a small card in the site's own colors, so it reads on light and
    // dark DevTools alike; the other lines take the console theme's text color.
    "font: 500 24px/1.2 Inter, system-ui, sans-serif; letter-spacing: -0.04em; color: #1c1c1a; background: #f4f4f2; padding: 8px 16px; border-radius: 4px;",
    "font: 400 13px/1.6 Inter, system-ui, sans-serif;",
    "font: italic 400 13px/1.6 Georgia, serif;"
  );
};

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/**
 * Page-wide easter eggs: a console note for developers, a tab title that
 * notices you leave, and a hidden layout grid (press G or the Konami code).
 */
export const EasterEggs = () => {
  const [grid, setGrid] = useState(false);

  useEffect(() => {
    greet();

    let savedTitle = document.title;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        savedTitle = document.title;
        document.title = AWAY_TITLE;
      } else {
        document.title = savedTitle;
      }
    };

    let keys: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || isTyping(e.target)) return;
      keys = [...keys, e.key].slice(-KONAMI.length);
      if (keys.join() === KONAMI.join()) {
        keys = [];
        setGrid((on) => !on);
      } else if (e.key === "g" || e.key === "G") {
        setGrid((on) => !on);
      } else if (e.key === "Escape") {
        setGrid(false);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!grid) return null;

  return (
    <div
      data-grid-overlay
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0 7px, rgb(28 28 26 / 0.06) 7px 8px)",
      }}
    >
      <div className="page-shell h-full grid grid-cols-12 gap-x-6">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="bg-ink/5" />
        ))}
      </div>
      <span className="absolute bottom-4 left-6 md:left-12 bg-paper px-2 py-1 text-label font-medium">
        12 columns · 24px gutter · 8px baseline
      </span>
    </div>
  );
};
