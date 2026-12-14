'use client'

import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { ScrollAnimatedHeading } from './ScrollAnimatedHeading'
import Experiment from './Experiment'
import { HorizontalScrollTweenContext } from './horizontalScrollContext'

gsap.registerPlugin(ScrollTrigger)
const projectData = [
    {
        title: '01 / Cloth Sim',
        desc: 'A baked cloth simulation imported into Three.js, designed to animate smoothly as users scroll through the experience.',
        image: 'cloth-sim.png',
        href: 'https://cloth-animation-test.vercel.app/'
    },
    {
        title: '02 / ASCII',
        desc: 'A custom post-processing effect that transforms 3D models into ASCII art with fully customizable visual controls.',
        image: 'ascii.jpeg',
        href: '#'
    },
    {
        title: '03 / OpenStreetMap Data',
        desc: 'A Three.js experiment that converts OpenStreetMap data directly into detailed and interactive 3D mesh environments.',
        image: 'map-data.png',
        href: 'https://device-orientation-demo-beta.vercel.app/'
    },
    {
        title: '04 / SVG Animations',
        desc: 'A complex collection of pure CSS SVG animations, with layered artwork fully illustrated and animated from scratch.',
        image: 'svg-animations-css.png',
        href: 'https://zeeyeah.github.io/SVGAnimations/'
    },
]

const LabSection = () => {
  const projectsRef = useRef<HTMLDivElement>(null)
  const horizontalSectionRef = useRef<HTMLDivElement>(null)
  const horizontalTrackRef = useRef<HTMLDivElement>(null)
  const [horizontalTween, setHorizontalTween] = useState<gsap.core.Tween | null>(
    null,
  )

  const splitContainer = useRef<HTMLDivElement>(null)
  const splitTop = useRef<HTMLDivElement>(null)
  const splitBottom = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (
      !splitContainer.current ||
      !splitTop.current ||
      !splitBottom.current
    )
      return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: splitContainer.current,
        start: 'top top',
        end: '+=100%',
        scrub: true,
        pin: true,
      },
    })

    tl.to(
      splitTop.current,
      {
        yPercent: -100,
        ease: 'power4.in',
        delay: 0.2
      },
      0
    )

    tl.to(
      splitBottom.current,
      {
        yPercent: 100,
        ease: 'power4.in',
        delay: 0.2
      },
      0
    )
    tl.set(splitBottom.current, {display: 'none'})
    tl.set(splitTop.current, {display: 'none'})
  }, [])

  useGSAP(
    () => {
      const section = horizontalSectionRef.current
      const track = horizontalTrackRef.current
      if (!section || !track) return

      const getScrollDistance = () =>
        Math.max(track.scrollWidth - window.innerWidth, 0)

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      setHorizontalTween(tween)
      ScrollTrigger.refresh()

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        setHorizontalTween(null)
      }
    },
    { scope: projectsRef, dependencies: [projectData.length] },
  )

  return (
    <section
      ref={projectsRef}
      id="lab"
      className="relative min-h-[200vh] bg-black text-white pointer-events-none overflow-hidden w-full"
    >
        <div className="h-screen" />
        <HorizontalScrollTweenContext.Provider value={horizontalTween}>
          <div
            ref={horizontalSectionRef}
            className="relative z-8 h-screen w-full overflow-hidden pointer-events-auto"
          >
            <div ref={horizontalTrackRef} className="flex h-full w-screen">
              {projectData.map((project, index) => (
                <Experiment
                  key={index}
                  title={project.title}
                  desc={project.desc}
                  image={project.image}
                  href={project.href}
                  useHorizontalScroll
                />
              ))}
            </div>
          </div>
        </HorizontalScrollTweenContext.Provider>
      <div
        ref={splitContainer}
        className="absolute left-0 top-0 grid h-screen w-full grid-rows-2 overflow-hidden pointer-events-none"
      >
        <div
          ref={splitTop}
          className="flex items-end justify-center overflow-hidden bg-white pointer-events-none relative z-10"
        >
          <ScrollAnimatedHeading
            parentRef={projectsRef}
            className="translate-y-1/2  text-black"
          >
            Lab / Experiments.
          </ScrollAnimatedHeading>
          {/* <div className='bg-red-500 h-[100px] w-full absolute blur-2xl translate-y-full'></div> */}
        </div>

        <div
          ref={splitBottom}
          className="flex items-start justify-center overflow-hidden bg-white pointer-events-none relative z-10"
        >
           
          <ScrollAnimatedHeading
            parentRef={projectsRef}
            className="-translate-y-1/2  text-black "
          >
            Lab / Experiments.
          </ScrollAnimatedHeading>
          {/* <div className='bg-red-500 h-[100px] w-full absolute blur-2xl -translate-y-full'></div> */}
        </div>
      </div>
    </section>
  )
}

export default LabSection