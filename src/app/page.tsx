"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { Header, EditorialSection, Rise, Rule } from "@/components/Shared";
import { EasterEggs } from "@/components/EasterEggs";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  useGSAP,
  FULL_MOTION,
  REDUCED_MOTION,
} from "@/lib/gsap";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const EMAIL = "im.7249000@gmail.com";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/IBRAHIM-CODEK" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ibrahim-muhammad-06211234a/" },
];

/** Core skills, shown large. */
const STACK = [
  { label: "Frontend", items: ["React.js", "Next.js", "HTML / CSS", "Tailwind CSS"] },
  { label: "Languages", items: ["JavaScript"] },
  { label: "Tools & Other", items: ["Git", "GitHub", "Postman"] },
];

/** Foundational knowledge: listed, but deliberately quiet. */
const FAMILIAR = [
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "Next.js API Routes", "REST API Design", "Websocket"],
  },
  {
    label: "Database & ORM",
    items: ["SQL", "PostgreSQL", "MySQL", "MongoDB", "Mongoose", "Prisma ORM"],
  },
];

/**
 * Project copy: one plain sentence on what it is, then what a visitor would see
 * and use. Backend detail stays muted (see the "quiet" tech list).
 */
const PROJECTS = [
  {
    title: "Planora",
    category: "Next.js / Dashboard UI",
    summary:
      "An AI-powered project management app where teams plan their work and see who is working on what.",
    points: [
      "Dashboards and task boards that show each person's workload at a glance.",
      "Role-based access, so every team member only sees and does what their role allows.",
    ],
    tech: ["Next.js"],
    quietTech: ["PostgreSQL", "Prisma ORM"],
    link: "https://github.com/IBRAHIM-CODEK/Planora/tree/new-repo",
  },
  {
    title: "Form Factor",
    category: "React / Admin UI",
    summary:
      "A gym management app that helps staff keep track of members, check-ins and equipment in one place.",
    points: [
      "A React admin interface for managing members, daily check-ins and the equipment inventory.",
      "Admin features are secured behind a login.",
    ],
    tech: ["React"],
    quietTech: ["Express", "Node.js", "SQLite"],
    link: "https://github.com/IBRAHIM-CODEK/next-js-gym-management-system",
  },
  {
    title: "Inkwell",
    category: "Next.js / Editorial UI",
    summary:
      "A personalised writing platform where people write and publish long-form articles.",
    points: [
      "A rich text editor for writing and formatting articles.",
      "Real-time notifications that appear instantly, without refreshing the page.",
      "Responsive pages that work on any screen size.",
    ],
    tech: ["Next.js"],
    quietTech: ["PostgreSQL", "Prisma ORM"],
    link: "https://github.com/IBRAHIM-CODEK/inkwell",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

const ProjectRow = ({
  index,
  project,
}: {
  index: number;
  project: (typeof PROJECTS)[number];
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = `project-panel-${index}`;
  const techList = [
    ...project.tech.map((name) => ({ name, quiet: false })),
    ...project.quietTech.map((name) => ({ name, quiet: true })),
  ];

  useGSAP(
    () => {
      const el = panelRef.current;
      if (!el) return;
      const reduce = window.matchMedia(REDUCED_MOTION).matches;
      // Durations, distances and delays all collapse to 0 under reduced motion.
      const motion = (v: number) => (reduce ? 0 : v);
      const items = el.querySelectorAll("[data-panel-item]");
      // Content below moved, so scroll-trigger positions must be recalculated.
      const refresh = () => ScrollTrigger.refresh();

      if (isOpen) {
        gsap.to(el, {
          height: "auto",
          duration: motion(0.9),
          ease: "expo.inOut",
          overwrite: true,
          onComplete: refresh,
        });
        gsap.fromTo(
          items,
          { y: motion(28), autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: motion(1),
            delay: motion(0.25),
            stagger: motion(0.08),
            overwrite: true,
          }
        );
      } else {
        gsap.to(el, {
          height: 0,
          duration: motion(0.7),
          ease: "expo.inOut",
          overwrite: true,
          onComplete: refresh,
        });
        gsap.to(items, {
          autoAlpha: 0,
          duration: motion(0.3),
          ease: "power2.out",
          overwrite: true,
        });
      }
    },
    { dependencies: [isOpen], scope: panelRef }
  );

  // 12 columns below lg; at lg the row spans the section's 9 page columns.
  return (
    <div data-project className="group">
      <button
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full text-left py-8 md:py-12 lg:py-16 focus-ring grid grid-cols-12 lg:grid-cols-9 gap-x-6 gap-y-2 items-baseline"
      >
        <span
          data-row-meta
          className="col-span-2 md:col-span-1 text-label tabular-nums font-medium opacity-60"
        >
          {pad(index)}
        </span>
        <h3 className="col-span-10 md:col-span-8 lg:col-span-5 text-heading font-medium flex items-center gap-4 md:gap-8">
          <Rise>{project.title}</Rise>
          <svg
            className={`shrink-0 size-8 md:size-12 transition-all duration-300 ${isOpen ? "rotate-180 opacity-100" : "opacity-20 group-hover:opacity-100 group-hover:translate-y-1"}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </h3>
        <span
          data-row-meta
          className="col-span-10 col-start-3 md:col-start-auto md:col-span-3 md:text-right whitespace-nowrap text-label font-medium opacity-60"
        >
          {project.category}
        </span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        inert={!isOpen}
        className="overflow-hidden"
        style={{ height: 0 }}
      >
        <div className="grid grid-cols-12 lg:grid-cols-9 gap-x-6 gap-y-8 pb-12 lg:pb-16">
          <div data-panel-item className="col-span-12 md:col-start-2 md:col-span-7 lg:col-start-2 lg:col-span-5">
            <div className="flex flex-col gap-4 max-w-2xl mb-8">
              <span className="text-lead font-medium text-pretty">{project.summary}</span>
              <ul className="list-disc pl-4 flex flex-col gap-2 text-body text-pretty">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-label font-medium hover:opacity-60 transition-opacity border-b border-ink pb-1 focus-ring"
            >
              View repository
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
          </div>
          <div data-panel-item className="col-span-12 md:col-span-4 lg:col-span-3 md:text-right">
            <span className="block text-label font-medium opacity-60 mb-2">
              Tech stack
            </span>
            {/* One unbreakable span per name, so lines only break between names. */}
            <span className="text-body">
              {techList.map(({ name, quiet }, i) => (
                <React.Fragment key={name}>
                  <span
                    data-tech
                    className={`whitespace-nowrap ${quiet ? "font-normal opacity-40" : "font-medium"}`}
                  >
                    {name}
                    {i < techList.length - 1 && ","}
                  </span>{" "}
                </React.Fragment>
              ))}
            </span>
          </div>
        </div>
      </div>
      <Rule />
    </div>
  );
};

const StackRow = ({
  label,
  items,
  muted = false,
}: {
  label: string;
  items: string[];
  muted?: boolean;
}) => (
  <div data-stack-row>
    <Rule />
    <div
      className={`grid grid-cols-12 lg:grid-cols-9 gap-x-6 gap-y-2 items-baseline ${muted ? "py-4" : "py-6 md:py-8"}`}
    >
      <span
        className={`col-span-12 md:col-span-4 lg:col-span-3 text-label font-medium ${muted ? "opacity-40" : "opacity-60"}`}
      >
        <Rise>{label}</Rise>
      </span>
      <ul
        className={`col-span-12 md:col-span-8 lg:col-span-6 flex flex-wrap gap-y-1 ${
          muted ? "gap-x-1 text-body font-normal opacity-40" : "gap-x-2 text-subhead font-medium"
        }`}
      >
        {items.map((item, i) => (
          <li key={item} data-stack-item>
            {item}
            {/* Muted rows are already at 40%; a lighter comma would vanish. */}
            {i < items.length - 1 && <span className={muted ? "" : "opacity-40"}>,</span>}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const HeroIcon = ({ children }: { children: React.ReactNode }) => (
  <span
    data-hero-icon
    className="inline-glyph inline-flex items-center justify-center bg-ink text-paper rounded-full"
  >
    <svg
      className="w-1/2 h-1/2"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  </span>
);

/** The last word of the hero statement, which cycles through a few qualities. */
const HERO_WORDS = ["fast.", "intuitive.", "effortless."];
/** Easter egg: never shown by the cycle, only on every third click of the word. */
const SECRET_WORD = "handmade.";

const Rotator = () => (
  // inline-grid stacks every word in one cell, so the box is as wide as the
  // longest word and nothing reflows while the words swap. Clipped vertically
  // only, so the secret word may run past the box without widening it.
  <span
    data-rotator
    className="relative inline-grid overflow-x-visible overflow-y-clip align-bottom mask-bleed select-none"
  >
    {HERO_WORDS.map((word, i) => (
      <span
        key={word}
        data-word
        aria-hidden={i > 0 ? true : undefined}
        className={`col-start-1 row-start-1 whitespace-nowrap ${i > 0 ? "invisible" : ""}`}
      >
        {word}
      </span>
    ))}
    {/* Positioned out of flow, so it never changes the statement's layout. */}
    <span
      data-word
      data-secret
      aria-hidden="true"
      className="absolute left-0 top-0 whitespace-nowrap invisible font-serif-italic"
    >
      {SECRET_WORD}
    </span>
  </span>
);

/**
 * The current year, rendered on the client only: the page is prerendered at
 * build time, so a server-rendered year would mismatch after New Year.
 */
const noSubscribe = () => () => {};
const CurrentYear = () =>
  useSyncExternalStore(
    noSubscribe,
    () => new Date().getFullYear(),
    () => null
  );

/* ------------------------------------------------------------------ */
/* Motion helpers                                                      */
/* ------------------------------------------------------------------ */

/**
 * Fit an element's text to exactly its own width: measured at a reference
 * size, then scaled. Re-fits on resize. Returns the cleanup.
 */
const fitToWidth = (el: HTMLElement, inner: HTMLElement) => {
  const fit = () => {
    el.style.fontSize = "100px";
    const width = inner.offsetWidth;
    if (width) el.style.fontSize = `${((100 * el.clientWidth) / width).toFixed(2)}px`;
  };
  fit();
  document.fonts?.ready.then(fit);
  window.addEventListener("resize", fit);
  return () => window.removeEventListener("resize", fit);
};

/**
 * Fade-and-rise for items that also have a CSS hover transition or a resting
 * opacity. Each item fades to its own resting opacity (some sit at 60%), and
 * the inline styles are cleared afterwards so the CSS hover keeps working.
 */
const settleIn = (
  tl: gsap.core.Timeline,
  targets: string | Element[],
  y: number,
  position: number
) => {
  const els = typeof targets === "string" ? gsap.utils.toArray<Element>(targets) : targets;
  const restOpacity = els.map((el) => parseFloat(getComputedStyle(el).opacity));
  return tl.fromTo(
    els,
    { y, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: (i: number) => restOpacity[i],
      duration: 1,
      stagger: 0.1,
      clearProps: "all",
    },
    position
  );
};

/** A calm quarter-turn when hovering one of the hero icon discs. */
const spinIcon = (icon: Element) => {
  if (window.matchMedia(REDUCED_MOTION).matches) return;
  gsap.to(icon.firstElementChild, { rotate: "+=90", duration: 0.9, overwrite: "auto" });
};

/**
 * Easter egg: the letters of the name lift a little under a mouse pointer,
 * like a ripple following the cursor. Fine pointers only. Returns the cleanup.
 */
const enableNameRipple = (nameEl: HTMLElement, chars: Element[]) => {
  if (!window.matchMedia("(pointer: fine)").matches) return () => {};
  // The heading clips only for the intro; lifted letters need the room.
  gsap.set(nameEl, { overflow: "visible" });
  const lifts = chars.map((c) => gsap.quickTo(c, "yPercent", { duration: 0.6, ease: "power3.out" }));
  const onMove = (e: PointerEvent) => {
    chars.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      lifts[i](-14 * Math.max(0, 1 - d / 160) ** 2);
    });
  };
  const onLeave = () => lifts.forEach((lift) => lift(0));
  nameEl.addEventListener("pointermove", onMove);
  nameEl.addEventListener("pointerleave", onLeave);
  return () => {
    nameEl.removeEventListener("pointermove", onMove);
    nameEl.removeEventListener("pointerleave", onLeave);
  };
};

/**
 * The hero's last word. Under full motion it cycles on its own, each word
 * rising out of the mask; under reduced motion it stays put. Every third
 * click shows the secret word (an instant swap under reduced motion).
 * The title's text splitter rebuilds the word nodes on every re-split, so
 * call sync() from its onSplit.
 */
const createWordRotator = (ctx: gsap.Context, animate: boolean) => {
  let words: HTMLElement[] = [];
  let current = 0;
  let clicks = 0;
  let rotateTimer: gsap.core.Tween | undefined;
  const secretIndex = () => words.length - 1; // the secret word is rendered last

  const sync = () => {
    words = gsap.utils.toArray<HTMLElement>("[data-word]");
    if (words.length < 2) return;
    // Rebuilt nodes inherit the old inline transforms as text; start clean.
    gsap.set(words, { clearProps: "transform" });
    gsap.set(words, { yPercent: 110, autoAlpha: 1 });
    gsap.set(words[current], { yPercent: 0 });
  };

  const showWord = (i: number) => {
    if (i === current || words.length < 2) return;
    if (!animate) {
      gsap.set(words, { yPercent: 110, overwrite: true });
      gsap.set(words[i], { yPercent: 0 });
    } else {
      const ease = "expo.inOut";
      words.forEach((w, j) => {
        if (j !== i && j !== current) gsap.set(w, { yPercent: 110, overwrite: true });
      });
      gsap.to(words[current], { yPercent: -110, duration: 0.9, ease, overwrite: true });
      gsap.fromTo(words[i], { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease, overwrite: true });
    }
    current = i;
  };

  const nextRegular = () => (current === secretIndex() ? 0 : (current + 1) % secretIndex());

  // Created outside the context: a self-rescheduling chain would otherwise
  // add a few records every cycle for as long as the page stays open.
  const schedule = (hold: number) => {
    rotateTimer?.kill();
    if (!animate) return;
    ctx.ignore(() => {
      rotateTimer = gsap.delayedCall(hold, () => {
        showWord(nextRegular());
        schedule(3.1);
      });
    });
  };

  sync();
  schedule(3);

  return {
    sync,
    click: () => {
      clicks++;
      if (clicks % 3 === 0) {
        showWord(secretIndex());
        schedule(4);
      } else {
        showWord(nextRegular());
        schedule(3.1);
      }
    },
    kill: () => {
      rotateTimer?.kill();
      gsap.killTweensOf(words);
    },
  };
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const scope = useRef<HTMLDivElement>(null);
  // Set by whichever motion branch is active.
  const rotateOnClick = useRef<() => void>(() => {});

  useGSAP(
    () => {
      const nameEl = document.querySelector<HTMLElement>("[data-hero-name]");
      const nameInner = nameEl?.querySelector<HTMLElement>("[data-name-inner]");
      // Layout, not animation, so it runs for every motion preference.
      const stopFitting = nameEl && nameInner ? fitToWidth(nameEl, nameInner) : () => {};

      const mm = gsap.matchMedia();

      // Reduced motion: show what the intro would have revealed, and nothing moves.
      mm.add(REDUCED_MOTION, (ctx) => {
        gsap.set("[data-intro]", { visibility: "visible" });
        const rotator = createWordRotator(ctx, false);
        rotateOnClick.current = rotator.click;
        return () => {
          rotator.kill();
          rotateOnClick.current = () => {};
        };
      });

      mm.add(FULL_MOTION, (ctx) => {
        const header = document.querySelector<HTMLElement>("[data-header]");
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
        const heroMeta = document.querySelector<HTMLElement>("[data-hero-meta]");

        /* Intro: the header drops in and the headline is "typeset" line by line. */
        gsap.set(header, { visibility: "visible" });
        gsap.from(header, { yPercent: -100, duration: 1.2, delay: 0.1 });

        /*
         * The name wordmark: letters rise one after another from below the
         * heading's clipped edge, then the ripple easter egg takes over.
         */
        let stopRipple = () => {};
        if (nameEl) {
          // Chars only, no mask: the heading itself clips, so the measured
          // wrapper stays intact.
          SplitText.create(nameEl, {
            type: "chars",
            onSplit(self) {
              gsap.set(nameEl, { visibility: "visible" });
              return gsap.from(self.chars, {
                yPercent: 115,
                duration: 1.4,
                stagger: 0.035,
                delay: 0.45,
                onComplete: () => {
                  stopRipple = enableNameRipple(nameEl, self.chars);
                },
              });
            },
          });
        }

        // Created before the title split: its onSplit calls rotator.sync().
        const rotator = createWordRotator(ctx, true);
        rotateOnClick.current = rotator.click;

        if (heroTitle) {
          SplitText.create(heroTitle, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            // Leave the rotating word intact: it manages its own masks.
            ignore: "[data-rotator]",
            // The text stays readable as-is; an auto label would read every rotating word.
            aria: "none",
            onSplit(self) {
              rotator.sync();
              gsap.set(heroTitle, { visibility: "visible" });
              const icons = heroTitle.querySelectorAll("[data-hero-icon]");
              return gsap
                .timeline()
                .from(self.lines, { yPercent: 110, duration: 1.5, stagger: 0.11 }, 0.15)
                .from(icons, { scale: 0, rotate: -135, duration: 1.3, stagger: 0.18 }, 0.75);
            },
          });
        }

        /* The spec strip under the headline settles in once the headline lands. */
        if (heroMeta) {
          gsap.set(heroMeta, { visibility: "visible" });
          const metaTl = gsap.timeline({ delay: 1.1 }).from(heroMeta.querySelector("[data-line]"), {
            scaleX: 0,
            duration: 1.4,
            ease: "expo.inOut",
          });
          settleIn(metaTl, Array.from(heroMeta.querySelectorAll("[data-meta-item]")), 16, 0.4);
        }

        /* The hero gently recedes as you scroll away; the name sinks a little slower. */
        gsap.to(heroTitle, {
          yPercent: -18,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(nameEl, {
          yPercent: 30,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });

        /* The header hides on the way down and returns on the way up. */
        let headerHidden = false;
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate(self) {
            const hide = self.direction === 1 && self.scroll() > 160;
            if (hide === headerHidden) return;
            headerHidden = hide;
            gsap.to(header, { yPercent: hide ? -100 : 0, duration: 0.7, overwrite: "auto" });
          },
        });

        /* Section labels rise out of their masks. */
        gsap.utils.toArray<HTMLElement>("[data-section-label]").forEach((label) => {
          gsap.from(label.querySelector("[data-rise]"), {
            yPercent: 110,
            duration: 1.1,
            scrollTrigger: { trigger: label, start: "top 88%", once: true },
          });
        });

        /* Standalone rules (above the work list, below the stack) draw in. */
        gsap.utils.toArray<HTMLElement>("[data-draw-rule]").forEach((rule) => {
          gsap.from(rule, {
            scaleX: 0,
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: rule, start: "top 92%", once: true },
          });
        });

        /* Work: each row is set like a headline, then its rule draws. */
        gsap.utils.toArray<HTMLElement>("[data-project]").forEach((row) => {
          const q = gsap.utils.selector(row);
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true } })
            .from(q("[data-rise]"), { yPercent: 110, duration: 1.3 })
            .from(q("[data-row-meta]"), { y: 12, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.3)
            .from(q(":scope > [data-line]"), { scaleX: 0, duration: 1.4, ease: "expo.inOut" }, 0.1);
        });

        /* Stack: the rule draws, the label rises, then the items follow. */
        gsap.utils.toArray<HTMLElement>("[data-stack-row]").forEach((row) => {
          const q = gsap.utils.selector(row);
          const items = q("[data-stack-item]");
          const tl = gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 90%", once: true } })
            .from(q("[data-line]"), { scaleX: 0, duration: 1.3, ease: "expo.inOut" })
            .from(q("[data-rise]"), { yPercent: 110, duration: 1 }, 0.2);
          // The "Also familiar with" caption row has no items.
          if (items.length) {
            tl.from(items, { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.05 }, 0.3);
          }
        });

        /* Contact: the big line first, then the address and links. */
        const contactTl = gsap
          .timeline({
            scrollTrigger: { trigger: "[data-contact]", start: "top 85%", once: true },
          })
          .from("[data-contact] [data-rise]", { yPercent: 110, duration: 1.4, stagger: 0.12 });
        settleIn(contactTl, "[data-social]", 20, 0.35);

        /* Footer: the closing rule draws and the colophon settles. */
        const footerTl = gsap
          .timeline({
            scrollTrigger: { trigger: "[data-footer]", start: "top 98%", once: true },
          })
          .from("[data-footer] [data-line]", { scaleX: 0, duration: 1.4, ease: "expo.inOut" });
        settleIn(footerTl, "[data-footer-item]", 12, 0.3);

        return () => {
          stopRipple();
          rotator.kill();
          rotateOnClick.current = () => {};
        };
      });

      return stopFitting;
    },
    { scope }
  );

  return (
    <div ref={scope} className="contents">
      <Header />
      <EasterEggs />
      <main className="flex min-h-screen flex-col w-full">
        {/* HERO: a short statement, the spec strip, then the name set edge to edge */}
        <section
          data-hero
          className="page-shell pt-32 pb-8 min-h-svh flex flex-col"
        >
          <div className="flex-1 flex items-center py-16">
            {/* Pointer handling lives on the paragraph: re-splitting the text
                replaces the nodes inside it, but never this element. */}
            <p
              data-hero-title
              data-intro
              className="text-display font-medium"
              onClick={(e) => {
                if ((e.target as Element).closest("[data-rotator]")) rotateOnClick.current();
              }}
              onMouseDown={(e) => {
                // Quick repeat clicks on the word shouldn't select the statement.
                if (e.detail > 1 && (e.target as Element).closest("[data-rotator]")) e.preventDefault();
              }}
              onMouseOver={(e) => {
                const icon = (e.target as Element).closest("[data-hero-icon]");
                // Moving between the disc and its own icon shouldn't spin it again.
                if (!icon || (e.relatedTarget instanceof Node && icon.contains(e.relatedTarget))) return;
                spinIcon(icon);
              }}
            >
              {/* Each disc is locked to its neighbouring word so it never starts a line alone. */}
              <span className="font-serif-italic">I build clean</span>{" "}
              <span className="whitespace-nowrap">
                <span className="font-serif-italic">interfaces</span>{" "}
                <HeroIcon>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="9" y1="21" x2="9" y2="9"></line>
                </HeroIcon>
              </span>
              {/* Line break: the serif phrase keeps its own line(s). An empty block
                  rather than a <br>, which the text splitter handles badly. */}
              <span aria-hidden="true" className="block" /> that{" "}
              <span className="whitespace-nowrap">
                feel{" "}
                <HeroIcon>
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </HeroIcon>
              </span>{" "}
              <Rotator />
            </p>
          </div>

          <div data-hero-meta data-intro>
            <Rule className="mb-6" />
            <div className="grid grid-cols-12 gap-x-6 gap-y-4 text-label font-medium">
              <span data-meta-item className="col-span-7 lg:col-span-3 whitespace-nowrap opacity-60">
                Frontend development
              </span>
              <span data-meta-item className="hidden lg:block lg:col-span-6 opacity-60">
                React, Next.js, Tailwind CSS, JavaScript
              </span>
              <a
                data-meta-item
                href="#work"
                className="col-span-5 lg:col-span-3 text-right whitespace-nowrap opacity-60 hover:opacity-100 transition-opacity focus-ring"
              >
                Selected work ↓
              </a>
            </div>
          </div>

          {/* The name is the page's main heading, sized by fitToWidth() to fill the width. */}
          <h1
            data-hero-name
            data-intro
            className="mt-8 text-name font-medium whitespace-nowrap overflow-hidden"
          >
            <span data-name-inner className="inline-block w-max">
              <span className="block md:inline">Ibrahim</span>{" "}
              <span className="block md:inline">Muhammad</span>
            </span>
          </h1>
        </section>

        {/* 01 WORK */}
        <EditorialSection id="work" index="01" title="Work">
          <div className="flex flex-col">
            <Rule data-draw-rule />
            {PROJECTS.map((project, i) => (
              <ProjectRow key={project.title} index={i + 1} project={project} />
            ))}
          </div>
        </EditorialSection>

        {/* 02 STACK */}
        <EditorialSection id="stack" index="02" title="Stack">
          <div className="flex flex-col">
            {STACK.map((group) => (
              <StackRow key={group.label} label={group.label} items={group.items} />
            ))}
            <div data-stack-row>
              <Rule />
              <span className="block pt-16 pb-4 text-label font-medium opacity-40">
                <Rise>Also familiar with</Rise>
              </span>
            </div>
            {FAMILIAR.map((group) => (
              <StackRow key={group.label} label={group.label} items={group.items} muted />
            ))}
            <Rule data-draw-rule />
          </div>
        </EditorialSection>

        {/* 03 CONTACT */}
        <EditorialSection id="contact" index="03" title="Contact">
          <a href={`mailto:${EMAIL}`} data-contact className="block w-fit group focus-ring">
            {/* Size lives on the wrapper: the serif class scales 1.12em from it. */}
            <span className="block text-display">
              <span className="block font-serif-italic">
                <Rise>Let&apos;s work together.</Rise>
              </span>
            </span>
            <span className="text-display font-medium flex items-center gap-4 md:gap-8">
              <Rise>Send an email</Rise>
              <svg
                className="size-8 md:size-16 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </a>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <a
              href={`mailto:${EMAIL}`}
              data-social
              className="text-title font-medium hover:opacity-60 transition-opacity focus-ring w-fit"
            >
              {EMAIL}
            </a>
            <div className="flex gap-8">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-social
                  className="text-title font-medium hover:opacity-60 transition-opacity focus-ring"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </EditorialSection>
      </main>

      {/* FOOTER: a quiet colophon to close the page */}
      <footer data-footer className="page-shell pb-8">
        <Rule className="mb-6" />
        <div className="flex justify-between items-center text-label font-medium">
          <span data-footer-item className="opacity-60">
            © <CurrentYear /> Ibrahim Muhammad
          </span>
          <a
            data-footer-item
            href="#"
            className="opacity-60 hover:opacity-100 transition-opacity focus-ring"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
