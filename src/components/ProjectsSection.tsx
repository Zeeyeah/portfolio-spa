'use client'

import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import { ScrollAnimatedHeading } from './ScrollAnimatedHeading'
import Project from './Project'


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

const ProjectsSection = () => {
  const projectsRef = useRef<HTMLDivElement>(null)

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

  return (
    <section
      ref={projectsRef}
      className="relative min-h-[200vh] bg-white text-black pointer-events-none"
    >
        <div className='h-screen'></div>
       {projectData.map((project, index) => {
        return <Project key={index} title={project.title} desc={project.desc} image={project.image} />
       })}
      <div
        ref={splitContainer}
        className="absolute left-0 top-0 grid h-screen w-full grid-rows-2 overflow-hidden pointer-events-none"
      >
        <div
          ref={splitTop}
          className="flex items-end justify-center overflow-hidden bg-black pointer-events-none"
        >
          <ScrollAnimatedHeading
            parentRef={projectsRef}
            className="translate-y-1/2 font-[600]  text-white"
          >
            Selected Work.
          </ScrollAnimatedHeading>
          {/* <div className='bg-red-500 h-[100px] w-full absolute blur-2xl translate-y-full'></div> */}
        </div>

        <div
          ref={splitBottom}
          className="flex items-start justify-center overflow-hidden bg-black pointer-events-none"
        >
           
          <ScrollAnimatedHeading
            parentRef={projectsRef}
            className="-translate-y-1/2 font-[600]  text-white "
          >
            Selected Work.
          </ScrollAnimatedHeading>
          {/* <div className='bg-red-500 h-[100px] w-full absolute blur-2xl -translate-y-full'></div> */}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection