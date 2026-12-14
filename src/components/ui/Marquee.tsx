'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { LogoMark } from './LogoMark'

gsap.registerPlugin(ScrollTrigger)

type MarqueeProps = {
  words: string[]
  className?: string
  /** Seconds for one full loop at rest. */
  duration?: number
}

/**
 * Endless band of big type that runs faster while the page is being scrolled.
 * Pauses itself while off-screen.
 */
export function Marquee({ words, className = '', duration = 40 }: MarqueeProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current || !trackRef.current) return

      const loop = gsap.to(trackRef.current, {
        xPercent: -50,
        ease: 'none',
        duration,
        repeat: -1,
        paused: true,
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 220)
          gsap.to(loop, {
            timeScale: boost,
            duration: 0.2,
            overwrite: true,
            onComplete: () => {
              gsap.to(loop, { timeScale: 1, duration: 1.4, ease: 'power2.out' })
            },
          })
        },
      })
    },
    { scope: sectionRef, dependencies: [duration] },
  )

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden border-y border-white/10 bg-black py-8 text-white md:py-16 ${className}`}
      aria-hidden
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((word, i) => (
              <span
                key={word}
                className="flex items-center whitespace-nowrap text-[clamp(2.75rem,9vw,10rem)] font-medium leading-none tracking-[-0.06em]"
              >
                <span
                  className="px-[0.3em]"
                  style={
                    i % 2 === 1
                      ? { color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.55)' }
                      : undefined
                  }
                >
                  {word}
                </span>
                <LogoMark className="h-[0.32em] w-[0.32em] text-white/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
