'use client'

import { useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'

import { PillLink } from './ui/PillLink'
import { shortPrice, tiers } from '@/data/pricing'

gsap.registerPlugin(ScrollTrigger)

/** Short "work with me" block on the home page that points to /quote. */
export default function PricingTeaser() {
  const container = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.teaser-reveal',
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: { trigger: container.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        },
      )
    },
    { scope: container },
  )

  return (
    <section ref={container} id="pricing" className="relative bg-black text-white">
      <div className="mx-auto grid w-full max-w-[1800px] grid-cols-1 gap-14 px-6 py-24 md:grid-cols-[1fr_1fr] md:gap-20 md:px-10 md:py-36">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <p className="teaser-reveal mb-4 max-w-none text-[10px] uppercase tracking-[0.35em] text-white/40">
              Work with me
            </p>
            <h2 className="teaser-reveal text-[clamp(2.5rem,7vw,8rem)] leading-[0.95] tracking-[-0.05em]">
              Have a project
              <br />
              in mind?
            </h2>
          </div>
          <div className="teaser-reveal">
            <PillLink href="/quote">See pricing</PillLink>
          </div>
        </div>

        <ul className="self-end border-b border-white/10">
          {tiers.map((tier) => (
            <li key={tier.index} className="teaser-reveal">
              <Link
                href="/quote"
                className="group relative flex min-h-[64px] items-center gap-4 border-t border-white/10 py-6 md:gap-8 md:py-8"
              >
                <span
                  className="absolute left-0 top-[-1px] h-px w-0 bg-white transition-[width] duration-500 ease-out group-hover:w-full"
                  aria-hidden
                />
                <span className="w-6 shrink-0 text-[10px] uppercase tracking-[0.25em] text-white/35">{tier.index}</span>
                <span className="flex flex-1 flex-col gap-1 transition-transform duration-500 ease-out group-hover:translate-x-1 md:flex-row md:items-baseline md:gap-4">
                  <span className="text-[clamp(1.5rem,2.4vw,2.5rem)] leading-none tracking-[-0.05em]">
                    {tier.shortName}
                  </span>
                  {tier.recommended && (
                    <span className="text-[10px] uppercase tracking-[0.25em] text-white/45">Recommended</span>
                  )}
                </span>
                <span className="text-base tabular-nums tracking-[-0.02em] text-white/70 md:text-xl">
                  {shortPrice(tier.price)}
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-white"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
