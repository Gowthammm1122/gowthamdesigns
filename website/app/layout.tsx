import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const switzer = localFont({
  src: "../public/fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  weight: "100 900",
  display: "swap",
});

const geistSerif = localFont({
  src: "../public/fonts/geist-serif/GeistSerif-Regular.woff2",
  variable: "--font-geist-serif",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Merid — High Road Expeditions & Objects",
  description:
    "Guided gravel, alpine ridge, and coastal journeys crafted for riders who go past the last road.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${switzer.variable} ${geistSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--site-bg)] text-[var(--site-ink)] font-sans">
        {children}
      </body>
    </html>
  );
}
