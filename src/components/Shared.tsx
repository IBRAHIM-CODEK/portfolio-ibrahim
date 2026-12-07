"use client";

import React from "react";

/** A line of text that rises out of an invisible mask when animated. */
export const Rise = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
    <span data-rise className="block will-change-transform">
      {children}
    </span>
  </span>
);

/** A hairline rule that can draw itself from left to right. */
export const Rule = ({ className = "" }: { className?: string }) => (
  <span
    data-line
    aria-hidden="true"
    className={`block h-px w-full bg-[#1C1C1A]/20 origin-left ${className}`}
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
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#F4F4F2]/80 border-b border-[#1C1C1A]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 py-6 flex justify-between items-center">
        <a href="#" className="text-[20px] font-bold tracking-tight text-[#1C1C1A] focus-ring">IM©</a>
        <nav className="hidden md:flex gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] uppercase tracking-wide font-medium text-[#1C1C1A] hover:opacity-60 transition-opacity focus-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export const EditorialSection = ({
  id,
  index,
  title,
  children,
  className = "",
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <section
      id={id}
      data-section
      className={`w-full max-w-[1400px] mx-auto px-6 py-20 lg:py-32 scroll-mt-16 ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative">
        <div className="md:col-span-3">
          <h2
            data-section-label
            className="sticky top-32 text-[12px] uppercase tracking-ultra-wide font-semibold opacity-60 text-[#1C1C1A]"
          >
            <Rise>
              <span className="tabular-nums mr-3">{index}</span>
              {title}
            </Rise>
          </h2>
        </div>
        <div className="md:col-span-9 flex flex-col gap-12">
          {children}
        </div>
      </div>
    </section>
  );
};
