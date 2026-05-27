import "./globals.css";

import type { Metadata } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import { neueMontreal } from "./fonts";

export const metadata: Metadata = {
  title: "Ziya Uddin",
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
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

