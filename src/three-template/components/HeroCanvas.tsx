'use client'

import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import { HalftoneCard } from './HalftoneCard'
import { useInView } from '@/hooks/useInView'

// Debug/post-processing imports (r3f-perf, @react-three/postprocessing, ASCIIPass) were
// removed: they were unused but still pulled into the bundle. Re-import them when needed.

type HeroCanvasProps = {
  className?: string;
};

const CARD_LEFT = { colorA: new THREE.Color('#ffffff'), colorBg: new THREE.Color('#000000') }

export default function HeroCanvas({ className }: HeroCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  // Stop rendering the full-screen shader once the hero has scrolled away.
  const inView = useInView(wrapperRef)

  return (
    <div ref={wrapperRef} className={className}>
      <Canvas
        style={{ width: '100%', height: '100%' }}
        camera={{ position: [0, 0, 4], fov: 40 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'never'}
      >
        <HalftoneCard {...CARD_LEFT} />
      </Canvas>
    </div>
  )
}
