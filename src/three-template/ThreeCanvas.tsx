// ThreeCanvas.tsx
"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function ThreeCanvas({ children, className, style }: Props) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ fov: 45, position: [0, 0.9, 3.6], near: 0.1, far: 100 }}
      className={className}
      style={style}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}