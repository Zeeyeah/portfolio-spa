'use client'
import React, { useRef } from 'react'
import { ScrollAnimatedHeading } from './ScrollAnimatedHeading'
import {ScrollAnimatedParagraph} from './ScrollAnimatedParagraph'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { AnimatedHeading } from './AnimatedHeading'
import Link from 'next/link'

type ProjectProps = {
    title: String,
    image: String,
    desc: String,
    tech: string,
    href: string
};

const Project = ({title, image, desc, tech, href}: ProjectProps) => {
  const projectImg = useRef<any>(null)
  const containerRef = useRef<any>(null)


  useGSAP(() => {
    if(!projectImg.current || !containerRef.current) return;

    gsap.to(projectImg.current, {
        yPercent: -25,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

    // On phones the image sits at the top of the screen-tall block, so reveal it
    // as soon as it scrolls in rather than when the block reaches the top.
    const isPhone = window.matchMedia('(max-width: 767px)').matches

    const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: isPhone ? 'top 75%' : 'top 10%',
        //   end: '+=20%',
        //   scrub: true,
          toggleActions: 'play none restart reverse',
        },
      })
      tl.set(projectImg.current, {
        clipPath: 'inset(100% 0% 0% 0%)',
        opacity: 1
      })
      
      tl.to(projectImg.current, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.2,
        ease: 'power3.out',
      })
      
  })
  return (
    <div ref={containerRef} className='flex h-screen flex-col justify-center gap-6 overflow-x-hidden px-4 sm:px-6 md:flex-row md:items-center md:gap-0'>
        <div className="w-[min(82vw,240px)] md:w-[clamp(220px,34vw,500px)] aspect-[7/10] relative mx-auto md:mx-0">
            <Image className='opacity-0 object-cover' ref={projectImg} alt={`${title}`.replace(/^\d+\s*\/\s*/, '')} src={`/images/projects/${image}`} sizes='(max-width: 768px) 82vw, 34vw' fill />
        </div>
        
        <div className='w-full md:w-auto'>
        <ScrollAnimatedParagraph top={'75%'} className='max-w-[500px] px-0 md:px-5 text-xs sm:text-sm md:text-md font-medium opacity-55 uppercase tracking-[0.25em]'>
               {tech}
            </ScrollAnimatedParagraph>
            <ScrollAnimatedHeading top={'75%'} className='-ml-[1%] md:-ml-[5%] text-3xl sm:text-5xl md:text-inherit leading-[0.95]'>{`${title}`}</ScrollAnimatedHeading>
            <div className='overflow-hidden'>
            <ScrollAnimatedParagraph top={'75%'} className='max-w-[500px] px-0 md:p-5 py-3 text-base sm:text-lg md:text-xl'>
            {`${desc}`}
            </ScrollAnimatedParagraph>

            <Link href={href} target='_blank' rel='noopener noreferrer'>
            <ScrollAnimatedHeading top={'75%'} hover={true} className='text-lg sm:text-xl md:text-2xl px-0 md:p-5 pointer-events-auto cursor-pointer'>
                View Live
                
            </ScrollAnimatedHeading>
            </Link>
            
            
            </div>
        </div>
    </div>
  )
}

export default Project