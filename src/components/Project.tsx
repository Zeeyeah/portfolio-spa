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
};

const Project = ({title, image, desc}: ProjectProps) => {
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

    const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 10%',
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
    <div ref={containerRef} className='flex justify-center items-center h-screen overflow-x-hidden'>
        <div className="w-[clamp(220px,34vw,500px)] aspect-[7/10] relative">
            <Image className='opacity-0 object-cover' ref={projectImg} alt='' src={`/images/projects/${image}`} fill />
        </div>
        
        <div>
        <ScrollAnimatedParagraph top={'65%'} className='max-w-[500px] px-5 text-md font-medium opacity-55 uppercase'>
                Next.js Gsap   
            </ScrollAnimatedParagraph>
            <ScrollAnimatedHeading className='-ml-[5%]'>{`${title}`}</ScrollAnimatedHeading>
            <div className='overflow-hidden'>
            <ScrollAnimatedParagraph className='max-w-[500px] p-5 text-xl'>
            {`${desc}`}
            </ScrollAnimatedParagraph>

            <Link href={''}>
            <ScrollAnimatedHeading hover={true} className='text-2xl p-5 pointer-events-auto cursor-pointer'>
                View Live
                
            </ScrollAnimatedHeading>
            </Link>
            
            
            </div>
        </div>
    </div>
  )
}

export default Project