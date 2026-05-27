import "./globals.css";

import type { Metadata } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import { neueMontreal } from "./fonts";

export const metadata: Metadata = {
  title: "Next.js R3F Template",
  description: "Next.js + React Three Fiber + Drei + GLSL + Postprocessing + GSAP",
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

