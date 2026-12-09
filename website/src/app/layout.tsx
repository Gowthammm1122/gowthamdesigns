import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const switzer = localFont({
  src: "../../public/fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  weight: "100 900",
  display: "swap",
});

const geistSerif = localFont({
  src: "../../public/fonts/geist-serif/GeistSerif-Regular.woff2",
  variable: "--font-geist-serif",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gowtham — Independent Web Designer & Developer",
  description:
    "Design thinking and technical craft for high-impact websites, interactive motion, and modern web applications.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${switzer.variable} ${geistSerif.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--site-bg)] text-[var(--site-ink)] font-sans"
      >
        {children}
      </body>
    </html>
  );
}
