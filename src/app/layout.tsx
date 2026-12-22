import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Oswald, Questrial } from "next/font/google";

const questrial = Questrial({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-questrial",
});
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const description =
  "Guilherme Crozariol is a drummer, recording and mixing engineer, and musician. Session drumming, recording, mixing, and production.";

export const metadata: Metadata = {
  title: {
    default: "Guilherme Crozariol — Drummer, Recording & Mixing Engineer",
    template: "%s | Guilherme Crozariol",
  },
  description,
  openGraph: {
    title: "Guilherme Crozariol — Drummer, Recording & Mixing Engineer",
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#f7f5f1" },
  ],
};

// Runs before first paint so the saved (or system) theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${questrial.variable} ${oswald.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
