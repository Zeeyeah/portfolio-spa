"use client";

import { Center, useGLTF } from "@react-three/drei";
import { useMemo } from "react";

// Example: import as URL via webpack asset rule, OR keep in /public and use "/models/xxx.glb"
// import carUrl from "./assets/car.glb";

type Props = {
  url: string;
  scale?: number;
};

export function ImportedModel({ url, scale = 1 }: Props) {
  const gltf = useGLTF(url);
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  return (
     <Center position={[1,-0.5,0]}>
       <primitive object={scene}  />
     </Center>
  );
}

