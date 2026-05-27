'use client'

import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera } from '@react-three/drei'
import { useEffect, useRef, useMemo } from 'react'
import { HalftoneCard } from './HalftoneCard'
import { EffectComposer, Bloom, SMAA, Vignette, ToneMapping, N8AO } from "@react-three/postprocessing";
import ASCIIPass from './ASCIIPass'
import { Perf } from 'r3f-perf'




type HeroCanvasProps = {
  className?: string;
};

export default function HeroCanvas({ className }: HeroCanvasProps) {
  const CARD_LEFT  = { colorA: new THREE.Color('#ffffff'), colorBg: new THREE.Color('#000000') }

  return (
    <Canvas
          className={className}
          style={{ width: "100%", height: "100%" }}
          camera={{ position: [0, 0, 4], fov: 40 }}
          gl={{ antialias: true, alpha: false }}
  dpr={[1, 2]} 
        >
          <HalftoneCard {...CARD_LEFT} />
           {/* <Perf position="top-left" /> */}
           {/* <EffectComposer multisampling={0}>
            <Bloom intensity={0.6} luminanceThreshold={0.2} mipmapBlur />
           </EffectComposer> */}
    </Canvas>
  )
}