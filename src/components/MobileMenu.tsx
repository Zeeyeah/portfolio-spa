'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'

import { useLenis, useScrollToSection } from './LenisProvider'
import { homeSections, mailto, socials } from '@/data/site'

/** "Menu" button plus a full-screen overlay with the site's sections. Shown below md. */
export function MobileMenu({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  const lenis = useLenis()
  const scrollToSection = useScrollToSection()

  useEffect(() => setMounted(true), [])

  useGSAP(
    () => {
      if (!overlayRef.current) return

      tl.current = gsap
        .timeline({ paused: true })
        .set(overlayRef.current, { visibility: 'visible' })
        .fromTo(
          overlayRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power4.inOut' },
        )
        .fromTo(
          overlayRef.current.querySelectorAll('.menu-reveal'),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' },
          '-=0.3',
        )
    },
    { dependencies: [mounted] },
  )

  useEffect(() => {
    if (!tl.current) return
    if (open) {
      lenis?.stop()
      tl.current.timeScale(1).play()
    } else {
      lenis?.start()
      tl.current.timeScale(1.6).reverse()
    }
  }, [open, lenis])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const goTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // let the overlay start closing before the page glides
    setTimeout(() => scrollToSection(id), 250)
  }

  const linkClass =
    'menu-reveal block text-[clamp(2.75rem,13vw,4.5rem)] font-[600] leading-[1] tracking-[-0.06em]'

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={`pointer-events-auto -m-2 flex min-h-[44px] items-center gap-2 p-2 text-sm uppercase tracking-[0.18em] ${className}`}
      >
        Menu
        <span className="flex flex-col gap-[5px]" aria-hidden>
          <span className="block h-px w-5 bg-white" />
          <span className="block h-px w-5 bg-white" />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            aria-hidden={!open}
            className="invisible fixed inset-0 z-[100] flex flex-col bg-white text-black md:hidden"
          >
            <div className="flex items-center justify-between px-3 py-4">
              <span className="text-base font-medium tracking-[-0.05em]">Ziya Uddin.</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="-m-2 flex min-h-[44px] items-center gap-2 p-2 text-sm uppercase tracking-[0.18em]"
              >
                Close
                <span className="relative block h-4 w-4" aria-hidden>
                  <span className="absolute left-0 top-1/2 block h-px w-4 rotate-45 bg-black" />
                  <span className="absolute left-0 top-1/2 block h-px w-4 -rotate-45 bg-black" />
                </span>
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-3">
              {homeSections.map((section, i) => (
                <div key={section.id} className="overflow-hidden">
                  <a href={`/#${section.id}`} onClick={goTo(section.id)} className={linkClass}>
                    <span className="mr-3 align-top text-[11px] font-normal tracking-[0.2em] opacity-40">
                      0{i + 1}
                    </span>
                    {section.label}
                  </a>
                </div>
              ))}
              <div className="overflow-hidden">
                <Link href="/quote" onClick={() => setOpen(false)} className={linkClass}>
                  <span className="mr-3 align-top text-[11px] font-normal tracking-[0.2em] opacity-40">
                    0{homeSections.length + 1}
                  </span>
                  Pricing
                </Link>
              </div>
            </nav>

            <div className="border-t border-black/10 px-3 pb-8 pt-6">
              <div className="overflow-hidden">
                <a
                  href={mailto('Portfolio website — Enquiry')}
                  className="menu-reveal mb-6 inline-flex items-center gap-2 text-2xl tracking-[-0.04em]"
                >
                  Get in touch <ArrowUpRight size={20} aria-hidden />
                </a>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 overflow-hidden">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="menu-reveal flex min-h-[44px] items-center text-xs uppercase tracking-[0.18em] opacity-60"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
