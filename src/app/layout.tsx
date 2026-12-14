import "./globals.css";

import type { Metadata, Viewport } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import { neueMontreal } from "./fonts";
import { Analytics } from "@vercel/analytics/next"

const description =
  "Ziya Uddin — creative developer in Hyderabad building immersive, interactive web experiences with motion, WebGL and Three.js.";

export const metadata: Metadata = {
  title: "Ziya Uddin",
  description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "Ziya Uddin — Creative Developer",
    description,
    type: "website",
    images: [{ url: "/images/profile.jpeg", width: 1254, height: 1254, alt: "Ziya Uddin" }],
  },
  twitter: {
    card: "summary",
    title: "Ziya Uddin — Creative Developer",
    description,
    images: ["/images/profile.jpeg"],
  },
  icons: {
    icon: "/images/fav.png",
    shortcut: "/images/fav.png",
    apple: "/images/fav.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={neueMontreal.variable}>
      <body className={neueMontreal.className}>
        <Analytics />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

