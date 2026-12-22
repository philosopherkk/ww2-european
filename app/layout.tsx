import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Worldwarpedia · Wars and eras, month by month",
    template: "%s · Worldwarpedia",
  },
  description:
    "An interactive atlas of the First World War, the Second World War, and twelve era chapters, with maps, timelines, causes and consequences, people, and figures at three reading levels.",
  openGraph: {
    title: "Worldwarpedia · Wars and eras, month by month",
    description:
      "The First World War, the Second World War, and twelve era chapters — maps, timelines, people and figures at three reading levels.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
