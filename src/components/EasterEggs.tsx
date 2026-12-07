"use client";

import { useEffect, useState } from "react";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];
const AWAY_TITLE = "Still here when you're ready ✦";

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/**
 * Page-wide easter eggs: a tab title that notices you leave, and a hidden
 * layout grid (press G or the Konami code).
 */
export const EasterEggs = () => {
  const [grid, setGrid] = useState(false);

  useEffect(() => {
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
