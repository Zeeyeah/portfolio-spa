"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom, SMAA, Vignette, ToneMapping, N8AO } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode } from "postprocessing";
import { Color } from "three";

import { WaveMesh } from "@/three-template/components/WaveMesh";
import { ImportedModel } from "@/three-template/components/ImportedModel";

type Props = {
  /** If set, loads a glb/gltf from /public (or imported url) */
  modelUrl?: string;
};

// Scene contents that can be rendered inside a drei <View /> portal
export function Experience({ modelUrl }: Props) {
  return (
    <>
      <color attach="background" args={[new Color("#07080c")]} />

      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 3]} intensity={1.4} castShadow />

      <group position={[0, 0, 0]}>
        <WaveMesh />
      </group>

      {modelUrl ? <ImportedModel url={modelUrl} scale={0.9} /> : null}

      <OrbitControls makeDefault enableDamping />
      <Environment preset="city" />

      <EffectComposer multisampling={0}>
        <SMAA />
        <N8AO aoRadius={1.5} intensity={1.2} />
        <Bloom intensity={0.6} luminanceThreshold={0.2} mipmapBlur />
        <Vignette offset={0.22} darkness={0.85} blendFunction={BlendFunction.NORMAL} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </>
  );
}

