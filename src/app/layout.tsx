import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js R3F Template",
  description: "Next.js + React Three Fiber + Drei + GLSL + Postprocessing + GSAP",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

