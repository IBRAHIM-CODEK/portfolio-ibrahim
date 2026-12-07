import type { Metadata } from "next";
import { Bitcount_Prop_Single, Bitcount_Prop_Double } from "next/font/google";
import "./globals.css";

// Bitcount is the site-wide typeface. At body sizes its pixel dots merge into
// solid stepped strokes; at display sizes the dot-matrix structure shows.
const bitcount = Bitcount_Prop_Single({
  variable: "--font-bitcount",
  subsets: ["latin"],
  display: "swap",
});

// The finer-grid cut for large display lines: the single-grid lowercase "m"
// splits into "rn" at big sizes, the double grid draws it properly.
const bitcountDisplay = Bitcount_Prop_Double({
  variable: "--font-bitcount-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ibrahim Muhammad - Software Engineer",
  description: "Software Engineer Portfolio of Ibrahim Muhammad",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bitcount.variable} ${bitcountDisplay.variable} scroll-smooth`}>
      <head>
        <noscript>
          <style>{`[data-intro]{visibility:visible !important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#F4F4F2] text-[#1C1C1A]">
        {children}
      </body>
    </html>
  );
}
