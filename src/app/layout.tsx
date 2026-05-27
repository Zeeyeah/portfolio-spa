import "./globals.css";

import type { Metadata } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import { neueMontreal } from "./fonts";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  title: "Ziya Uddin",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  icons: {
    icon: "/images/fav.png",
    shortcut: "/images/fav.png",
    apple: "/images/fav.png",
  },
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

