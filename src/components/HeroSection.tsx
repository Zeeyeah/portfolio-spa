'use client'
import React, { useRef } from 'react'
import HeroCanvas from '../three-template/components/HeroCanvas'
import { AnimatedHeading } from '@/components/AnimatedHeading'
import Link from 'next/link'
import { AnimatedParagraph } from '@/components/AnimatedParagraph'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HeroSection = () => {

    const heroRef = useRef<HTMLDivElement>(null);
    const canvasWrapperRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<SVGSVGElement>(null);

    useGSAP(() => {
      if(!logoRef.current) return;
  
      gsap.set(logoRef.current, { scale: 2, filter: 'blur(20px)', })
  
      gsap.to(logoRef.current, {scale: 1, duration: 2, filter: 'blur(0px)', opacity: 1, ease: "power3.out", delay: 2})
    })

    useGSAP(() => {
      const hero = heroRef.current
      const canvasWrapper = canvasWrapperRef.current
      if (!hero || !canvasWrapper) return

      gsap.to(canvasWrapper, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, { scope: heroRef })

  return (
    <div ref={heroRef} className="relative h-screen w-full bg-black overflow-hidden">
          <div
            ref={canvasWrapperRef}
            className="absolute left-0 w-full h-[120%] -top-[10%] will-change-transform"
            aria-hidden
          >
            {/* <HeroCanvas className="w-full h-full" /> */}
          </div>
          <div className="overlay-text relative z-10 h-full w-full flex flex-col justify-between pointer-events-none">
            <nav className="flex justify-between items-center bg-gradient-to-b from-black to-black/0 w-full p-4">
              <AnimatedHeading delay={2}  className="pointer-events-auto" as="h3">Ziya Uddin.</AnimatedHeading>
              <div className="flex gap-4 uppercase absolute left-1/2 -translate-x-1/2 pointer-events-auto">
                <Link href="/"><AnimatedHeading delay={2.2}  className="" as="h5">WORK</AnimatedHeading></Link>
                <Link href="/"><AnimatedHeading delay={2.2}  className="" as="h5">ABOUT</AnimatedHeading></Link>
                <Link href="/"><AnimatedHeading delay={2.2}  className="" as="h5">Awards</AnimatedHeading></Link>
              </div>
              <button><AnimatedHeading delay={2.3}  className="" as="h5">Get in touch</AnimatedHeading></button>
            </nav>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center">
            <svg ref={logoRef} className="opacity-0" width="210" height="210" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M105.346 43.346C95.3456 44.1461 73.3454 13.8462 57.8454 6.84597C43.3456 13.8458 47.8454 9.34617 34.3454 23.3462C23.5454 34.5462 46.8454 59.3462 59.8454 70.3462C77.3454 55.8462 80.8454 51.3462 88.3454 55.3461C94.3454 58.5461 88.1788 67.6795 84.3454 71.8462L149.846 6.846C143.846 6.34595 117.846 42.346 105.346 43.346Z" fill="#D9D9D9" stroke="#D9D9D9"/>
<path d="M106.191 163.988C116.455 163.349 138.493 193.998 154.263 201.246C169.245 194.48 164.556 198.907 178.632 185.125C189.892 174.1 166.428 148.929 153.289 137.722C135.104 151.939 131.44 156.382 123.82 152.263C117.724 148.967 123.346 139.451 127.346 135.346L59.9566 199.77C66.0985 200.366 93.3603 164.788 106.191 163.988Z" fill="#D9D9D9" stroke="#D9D9D9"/>
<circle cx="39.3457" cy="39.3459" r="38" fill="white"/>
<circle cx="171.346" cy="170.346" r="38" fill="white"/>
<rect x="171.698" y="-15.6541" width="75.5849" height="264.957" rx="37.7925" transform="rotate(45 171.698 -15.6541)" fill="white"/>
</svg>
            </div>

            <div className="pb-12 px-4 flex justify-between pointer-events-auto">
              <div>
                <AnimatedHeading
                  as="h5"
                  className="text-7xl  max-w-fit font-[600]"
                  delay={2.3}
                >
                  Creative Dev.
                </AnimatedHeading>
                {/* <AnimatedParagraph
                  className="text-3xl opacity-80"
                  delay={2.3}
                >
                  Building immersive web experiences where design, motion, and
                  technology meet.
                </AnimatedParagraph> */}
              </div>
              {/* <AnimatedParagraph
                  className="text-3xl opacity-80"
                  delay={2.3}
                >
                  Building immersive web experiences where design, motion, and
                  technology meet.
                </AnimatedParagraph> */}
              <AnimatedParagraph
                  className="text-2xl  w-[20%] text-right"
                  delay={2.3}
                >
                  Motion, interaction,
                  and creative technology. 
                </AnimatedParagraph>
              
            </div>
          </div>
        </div>
  )
}

export default HeroSection