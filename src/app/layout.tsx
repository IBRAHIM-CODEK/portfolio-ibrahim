import type { Metadata } from "next";
import { Inter, Bitcount_Prop_Single } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// The "machine voice": labels, numbers, the rotating word and the name wordmark.
const bitcount = Bitcount_Prop_Single({
  variable: "--font-bitcount",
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
    <html lang="en" className={`${inter.variable} ${bitcount.variable} scroll-smooth`}>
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
