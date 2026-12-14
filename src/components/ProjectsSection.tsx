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
        desc: 'A reusable Next.js template crafted for modern real estate brochures with a smooth and immersive browsing experience.',
        tech: 'Next.js GSAP ',
        href: 'https://beyondemotionskit.com/',
        image: 'emotion-kit.png'
    },
    {
        title: '02 / Air Car',
        desc: 'A cinematic 3D product showcase featuring customizable textures, interactive actions, and custom GLSL shader effects.',
        tech: 'Three.js GLSL JavaScript',
        href: 'https://aircar3d.vercel.app/',
        image: 'aircar.png'
    },
    {
        title: '03 / Le chateau',
        desc: 'A refined real estate landing page built with Next.js, featuring elegant layouts and smooth scroll-driven animations.',
        tech: 'Next.js GSAP ',
        href: 'https://evermorebybeyond.com/le-chateau/',
        image: 'le-chateau.webp'
    },
    {
        title: '04 / Daryaft',
        desc: 'An award-winning experience using Google Maps 3D Photorealistic API to create a scenic Mount Fuji hiking guide.',
        tech: 'Google Maps 3D API  Next.js GSAP ',
        href: 'https://google-3d-maps-hackathon.vercel.app/',
        image: 'daryaft.jpeg'
    },
    {
        title: '05 / Hado',
        desc: 'A modern real estate showcase designed with Next.js, enhanced by fluid transitions and immersive scrolling interactions.',
        tech: 'Next.js GSAP ',
        href: 'https://siorabybeyond.com/hado/',
        image: 'hado.png'
    },
    {
        title: '06 / Senk Design',
        desc: 'A fashion-focused 3D website built with SvelteKit and vanilla Three.js, featuring animated dresses and immersive visuals.',
        tech: 'Sveltekit Three.js GSAP ',
        href: 'https://www.senkdesign.com/',
        image: 'senk-design.webp'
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
      id="work"
      className="relative min-h-[200vh] bg-white text-black pointer-events-none"
    >
        <div className='h-screen'></div>
       {projectData.map((project, index) => {
        return <Project key={index} title={project.title} desc={project.desc} image={project.image} href={project.href} tech={project.tech} />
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