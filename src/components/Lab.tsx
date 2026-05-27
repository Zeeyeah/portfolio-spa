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
        title: '01 / Emotion Kit',
        desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloremque a aspernatur voluptates.',
        image: 'emotion-kit.png'
    },
    {
        title: '02 / Air Car',
        desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloremque a aspernatur voluptates.',
        image: 'aircar.jpg'
    },
    {
        title: '03 / Le chateau',
        desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloremque a aspernatur voluptates.',
        image: 'le-chateau.webp'
    },
    {
        title: '04 / Daryaft',
        desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloremque a aspernatur voluptates.',
        image: 'daryaft.jpeg'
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