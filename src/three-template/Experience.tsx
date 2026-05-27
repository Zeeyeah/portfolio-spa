"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom, SMAA, Vignette, ToneMapping, N8AO } from "@react-three/postprocessing";
import { Color } from "three";
import { useControls } from "leva";

import ASCIIPass from "./components/ASCIIPass";
import { GearModel } from "./components/GearModel";
import { BlendFunction, ToneMappingMode } from "postprocessing";

type Props = {
  /** If set, loads a glb/gltf from /public (or imported url) */
  modelUrl?: string;
  /** If set, shows the 3D model */
  show3D?: boolean;
};

// Scene contents that can be rendered inside a drei <View /> portal
export function Experience({ modelUrl, show3D }: Props) {
  const { cellSize, charset, colorMode, tintColor, show3D: show3DParam } = useControls('ASCIIPass', {
    cellSize: 5,
    charset: { value: 'ascii' as const, options: ['dots', 'blocks', 'matrix', 'dense', 'braille', 'minimal'] },
    colorMode: { value: 'monochrome' as const, options: ['purple', 'green', 'amber', 'monochrome'] },
    tintColor: '#797979',
    show3D: false
  });

  return (
    <>
      <color attach="background" args={[new Color("#000000")]} />

      {/* <ambientLight intensity={1.25} /> */}
      <directionalLight position={[4, 10, 3]} intensity={8.4} castShadow />

      {/* <group position={[0, 0, 0]}>
        <WaveMesh />
      </group> */}

      <GearModel />
      {/* <OrbitControls makeDefault enableDamping /> */}
      <Environment preset="studio" environmentIntensity={0.1}  />

      <EffectComposer multisampling={0}>
        <ASCIIPass cellSize={cellSize} charset={charset} colorMode={colorMode as any} tintColor={tintColor} show3D={show3DParam} />
        {/* <SMAA /> */}
        {/* <Bloom intensity={0.6} luminanceThreshold={0.2} mipmapBlur /> */}
        {/* <N8AO aoRadius={1.5} intensity={1.2} /> */}
        {/* <Vignette offset={0.22} darkness={0.85} blendFunction={BlendFunction.NORMAL} /> */}
        {/* <ToneMapping mode={ToneMappingMode.ACES_FILMIC} /> */}
      </EffectComposer>
    </>
  );
}

