// MultiViewDemo.tsx
"use client";

import { useMemo } from "react";
import { Experience } from "@/three-template/Experience";
import { ThreeCanvas } from "@/three-template/ThreeCanvas";

export function MultiViewDemo() {
  const modelUrl = useMemo(() => "", []);

  return (
    <section className="cardGrid">
      <div className="card fullSpan">
        <div className="cardHeader">
          <div className="cardTitle">React Three Fiber</div>
          <div className="badge">R3F + GLSL + GSAP + Postprocessing</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14, padding: 14 }}>

          <div className="card">
            <div className="cardHeader">
              <div className="cardTitle">Canvas A</div>
              <div className="badge">Wave shader</div>
            </div>
            <div className="viewSlot">
              <ThreeCanvas>
                <Experience />
              </ThreeCanvas>
            </div>
          </div>

          <div className="card">
            <div className="cardHeader">
              <div className="cardTitle">Canvas B</div>
              <div className="badge">{modelUrl ? "Model + wave" : "Wave shader"}</div>
            </div>
            <div className="viewSlot">
              <ThreeCanvas>
                <Experience modelUrl={modelUrl || undefined} />
              </ThreeCanvas>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}