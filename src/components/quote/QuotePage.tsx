'use client'

import { useRef, type PointerEvent } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, CornerDownRight } from 'lucide-react'

import { AnimatedHeading } from '@/components/AnimatedHeading'
import { AnimatedParagraph } from '@/components/AnimatedParagraph'
import { ScrollAnimatedHeading } from '@/components/ScrollAnimatedHeading'
import DotField from './DotField'

gsap.registerPlugin(ScrollTrigger)

const EMAIL = 'zu0827992@gmail.com'

type PricePart = number | string

type Tier = {
  index: string
  name: string
  shortName: string
  kicker: string
  price: PricePart[]
  features: string[]
  recommended?: boolean
  variant: 'dark' | 'light' | 'experimental'
}

const tiers: Tier[] = [
  {
    index: '01',
    name: 'Starter',
    shortName: 'Starter',
    kicker: 'Clean & considered',
    price: [25000],
    variant: 'dark',
    features: [
      'Custom visual design',
      'Responsive mobile and desktop',
      'About, projects, experience, contact',
      'Subtle animations',
    ],
  },
  {
    index: '02',
    name: 'Creative',
    shortName: 'Creative',
    kicker: 'Motion-led',
    price: [40000, 50000],
    recommended: true,
    variant: 'light',
    features: [
      'Everything in Starter',
      'Custom interactions and transitions',
      'GSAP animations',
      'Creative project presentations',
      'Smooth scrolling and micro-interactions',
      'SEO and performance optimisation',
      'Custom Art / Illustrations (no AI)',
    ],
  },
  {
    index: '03',
    name: 'Premium / Experimental',
    shortName: 'Premium',
    kicker: 'Art-directed & WebGL',
    price: [70000, '1L+'],
    variant: 'experimental',
    features: [
      'Unique art direction',
      'Advanced GSAP animations',
      'Three.js / WebGL elements',
      'Custom shaders or 3D scenes',
      'More elaborate interactions',
    ],
  },
]

const marqueeWords = ['Starter', 'Creative', 'Experimental', 'Motion', 'WebGL', 'Art Direction']

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/zeeyeahaha/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ziya-uddin-70622a24b/' },
  { name: 'GitHub', href: 'https://github.com/Zeeyeah' },
]

const formatINR = (n: number) => n.toLocaleString('en-IN')

const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`

function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 210 210" fill="none" aria-hidden>
      <path
        d="M105.346 43.346C95.3456 44.1461 73.3454 13.8462 57.8454 6.84597C43.3456 13.8458 47.8454 9.34617 34.3454 23.3462C23.5454 34.5462 46.8454 59.3462 59.8454 70.3462C77.3454 55.8462 80.8454 51.3462 88.3454 55.3461C94.3454 58.5461 88.1788 67.6795 84.3454 71.8462L149.846 6.846C143.846 6.34595 117.846 42.346 105.346 43.346Z"
        fill="currentColor"
      />
      <path
        d="M106.191 163.988C116.455 163.349 138.493 193.998 154.263 201.246C169.245 194.48 164.556 198.907 178.632 185.125C189.892 174.1 166.428 148.929 153.289 137.722C135.104 151.939 131.44 156.382 123.82 152.263C117.724 148.967 123.346 139.451 127.346 135.346L59.9566 199.77C66.0985 200.366 93.3603 164.788 106.191 163.988Z"
        fill="currentColor"
      />
      <circle cx="39.3457" cy="39.3459" r="38" fill="currentColor" />
      <circle cx="171.346" cy="170.346" r="38" fill="currentColor" />
      <rect
        x="171.698"
        y="-15.6541"
        width="75.5849"
        height="264.957"
        rx="37.7925"
        transform="rotate(45 171.698 -15.6541)"
        fill="currentColor"
      />
    </svg>
  )
}

function SeeWorkButton({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group relative inline-flex w-fit items-center gap-3 overflow-hidden rounded-full border border-white/25 px-5 py-3 text-xs uppercase tracking-[0.2em] text-white transition-colors duration-500 hover:border-white hover:text-black md:px-6 md:py-3.5 ${className}`}
    >
      <span
        className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        aria-hidden
      />
      <span className="relative">See my work</span>
      <ArrowUpRight
        size={16}
        className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
      />
    </Link>
  )
}

function Price({ parts }: { parts: PricePart[] }) {
  return (
    <div className="flex flex-wrap items-baseline text-[clamp(2.25rem,3.4vw,4rem)] font-medium leading-[1] tracking-[-0.05em] tabular-nums">
      {parts.map((part, i) => (
        <span key={i} className="whitespace-nowrap">
          {i > 0 && <span className="mx-[0.12em] opacity-30">–</span>}
          <span className="mr-[0.04em] text-[0.62em] align-top opacity-50">₹</span>
          {typeof part === 'number' ? <span data-count={part}>{formatINR(part)}</span> : part}
        </span>
      ))}
    </div>
  )
}

function TierCard({ tier }: { tier: Tier }) {
  const isLight = tier.variant === 'light'
  const hairline = isLight ? 'border-black/10' : 'border-white/10'

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <article
      onPointerMove={onPointerMove}
      className={[
        'tier-card group relative flex flex-col overflow-hidden px-6 py-12 md:px-8 md:py-14 xl:px-10',
        isLight
          ? 'bg-white text-black md:-mt-16 md:pb-28'
          : 'border-b border-white/10 bg-black text-white md:border-b-0',
        tier.variant === 'dark' ? 'md:border-r' : '',
        tier.variant === 'experimental' ? 'md:border-l' : '',
      ].join(' ')}
    >
      {tier.variant === 'experimental' && (
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 opacity-30 transition-opacity duration-700 group-hover:opacity-60">
            <DotField spacing={14} reach={120} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black" />
        </div>
      )}

      {/* cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), ${
            isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)'
          }, transparent 65%)`,
        }}
        aria-hidden
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="reveal mb-12 flex min-h-[28px] items-center justify-between">
          <span className="text-xs uppercase tracking-[0.25em] opacity-40">{tier.index}</span>

          {tier.recommended && (
            <span className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              My recommendation
            </span>
          )}
        </div>

        <p className="reveal mb-3 text-[10px] uppercase tracking-[0.3em] opacity-40">{tier.kicker}</p>

        <h3 className="reveal mb-10 text-[clamp(2rem,3vw,3.5rem)] leading-[0.95] tracking-[-0.05em] md:min-h-[1.9em]">
          {tier.name}
        </h3>

        <div className="reveal">
          <Price parts={tier.price} />
        </div>

        <ul className={`mb-16 mt-12 border-b ${hairline}`}>
          {tier.features.map((feature, i) => {
            const isInherit = feature.startsWith('Everything in')
            return (
              <li
                key={feature}
                className={`reveal group/li relative flex items-baseline gap-5 border-t py-4 text-[15px] leading-snug md:text-base ${hairline}`}
              >
                <span
                  className={`absolute left-0 top-[-1px] h-px w-0 transition-[width] duration-500 ease-out group-hover/li:w-full ${
                    isLight ? 'bg-black' : 'bg-white'
                  }`}
                  aria-hidden
                />
                {isInherit ? (
                  <CornerDownRight size={14} className="shrink-0 translate-y-[2px] opacity-50" />
                ) : (
                  <span className="w-[14px] shrink-0 text-[10px] tabular-nums opacity-35">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                )}
                <span
                  className={`transition-transform duration-500 ease-out group-hover/li:translate-x-1 ${
                    isInherit ? 'font-medium' : 'opacity-75'
                  }`}
                >
                  {feature}
                </span>
              </li>
            )
          })}
        </ul>

        <a
          href={mailto(`Portfolio website — ${tier.name}`)}
          className={`reveal group/cta mt-auto inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.2em] transition-opacity duration-300 ${
            isLight ? 'opacity-80 hover:opacity-100' : 'opacity-70 hover:opacity-100'
          }`}
        >
          Choose {tier.shortName}
          <span
            className={`block h-px w-10 transition-all duration-300 group-hover/cta:w-16 ${
              isLight ? 'bg-black' : 'bg-white'
            }`}
          />
        </a>
      </div>
    </article>
  )
}

export default function QuotePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const heroFieldRef = useRef<HTMLDivElement>(null)
  const scrollCueRef = useRef<HTMLSpanElement>(null)

  const tiersRef = useRef<HTMLElement>(null)
  const splitContainer = useRef<HTMLDivElement>(null)
  const splitTop = useRef<HTMLDivElement>(null)
  const splitBottom = useRef<HTMLDivElement>(null)

  const marqueeRef = useRef<HTMLElement>(null)
  const marqueeTrack = useRef<HTMLDivElement>(null)

  const closingRef = useRef<HTMLElement>(null)

  // Hero: parallax dot field + looping scroll cue
  useGSAP(
    () => {
      if (!heroRef.current || !heroFieldRef.current) return

      gsap.fromTo(heroFieldRef.current, { opacity: 0 }, { opacity: 1, duration: 2, ease: 'power2.out' })

      gsap.to(heroFieldRef.current, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.fromTo(
        '.hero-cta',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 1.1, ease: 'power3.out' },
      )

      if (scrollCueRef.current) {
        gsap.fromTo(
          scrollCueRef.current,
          { scaleY: 0, transformOrigin: 'top' },
          { scaleY: 1, duration: 1.1, ease: 'power3.inOut', repeat: -1, repeatDelay: 0.3, yoyo: true },
        )
      }
    },
    { scope: heroRef },
  )

  // Split curtain reveal, same move as the home page's section intros
  useGSAP(() => {
    if (!splitContainer.current || !splitTop.current || !splitBottom.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: splitContainer.current,
        start: 'top top',
        end: '+=100%',
        scrub: true,
        pin: true,
      },
    })

    tl.to(splitTop.current, { yPercent: -100, ease: 'power4.in', delay: 0.2 }, 0)
    tl.to(splitBottom.current, { yPercent: 100, ease: 'power4.in', delay: 0.2 }, 0)
    tl.set(splitBottom.current, { display: 'none' })
    tl.set(splitTop.current, { display: 'none' })
  }, [])

  // Tier heading, cards, and counting prices
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.tiers-intro .reveal').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            delay: i * 0.08,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('.tier-card').forEach((card) => {
        gsap.fromTo(
          card.querySelectorAll('.reveal'),
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.05,
            ease: 'power4.out',
            scrollTrigger: { trigger: card, start: 'top 80%', toggleActions: 'play none none reverse' },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const counter = { value: 0 }
        el.textContent = '0'

        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = formatINR(Math.round(counter.value / 100) * 100)
          },
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      })
    },
    { scope: tiersRef },
  )

  // Marquee that speeds up with scroll velocity
  useGSAP(
    () => {
      if (!marqueeRef.current || !marqueeTrack.current) return

      const loop = gsap.to(marqueeTrack.current, {
        xPercent: -50,
        ease: 'none',
        duration: 40,
        repeat: -1,
      })

      ScrollTrigger.create({
        trigger: marqueeRef.current,
        start: 'top bottom',
        end: 'bottom top',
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
    { scope: marqueeRef },
  )

  // Closing section
  useGSAP(
    () => {
      gsap.fromTo(
        '.closing-reveal',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: { trigger: closingRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        },
      )
    },
    { scope: closingRef },
  )

  return (
    <div className="page">
      {/* min-w-0: keep the marquee's wide track from stretching the page grid */}
      <main className="content min-w-0">
        {/* ─── Hero ─────────────────────────────────────────── */}
        <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-black text-white">
          <div
            ref={heroFieldRef}
            className="absolute -top-[10%] left-0 h-[120%] w-full opacity-0 will-change-transform"
            style={{
              maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%)',
            }}
            aria-hidden
          >
            <DotField spacing={16} reach={180} />
          </div>

          <div className="pointer-events-none relative z-10 flex h-full w-full flex-col justify-between">
            <nav className="relative flex w-full items-center justify-between bg-gradient-to-b from-black to-black/0 px-3 py-4 md:p-4">
              <Link href="/" className="pointer-events-auto">
                <AnimatedHeading delay={0.2} className="text-base sm:text-lg md:text-xl" as="h3">
                  Ziya Uddin.
                </AnimatedHeading>
              </Link>
              <div className="absolute left-1/2 hidden -translate-x-1/2 uppercase md:flex">
                <AnimatedHeading delay={0.35} as="h5">
                  Quotation — 2026
                </AnimatedHeading>
              </div>
              <Link href={mailto('Portfolio website — Enquiry')} className="pointer-events-auto">
                <AnimatedHeading delay={0.4} className="text-sm sm:text-base md:text-lg" as="h5">
                  Get in touch
                </AnimatedHeading>
              </Link>
            </nav>

            <div className="flex flex-col items-center px-3 text-center">
              <AnimatedParagraph
                delay={0.5}
                className="mb-4 max-w-none text-[9px] uppercase tracking-[0.25em] text-white/50 md:mb-6 md:text-xs md:tracking-[0.35em]"
              >
                Portfolio website — design & development
              </AnimatedParagraph>
              <AnimatedHeading
                delay={0.4}
                as="h1"
                className="text-[clamp(3.25rem,13vw,15rem)] font-[600] leading-[0.9] tracking-[-0.07em]"
              >
                Quotation.
              </AnimatedHeading>
            </div>

            <div className="pointer-events-auto grid grid-cols-1 gap-6 px-3 pb-8 md:grid-cols-[1fr_auto_1fr] md:items-end md:px-4 md:pb-12">
              <div className="flex flex-col items-start gap-5 md:gap-6">
                <AnimatedParagraph
                  delay={0.8}
                  className="max-w-[22ch] text-sm text-white/70 sm:text-base md:text-2xl"
                >
                  Three ways to build it, from clean to experimental.
                </AnimatedParagraph>
                <SeeWorkButton className="hero-cta opacity-0" />
              </div>

              <div className="hidden flex-col items-center gap-3 md:flex" aria-hidden>
                <span className="text-[10px] uppercase tracking-[0.35em] text-white/40">Scroll</span>
                <span className="relative block h-12 w-px overflow-hidden bg-white/15">
                  <span ref={scrollCueRef} className="absolute inset-0 bg-white" />
                </span>
              </div>

              <dl className="grid grid-cols-3 gap-4 text-[10px] uppercase tracking-[0.2em] text-white/45 md:justify-self-end md:gap-8">
                {tiers.map((tier) => (
                  <div key={tier.index} className="flex flex-col gap-2">
                    <dt>
                      {tier.index} / {tier.shortName}
                    </dt>
                    <dd className="text-base normal-case tracking-[-0.02em] text-white md:text-xl">
                      ₹
                      {tier.price
                        .map((p) => (typeof p === 'number' ? `${p / 1000}k` : p))
                        .join('–')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ─── Tiers (with split curtain intro) ─────────────── */}
        <section ref={tiersRef} className="relative bg-black text-white">
          <div className="h-screen" />

          <div className="tiers-intro mx-auto w-full max-w-[1800px] px-6 pb-16 pt-10 md:px-10 md:pb-32">
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div className="overflow-hidden">
                <p className="reveal mb-4 max-w-none text-[10px] uppercase tracking-[0.35em] text-white/40">
                  Pricing
                </p>
                <h2 className="reveal text-[clamp(2.5rem,7vw,8rem)] leading-[0.95] tracking-[-0.05em]">
                  Pick your
                  <br />
                  level of craft.
                </h2>
              </div>
              <p className="reveal max-w-[34ch] text-base leading-relaxed text-white/55 md:text-right md:text-lg">
                Every tier is designed and built by hand. Each one steps up how much the site moves, reacts and
                surprises.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1800px] px-0 pb-24 md:px-10 md:pb-40">
            <div className="grid grid-cols-1 border-t border-white/10 md:grid-cols-3 md:items-stretch">
              {tiers.map((tier) => (
                <TierCard key={tier.index} tier={tier} />
              ))}
            </div>
          </div>

          <div
            ref={splitContainer}
            className="pointer-events-none absolute left-0 top-0 z-30 grid h-screen w-full grid-rows-2 overflow-hidden"
          >
            <div ref={splitTop} className="flex items-end justify-center overflow-hidden bg-white">
              <ScrollAnimatedHeading parentRef={tiersRef} className="translate-y-1/2 font-[600] text-black">
                The Tiers.
              </ScrollAnimatedHeading>
            </div>
            <div ref={splitBottom} className="-mt-px flex items-start justify-center overflow-hidden bg-white">
              <ScrollAnimatedHeading parentRef={tiersRef} className="-translate-y-1/2 font-[600] text-black">
                The Tiers.
              </ScrollAnimatedHeading>
            </div>
          </div>
        </section>

        {/* ─── Marquee ──────────────────────────────────────── */}
        <section
          ref={marqueeRef}
          className="relative overflow-hidden border-y border-white/10 bg-black py-10 text-white md:py-16"
          aria-hidden
        >
          <div ref={marqueeTrack} className="flex w-max will-change-transform">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {marqueeWords.map((word, i) => (
                  <span
                    key={word}
                    className="flex items-center whitespace-nowrap text-[clamp(3rem,9vw,10rem)] font-medium leading-none tracking-[-0.06em]"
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

        {/* ─── Closing ──────────────────────────────────────── */}
        <section ref={closingRef} className="relative overflow-hidden bg-black text-white">
          <div className="mx-auto flex min-h-[90vh] max-w-[1800px] flex-col justify-between px-6 py-16 md:px-12 md:py-20">
            <div className="grid grid-cols-1 gap-16 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="closing-reveal mb-6 text-[11px] uppercase tracking-[0.3em] text-white/35">
                  Next step
                </p>
                <a href={mailto('Portfolio website — Enquiry')} className="group inline-block">
                  <h2 className="closing-reveal text-[clamp(3rem,10vw,11rem)] font-[600] leading-[0.88] tracking-[-0.07em]">
                    Let’s build
                    <br />
                    <span className="inline-flex items-center gap-[0.15em]">
                      yours.
                      <ArrowUpRight
                        className="h-[0.6em] w-[0.6em] transition-transform duration-500 ease-out group-hover:-translate-y-[0.08em] group-hover:translate-x-[0.08em]"
                        strokeWidth={1.25}
                      />
                    </span>
                  </h2>
                </a>
                <div className="closing-reveal mt-12">
                  <SeeWorkButton />
                </div>
              </div>

              <div className="flex flex-col justify-end md:items-end">
                <div className="closing-reveal w-full max-w-[420px]">
                  <p className="mb-6 text-[11px] uppercase tracking-[0.25em] text-white/35">Not sure which fits?</p>
                  <p className="mb-10 text-lg leading-[1.6] text-white/65">
                    Send a few lines about your work and the feeling you want the site to have, and I’ll point
                    you to the right tier.
                  </p>
                  <Link href={mailto('Portfolio website — Enquiry')} className="group block">
                    <span className="break-all text-[clamp(1.5rem,2.4vw,2.5rem)] tracking-[-0.05em]">{EMAIL}</span>
                    <span className="relative mt-3 block h-px w-full overflow-hidden bg-white/15">
                      <span className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-24 border-t border-white/10 pt-8">
              <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                <div className="closing-reveal flex flex-wrap items-center gap-5">
                  <Link
                    href="/"
                    className="group flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-white transition-opacity duration-300 hover:opacity-70"
                  >
                    <span className="block h-px w-8 bg-white transition-all duration-300 group-hover:w-12" />
                    Portfolio
                  </Link>
                  {socials.map((social) => (
                    <Link
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      className="group flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-white/45 transition-colors duration-300 hover:text-white"
                    >
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-[2px]" />
                      <span>{social.name}</span>
                    </Link>
                  ))}
                </div>

                <div className="closing-reveal flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-white/30 md:items-end">
                  <p>© 2026 Ziya Uddin</p>
                  <p>Prices in INR</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
