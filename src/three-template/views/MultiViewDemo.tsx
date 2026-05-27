// MultiViewDemo.tsx
"use client";

import { useMemo } from "react";
import { Leva } from "leva";
import { Experience } from "@/three-template/Experience";
import { ThreeCanvas } from "@/three-template/ThreeCanvas";

export function MultiViewDemo() {
  const modelUrl = useMemo(() => "", []);

  return (
    <>
      <Leva />
       <div className='section'>
        {/* <div className='emp'></div> */}
        <div className="viewSlot">
            <ThreeCanvas  >
              <Experience modelUrl={modelUrl} show3D={false} />
            </ThreeCanvas>
        </div>
    </div>
    </>
  );
}