import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ViewTransitions } from "next-view-transitions";
import "./globals.css";
import "./variables.css";
import "./index.css";
import Header from "@/components/Header/header";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thiefaine - Portfolio",
  description: "Thiefaine portfolio développeur Next.js React",
  keywords:
    "Thiefaine, portfolio, développeur, Next.js, React, JavaScript, développeur web",
  authors: [{ name: "Thiefaine" }],
  icons: { icon: "/thief-head.png" },
  verification: {
    google: "dEefzALe9pOh3tZfmpZG7yoMJmYaudnQshLvjUhBlbk",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://thiefaine.dev",
    title: "Thiefaine - Portfolio",
    description: "Thiefaine portfolio développeur Next.js React",
    images: [
      {
        url: "https://thiefaine.dev/thief-head.png",
        width: 800,
        height: 600,
        alt: "Thiefaine Portfolio",
      },
    ],
    siteName: "Thiefaine Portfolio",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#317EFB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="fr">
        <body className={inter.className}>
          <Header />

          {children}
        </body>
      </html>
    </ViewTransitions>
  );
}
