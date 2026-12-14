'use client'

import React, { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import AboutR3FCanvas from './AboutCanvas'

import { ArrowUpRight } from 'lucide-react'
import { mailto, socials } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  'JavaScript',
  'Frontend Frameworks',
  'Node.js',
  'Three.js',
  'GLSL',
  'WebGL / WebGPU',
  'WebXR',
  'Blender',
  'Illustrator',
  'Premiere Pro',
  'Figma',
]

export default function AboutFooter() {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const elements =
        gsap.utils.toArray<HTMLElement>('.footer-reveal')

      gsap.fromTo(
        elements,
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    },
    { scope: container }
  )

  return (
    <footer
      ref={container}
      id='about'
      className='relative min-h-screen overflow-hidden bg-black text-white'
    >
      {/* top line */}
      <div className='absolute top-0 left-0 h-px w-full bg-white/10' />

      <div className='mx-auto flex min-h-screen max-w-[1800px] flex-col justify-between px-6 py-10 md:px-12 md:py-14'>

        {/* top */}
        <div className='grid grid-cols-1 gap-20 md:grid-cols-[1.2fr_0.8fr]'>

          {/* about */}
          <div>
            <p className='footer-reveal mb-6 text-[11px] uppercase tracking-[0.3em] text-white/35'>
              About
            </p>

            <h2 className='footer-reveal text-[clamp(3rem,8vw,9rem)] leading-[0.9] tracking-[-0.07em]'>
              Ziya
              <br />
              Uddin.
            </h2>

            <p className='footer-reveal mt-10 max-w-[760px] text-lg leading-[1.6] text-white/65 md:text-2xl relative z-10'>
              Creative developer focused on building immersive,
              interactive, and visually driven digital experiences.
              Based in Hyderabad, India — passionate about creative
              coding, motion, and crafting interfaces that feel alive.
              Constantly exploring emerging technologies, experimenting
              with new tools, and pushing ideas beyond conventional web
              experiences.
            </p>

            {/* Phones: portrait gets its own square below the bio.
                Desktop: it sits behind the whole footer, dimmed. */}
            <div className='relative -mx-6 mt-10 aspect-square brightness-[55%] md:absolute md:inset-0 md:mx-0 md:mt-0 md:aspect-auto md:brightness-[30%]'>
              <AboutR3FCanvas />
            </div>
            
          </div>

          {/* side */}
          <div className='flex flex-col justify-end md:items-end'>
            <div className='w-full max-w-[420px]'>

              <div className='footer-reveal mb-16'>
                <p className='mb-6 text-[11px] uppercase tracking-[0.25em] text-white/35'>
                  Skills
                </p>

                <div className='flex flex-wrap gap-2'>
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className='rounded-full border border-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-white/55'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className='footer-reveal'>
                <p className='mb-4 text-[11px] uppercase tracking-[0.25em] text-white/35'>
                  Contact
                </p>

                <Link
                  href={mailto()}
                  className='group inline-flex items-center gap-4'
                >
                  <span className='text-[clamp(2rem,3vw,3.5rem)] tracking-[-0.05em]'>
                    Let’s Talk
                  </span>

                  <div className='relative h-px w-16 overflow-hidden bg-white/20'>
                    <div className='absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100' />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className='mt-24 border-t border-white/10 pt-8'>

          <div className='flex flex-col gap-10 md:flex-row md:items-end md:justify-between'>

            {/* socials */}
            <div className='footer-reveal flex flex-wrap items-center gap-5'>
              {socials.map((social) => {
                const Icon = ArrowUpRight

                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='group flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-white/45 transition-colors duration-300 hover:text-white'
                  >
                    <Icon
                      size={16}
                      className='transition-transform duration-300 group-hover:-translate-y-[2px]'
                    />

                    <span>{social.name}</span>
                  </Link>
                )
              })}
            </div>

            {/* copyright */}
            <div className='footer-reveal flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-white/30 md:items-end'>
              <p>
                © 2026 Ziya Uddin
              </p>

              <p>
                Designed & Developed with motion and code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}