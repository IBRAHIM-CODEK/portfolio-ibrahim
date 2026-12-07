import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// The expressive voice: a narrow, high-contrast italic serif for a few
// emotive phrases, set against Inter (as in an editorial poster).
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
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
    <html lang="en" className={`${inter.variable} ${serif.variable} scroll-smooth`}>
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
