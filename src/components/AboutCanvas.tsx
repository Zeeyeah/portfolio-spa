'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import React, { useRef } from 'react'
import * as THREE from 'three'
import { useInView } from '@/hooks/useInView'

const vertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform sampler2D uTexture;
uniform vec2 uMouse;
uniform float uTime;

varying vec2 vUv;

void main() {

    vec2 uv = vUv;

    // interaction distortion
    float dist = distance(uv, uMouse);

    uv += normalize(uv - uMouse) *
          0.015 *
          exp(-dist * 10.0);

    vec4 tex = texture2D(uTexture, uv);

    // grayscale luminance
    float gray = dot(tex.rgb, vec3(0.299, 0.587, 0.114));

    // halftone grid
    float grid = 140.0;

    vec2 gv = fract(uv * grid) - 0.5;

    float d = length(gv);

    // bright areas = bigger circles
    float radius = gray * 0.48;

    float circle = step(d, radius);

    // ONLY render white dots
    // black areas become transparent
    gl_FragColor = vec4(vec3(1.0), circle);
}
`

function HalftonePlane() {
  const materialRef = useRef<any>(null)

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
  const texture = useTexture(`${basePath}/images/profile.jpeg`)

  const mouse = useRef(new THREE.Vector2(0.5, 0.5))

  const { viewport, pointer } = useThree()

  useFrame((state) => {
    if (!materialRef.current) return

    mouse.current.lerp(
      new THREE.Vector2(
        (pointer.x + 1) / 2,
        (pointer.y + 1) / 2
      ),
      0.08
    )

    materialRef.current.uniforms.uMouse.value =
      mouse.current

    materialRef.current.uniforms.uTime.value =
      state.clock.elapsedTime
  })

  const aspect = 10 / 10

const width =
  viewport.width < 6
    ? viewport.width * 0.82
    : viewport.width * 0.38

const height = width / aspect

  return (
    <mesh scale={[width, height, 1]}>
      <planeGeometry args={[1, 1, 64, 64]} />

      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTexture: {
            value: texture,
          },
          uMouse: {
            value: new THREE.Vector2(0.5, 0.5),
          },
          uTime: {
            value: 0,
          },
          uResolution: {
            value: new THREE.Vector2(
              window.innerWidth,
              window.innerHeight
            ),
          },
        }}
      />
    </mesh>
  )
}

export default function AboutR3FCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  // Only render while the footer is on screen.
  const inView = useInView(wrapperRef)

  return (
    <div ref={wrapperRef} className='h-full w-full'>
      <Canvas
        dpr={[1, 2]}
        camera={{
          position: [0, 0, 1.5],
          fov: 45,
        }}
        frameloop={inView ? 'always' : 'never'}
      >
        <HalftonePlane />
      </Canvas>
    </div>
  )
}