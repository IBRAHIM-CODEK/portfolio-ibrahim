"use client";

import React, { useRef, useState } from "react";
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
  const panel = useRef<HTMLDivElement>(null);
  const panelId = `project-panel-${index}`;

  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;
      const reduce = window.matchMedia(REDUCED_MOTION).matches;
      const items = el.querySelectorAll("[data-panel-item]");
      // Content below moved, so scroll-trigger positions must be recalculated.
      const refresh = () => ScrollTrigger.refresh();

      if (isOpen) {
        gsap.to(el, {
          height: "auto",
          duration: reduce ? 0 : 0.9,
          ease: "expo.inOut",
          overwrite: true,
          onComplete: refresh,
        });
        gsap.fromTo(
          items,
          { y: reduce ? 0 : 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: reduce ? 0 : 1,
            delay: reduce ? 0 : 0.25,
            stagger: reduce ? 0 : 0.08,
            overwrite: true,
          }
        );
      } else {
        gsap.to(el, {
          height: 0,
          duration: reduce ? 0 : 0.7,
          ease: "expo.inOut",
          overwrite: true,
          onComplete: refresh,
        });
        gsap.to(items, {
          autoAlpha: 0,
          duration: reduce ? 0 : 0.3,
          ease: "power2.out",
          overwrite: true,
        });
      }
    },
    { dependencies: [isOpen], scope: panel }
  );

  return (
    <div data-project className="group">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full text-left py-8 md:py-12 lg:py-16 focus-ring outline-none grid grid-cols-12 gap-x-6 gap-y-2 items-baseline"
      >
        <span
          data-category
          className="col-span-2 md:col-span-1 text-label tabular-nums font-medium opacity-60"
        >
          {pad(index)}
        </span>
        <h3 className="col-span-10 md:col-span-8 text-heading font-medium flex items-center gap-4 md:gap-8">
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
          data-category
          className="col-span-10 col-start-3 md:col-start-auto md:col-span-3 md:text-right text-label font-medium opacity-60"
        >
          {project.category}
        </span>
      </button>

      <div
        ref={panel}
        id={panelId}
        inert={!isOpen}
        className="overflow-hidden"
        style={{ height: 0 }}
      >
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 pb-12 lg:pb-16">
          <div data-panel-item className="col-span-12 md:col-start-2 md:col-span-7">
            <div className="flex flex-col gap-4 max-w-2xl mb-8">
              <span className="text-lead font-medium">{project.summary}</span>
              <ul className="list-disc pl-4 flex flex-col gap-2 text-body">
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
          <div data-panel-item className="col-span-12 md:col-span-4 md:text-right">
            <span className="block text-label font-medium opacity-60 mb-2">
              Tech stack
            </span>
            <span className="text-body font-medium">
              {project.tech.join(", ")}
              <span className="font-normal opacity-40">
                {", "}
                {project.quietTech.join(", ")}
              </span>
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
    <div className={`grid grid-cols-12 gap-x-6 gap-y-2 items-baseline ${muted ? "py-4" : "py-6 md:py-8"}`}>
      <span
        className={`col-span-12 md:col-span-4 text-label font-medium ${muted ? "opacity-40" : "opacity-60"}`}
      >
        <Rise>{label}</Rise>
      </span>
      <ul
        className={`col-span-12 md:col-span-8 flex flex-wrap gap-x-2 gap-y-1 ${
          muted
            ? "text-body font-normal opacity-40"
            : "text-subhead font-medium"
        }`}
      >
        {items.map((item, i) => (
          <li key={item} data-stack-item>
            {item}
            {i < items.length - 1 && <span className="opacity-40">,</span>}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const HeroIcon = ({
  children,
  onMouseEnter,
}: {
  children: React.ReactNode;
  onMouseEnter: (e: React.MouseEvent<HTMLSpanElement>) => void;
}) => (
  <span
    data-hero-icon
    onMouseEnter={onMouseEnter}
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
        className={`[grid-area:1/1] whitespace-nowrap ${i > 0 ? "invisible" : ""}`}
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

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const scope = useRef<HTMLDivElement>(null);
  // Set by the full-motion animation branch; a no-op under reduced motion.
  const rotateOnClick = useRef<() => void>(() => {});

  useGSAP(
    () => {
      /*
       * Fit the name wordmark so it runs exactly edge to edge. Measured at a
       * reference size, then scaled to the container's width. Runs for every
       * motion preference, since it's layout rather than animation.
       */
      const name = document.querySelector<HTMLElement>("[data-hero-name]");
      const fitName = () => {
        const inner = name?.querySelector<HTMLElement>("[data-name-inner]");
        if (!name || !inner) return;
        name.style.fontSize = "100px";
        const width = inner.offsetWidth;
        if (width) name.style.fontSize = `${((100 * name.clientWidth) / width).toFixed(2)}px`;
      };
      fitName();
      document.fonts?.ready.then(fitName);
      window.addEventListener("resize", fitName);

      const mm = gsap.matchMedia();

      // Reduced motion: show what the intro would have revealed, and nothing moves.
      mm.add(REDUCED_MOTION, () => {
        gsap.set("[data-intro]", { visibility: "visible" });
      });

      mm.add(FULL_MOTION, (ctx) => {
        /*
         * Fade-and-rise for links that also have a CSS hover transition.
         * Each item fades to its own resting opacity (some sit at 60%), and the
         * inline styles are cleared afterwards so the CSS hover keeps working.
         */
        const settleIn = (
          tl: gsap.core.Timeline,
          targets: string | Element[],
          y: number,
          position: number
        ) => {
          const els = typeof targets === "string" ? gsap.utils.toArray<Element>(targets) : targets;
          const rest = els.map((el) => parseFloat(getComputedStyle(el).opacity));
          return tl.fromTo(
            els,
            { y, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: (i: number) => rest[i],
              duration: 1,
              stagger: 0.1,
              clearProps: "all",
            },
            position
          );
        };
        const header = document.querySelector<HTMLElement>("[data-header]");
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
        const heroMeta = document.querySelector<HTMLElement>("[data-hero-meta]");

        /* Intro: the header drops in and the headline is "typeset" line by line. */
        gsap.set(header, { visibility: "visible" });
        gsap.from(header, { yPercent: -100, duration: 1.2, delay: 0.1 });

        /*
         * Easter egg: once the intro has landed, the letters of the name lift a
         * little under a fine pointer, like a ripple following the cursor.
         */
        let stopRipple = () => {};
        const enableRipple = (chars: Element[]) => {
          if (!name || !window.matchMedia("(pointer: fine)").matches) return;
          // The heading clips only for the intro; lifted letters need the room.
          gsap.set(name, { overflow: "visible" });
          const lifts = chars.map((c) =>
            gsap.quickTo(c, "yPercent", { duration: 0.6, ease: "power3.out" })
          );
          const onMove = (e: PointerEvent) => {
            chars.forEach((c, i) => {
              const r = c.getBoundingClientRect();
              const d = Math.abs(e.clientX - (r.left + r.width / 2));
              lifts[i](-14 * Math.max(0, 1 - d / 160) ** 2);
            });
          };
          const onLeave = () => lifts.forEach((lift) => lift(0));
          name.addEventListener("pointermove", onMove);
          name.addEventListener("pointerleave", onLeave);
          stopRipple = () => {
            name.removeEventListener("pointermove", onMove);
            name.removeEventListener("pointerleave", onLeave);
          };
        };

        /* The name wordmark: letters rise one after another out of the line mask. */
        if (name) {
          // Chars only, no mask: the heading itself clips, so the letters rise
          // from below its edge and the measured wrapper stays intact.
          SplitText.create(name, {
            type: "chars",
            onSplit(self) {
              gsap.set(name, { visibility: "visible" });
              return gsap.from(self.chars, {
                yPercent: 115,
                duration: 1.4,
                stagger: 0.035,
                delay: 0.45,
                onComplete: () => enableRipple(self.chars),
              });
            },
          });
        }

        /*
         * The last word of the statement cycles, each word rising out of the mask.
         * Clicking the word skips ahead; every third click shows the secret word.
         * The title's text splitter rebuilds these nodes on re-split, so
         * syncWords() runs from its onSplit and re-finds them.
         */
        let words: HTMLElement[] = [];
        let current = 0;
        let clicks = 0;
        let timer: gsap.core.Tween | undefined;
        const secretIndex = () => words.length - 1; // the secret word is rendered last
        const syncWords = () => {
          words = gsap.utils.toArray<HTMLElement>("[data-word]");
          if (words.length < 2) return;
          // Rebuilt nodes inherit the old inline transforms as text; start clean.
          gsap.set(words, { clearProps: "transform" });
          gsap.set(words, { yPercent: 110, autoAlpha: 1 });
          gsap.set(words[current], { yPercent: 0 });
        };
        const show = (i: number) => {
          if (i === current) return;
          const ease = "expo.inOut";
          words.forEach((w, j) => {
            if (j !== i && j !== current) gsap.set(w, { yPercent: 110, overwrite: true });
          });
          gsap.to(words[current], { yPercent: -110, duration: 0.9, ease, overwrite: true });
          gsap.fromTo(words[i], { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease, overwrite: true });
          current = i;
        };
        const nextRegular = () => (current === secretIndex() ? 0 : (current + 1) % secretIndex());
        // Created outside the context: a self-rescheduling chain would otherwise
        // add a few records every cycle for as long as the page stays open.
        const schedule = (hold: number) => {
          timer?.kill();
          ctx.ignore(() => {
            timer = gsap.delayedCall(hold, () => {
              show(nextRegular());
              schedule(3.1);
            });
          });
        };
        syncWords();
        if (words.length > 1) {
          schedule(3);
          rotateOnClick.current = () => {
            clicks++;
            if (clicks % 3 === 0) {
              show(secretIndex());
              schedule(4);
            } else {
              show(nextRegular());
              schedule(3.1);
            }
          };
        }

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
              syncWords();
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
        gsap.to(name, {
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

        /* Work: each row is set like a headline, then its rule draws. */
        gsap.from("[data-projects-top]", {
          scaleX: 0,
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: "[data-projects-top]", start: "top 90%", once: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-project]").forEach((row) => {
          const q = gsap.utils.selector(row);
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true } })
            .from(q("[data-rise]"), { yPercent: 110, duration: 1.3 })
            .from(q("[data-category]"), { y: 12, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.3)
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
        gsap.from("[data-stack-bottom]", {
          scaleX: 0,
          duration: 1.3,
          ease: "expo.inOut",
          scrollTrigger: { trigger: "[data-stack-bottom]", start: "top 95%", once: true },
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
          timer?.kill();
          gsap.killTweensOf(words);
          rotateOnClick.current = () => {};
        };
      });

      return () => window.removeEventListener("resize", fitName);
    },
    { scope }
  );

  // A calm quarter-turn when hovering one of the hero icon discs.
  const spinIcon = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (window.matchMedia(REDUCED_MOTION).matches) return;
    gsap.to(e.currentTarget.firstElementChild, {
      rotate: "+=90",
      duration: 0.9,
      overwrite: "auto",
    });
  };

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
            {/* Click handling lives on the paragraph: re-splitting the text replaces
                the word nodes, but never this element. */}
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
            >
              {/* Each disc is locked to its neighbouring word so it never starts a line alone. */}
              <span className="font-serif-italic">I build clean</span>{" "}
              <span className="whitespace-nowrap">
                <span className="font-serif-italic">interfaces</span>{" "}
                <HeroIcon onMouseEnter={spinIcon}>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="9" y1="21" x2="9" y2="9"></line>
                </HeroIcon>
              </span>
              {/* Desktop-only line break. A <br> would also break on mobile, because the
                  text splitter treats every <br> as a break even when it is hidden. */}
              <span aria-hidden="true" className="hidden md:block" /> that{" "}
              <span className="whitespace-nowrap">
                feel{" "}
                <HeroIcon onMouseEnter={spinIcon}>
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </HeroIcon>
              </span>{" "}
              <Rotator />
            </p>
          </div>

          <div data-hero-meta data-intro>
            <Rule className="mb-6" />
            <div className="grid grid-cols-12 gap-x-6 gap-y-4 text-label font-medium">
              <span data-meta-item className="col-span-6 md:col-span-3 opacity-60">
                Frontend development
              </span>
              <span data-meta-item className="hidden md:block md:col-span-6 opacity-60">
                React, Next.js, Tailwind CSS, JavaScript
              </span>
              <a
                data-meta-item
                href="#work"
                className="col-span-6 md:col-span-3 text-right opacity-60 hover:opacity-100 transition-opacity focus-ring"
              >
                Selected work ↓
              </a>
            </div>
          </div>

          {/* The name is the page's main heading, sized by fitName() to fill the width. */}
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
            <span
              data-projects-top
              aria-hidden="true"
              className="block h-px w-full bg-line origin-left"
            />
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
            <span
              data-stack-bottom
              aria-hidden="true"
              className="block h-px w-full bg-line origin-left"
            />
          </div>
        </EditorialSection>

        {/* 03 CONTACT */}
        <EditorialSection
          id="contact"
          index="03"
          title="Contact"
        >
          <a href={`mailto:${EMAIL}`} data-contact className="block w-fit group focus-ring">
            {/* Size lives on the wrapper: the serif class scales 1.12em from it. */}
            <span className="block text-display">
              <span className="block font-serif-italic">
                <Rise>Let&apos;s work together.</Rise>
              </span>
            </span>
            <span className="text-display font-medium flex items-center gap-4 md:gap-8">
              <Rise>Send an Email</Rise>
              <svg
                className="size-10 md:size-16 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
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
              className="text-lead font-medium opacity-60 hover:opacity-100 transition-opacity focus-ring w-fit"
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
            © {new Date().getFullYear()} Ibrahim Muhammad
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
