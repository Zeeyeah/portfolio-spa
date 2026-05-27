import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useCursorTexture } from '../hooks/useCursorTexture'

import vertSrc from "@/three-template/shaders/halftone.vert.glsl";
import fragSrc from "@/three-template/shaders/halftone.frag.glsl";
import perlinNoise from "../../../public/perlinnoise.webp";

const LOAD_DURATION = 2.4  // seconds for intro sweep

export function HalftoneCard({
  colorA  = new THREE.Color('#ffffff'),
  colorBg = new THREE.Color('#0a0a0f'),
}) {
  const meshRef    = useRef()
  const matRef     = useRef()
  const startTime  = useRef(null)
  const { size, camera } = useThree()
  const cursorTex  = useCursorTexture()

  // Compute plane size that exactly fills the viewport at z=0
  // camera is PerspectiveCamera; plane sits at z=0, camera at z=some distance
  const getPlaneSize = () => {
    const cam = camera
    if (!cam.isPerspectiveCamera) return [2, 2]
    // visible height at z=0: 2 * tan(fov/2) * distance
    const dist   = cam.position.z
    const vFov   = (cam.fov * Math.PI) / 180
    const planeH = 2 * Math.tan(vFov / 2) * dist
    const planeW = planeH * (size.width / size.height)
    return [planeW, planeH]
  }

  const uniforms = useMemo(() => ({
    uTime:          { value: 0 },
    uLoadProgress:  { value: -1 },        // explicitly starts at 0
    uResolution:    { value: new THREE.Vector2(size.width, size.height) },
    uCursorTexture: { value: cursorTex },
    uColorA:        { value: colorA },
    uColorBg:       { value: colorBg },
    uNoiseTex:       { value: new THREE.Texture(perlinNoise) }, // placeholder, set in shader
  }), []) // eslint-disable-line react-hooks/exhaustive-deps

  useFrame(({ clock }) => {
    if (!matRef.current) return

    // Capture start time on the very first frame so progress begins at 0
    if (startTime.current === null) {
      startTime.current = clock.elapsedTime
    }

    const elapsed = clock.elapsedTime - startTime.current

    matRef.current.uniforms.uTime.value         = clock.elapsedTime
    matRef.current.uniforms.uLoadProgress.value = Math.min(elapsed / LOAD_DURATION, 1.0)
    matRef.current.uniforms.uResolution.value.set(size.width, size.height)
    matRef.current.uniforms.uCursorTexture.value = cursorTex

    // Keep plane filling the viewport if window resizes
    if (meshRef.current) {
      const [w, h] = getPlaneSize()
      meshRef.current.scale.set(w, h, 1)
    }
  })

  const [initW, initH] = getPlaneSize()

  return (
    <mesh ref={meshRef} scale={[initW, initH, 1]}>
      {/* Unit plane — scaled to fill viewport via mesh scale */}
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertSrc}
        fragmentShader={fragSrc}
        uniforms={uniforms}
      />
    </mesh>
  )
}
