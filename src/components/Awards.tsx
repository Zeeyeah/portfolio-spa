'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hasHref } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

const awards = [
  {
    title: 'Grand Prize',
    subtitle: 'Google Maps Photorealistic Hackathon',
    project: 'Daryaft',
    tech: ['Next.js', 'GSAP', 'Google Maps 3D API'],
    cta: 'View Live',
    href: '#',
  },
  {
    title: '#1 in Best Immersive Category',
    subtitle: 'Google Maps Platform Awards 2025',
    project: 'Daryaft',
    tech: [],
    cta: 'View Link',
    href: '#',
  },
  {
    title: 'Honorable Mention',
    subtitle: 'Meta Horizon Hackathon',
    project: 'Retro Panel',
    tech: ['Three.js', 'WebXR'],
    cta: 'View Live',
    href: '#',
  },
]

export default function AwardsSection() {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('.award-item')

      items.forEach((item) => {
        const lines = item.querySelectorAll('.reveal')

        gsap.fromTo(
          lines,
          {
            y: 80,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.08,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none restart reverse',
            },
          }
        )

        gsap.fromTo(
          item,
          {
            borderColor: 'rgba(255,255,255,0)',
          },
          {
            borderColor: 'rgba(255,255,255,0.12)',
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none restart reverse',
            },
          }
        )
      })
    },
    { scope: container }
  )

  return (
    <section
      ref={container}
      id="awards"
      className="relative min-h-screen bg-black text-white overflow-hidden"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[1800px] flex-col justify-center px-6 py-24 md:px-10">
        
        {/* heading */}
        <div className="mb-20 overflow-hidden">
          <p className="reveal mb-4 text-[10px] uppercase tracking-[0.35em] text-white/40">
            Recognition
          </p>

          <h2 className="reveal max-w-4xl text-[clamp(2.5rem,7vw,8rem)] leading-[0.95] tracking-[-0.05em]">
            Selected
            <br />
            Awards
          </h2>
        </div>

        {/* awards */}
        <div className="grid grid-cols-1 border-t border-white/10 md:grid-cols-3">
          {awards.map((award, index) => (
            <div
              key={index}
              className="award-item flex min-h-0 flex-col md:min-h-[420px] justify-between border-b border-white/10 py-10 md:border-b-0 md:border-r md:px-8 md:py-12 last:border-r-0"
            >
              <div>
                <p className="reveal mb-6 text-xs uppercase tracking-[0.25em] text-white/35">
                  0{index + 1}
                </p>

                <h3 className="reveal mb-5 text-[clamp(1.5rem,2vw,2.5rem)] leading-[1] tracking-[-0.04em]">
                  {award.title}
                </h3>

                <p className="reveal mb-8 max-w-sm text-sm leading-relaxed text-white/55">
                  {award.subtitle}
                </p>

                <div className="reveal mb-8">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/35">
                    Project
                  </p>

                  <p className="text-lg tracking-[-0.03em]">
                    {award.project}
                  </p>
                </div>

                {award.tech.length > 0 && (
                  <div className="reveal flex flex-wrap gap-2">
                    {award.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-white/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {hasHref(award.href) && (
              <a
                href={award.href}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group mt-14 inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-white"
              >
                {award.cta}

                <span className="block h-px w-10 bg-white/40 transition-all duration-300 group-hover:w-16 group-hover:bg-white" />
              </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}