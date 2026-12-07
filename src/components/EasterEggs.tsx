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
 * layout grid (press G or the Konami code). The hero's eggs (the name ripple
 * and the secret word) live with the hero animation in app/page.tsx.
 */
export const EasterEggs = () => {
  const [showGrid, setShowGrid] = useState(false);

  useEffect(() => {
    let savedTitle = document.title;
    // Leaving or closing the page also fires "hidden"; pagehide comes first, so
    // the real title is what gets saved to history and Recently Closed.
    let leaving = false;
    const onPageHide = () => {
      leaving = true;
    };
    const onPageShow = () => {
      leaving = false;
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (leaving) return;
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
        setShowGrid((on) => !on);
      } else if (e.key === "g" || e.key === "G") {
        setShowGrid((on) => !on);
      } else if (e.key === "Escape") {
        setShowGrid(false);
      }
    };

    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!showGrid) return null;

  return (
    <div
      data-grid-overlay
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0 7px, color-mix(in srgb, var(--color-ink) 6%, transparent) 7px 8px)",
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
