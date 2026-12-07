"use client";

import React from "react";

/** A line of text that rises out of an invisible mask when animated. */
export const Rise = ({ children }: { children: React.ReactNode }) => (
  <span className="block overflow-hidden mask-bleed">
    <span data-rise className="block will-change-transform">
      {children}
    </span>
  </span>
);

/** A hairline rule that can draw itself from left to right. */
export const Rule = ({
  className = "",
  ...rest
}: { className?: string } & React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    data-line
    aria-hidden="true"
    className={`block h-px w-full bg-line origin-left ${className}`}
    {...rest}
  />
);

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export const Header = () => {
  return (
    <header
      data-header
      data-intro
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-paper/80 border-b border-line"
    >
      {/* 24px padding + a 24px line = a 72px bar, plus the hairline. */}
      <div className="page-shell py-6 flex justify-between items-baseline">
        <a href="#" className="text-lead leading-6 font-semibold tracking-tight focus-ring">
          IM©
        </a>
        <nav className="hidden md:flex gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-label font-medium hover:opacity-60 transition-opacity focus-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

/**
 * A page section: a small sticky label beside the content on large screens,
 * stacked above it below that (a 3/9 split squeezes tablet widths).
 */
export const EditorialSection = ({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <section id={id} className="page-shell py-24 md:py-32 lg:py-40">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-12 relative">
        <div className="lg:col-span-3">
          <h2
            data-section-label
            className="sticky top-32 text-label font-medium opacity-60"
          >
            <Rise>
              <span className="tabular-nums mr-4">{index}</span>
              {title}
            </Rise>
          </h2>
        </div>
        <div className="lg:col-span-9 flex flex-col gap-16">
          {children}
        </div>
      </div>
    </section>
  );
};
