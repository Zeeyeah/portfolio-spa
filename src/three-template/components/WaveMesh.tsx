"use client";

import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import vert from "@/three-template/shaders/wave.vert.glsl";
import frag from "@/three-template/shaders/wave.frag.glsl";

export function WaveMesh() {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <mesh
      ref={meshRef}
      onClick={() => {
        if (!meshRef.current) return;
        gsap.fromTo(
          meshRef.current.scale,
          { x: 1, y: 1, z: 1 },
          { x: 1.12, y: 1.12, z: 1.12, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out" },
        );
      }}
      castShadow
      receiveShadow
    >
      <planeGeometry args={[2.6, 2.6, 96, 96]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        transparent={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

