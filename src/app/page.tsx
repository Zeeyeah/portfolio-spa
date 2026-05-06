"use client";

import { MultiViewDemo } from "@/three-template/views/MultiViewDemo";

export default function Page() {
  return (
    <div className="page">
      <header className="header">
        <p className="title">Next.js + R3F Template</p>
        <p className="hint">Drag to orbit. Click the mesh to GSAP-pulse. Postprocessing enabled.</p>
      </header>
      <main className="content">
        <MultiViewDemo />
      </main>
    </div>
  );
}

