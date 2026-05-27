'use client'
import React, { useContext, useRef } from 'react'
import { ScrollAnimatedHeading } from './ScrollAnimatedHeading'
import { ScrollAnimatedParagraph } from './ScrollAnimatedParagraph'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { HorizontalScrollTweenContext } from './horizontalScrollContext'

gsap.registerPlugin(ScrollTrigger)

type ProjectProps = {
  title: string
  image: string
  desc: string
  useHorizontalScroll?: boolean
}

const Experiment = ({
  title,
  image,
  desc,
  useHorizontalScroll = false,
}: ProjectProps) => {
  const projectImg = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const horizontalTween = useContext(HorizontalScrollTweenContext)

  useGSAP(
    () => {
      if (!projectImg.current || !containerRef.current) return

      if (useHorizontalScroll && horizontalTween) {
        gsap.set(projectImg.current, {
          clipPath: 'inset(100% 0% 0% 0%)',
          opacity: 1,
        })

        gsap.to(projectImg.current, {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            containerAnimation: horizontalTween,
            start: 'left 85%',
            end: 'left 35%',
            scrub: true,
          },
        })

        return
      }

   

      if (useHorizontalScroll) return


      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 10%',
          toggleActions: 'play none restart reverse',
        },
      })

      tl.set(projectImg.current, {
        clipPath: 'inset(100% 0% 0% 0%)',
        opacity: 1,
      })

      tl.to(projectImg.current, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.2,
        ease: 'power3.out',
      })
    },
    {
      scope: containerRef,
      dependencies: [useHorizontalScroll, horizontalTween],
    },
  )

  return (
    <div
      ref={containerRef}
      className={`flex h-screen shrink-0 justify-center px-4 sm:px-6 ${
        useHorizontalScroll
          ? 'w-[85vw] sm:w-[70vw] md:w-[50vw] flex-col gap-4 md:flex-row md:items-center md:gap-0'
          : 'w-full flex-col gap-6 md:flex-row md:items-center md:gap-0'
      }`}
    >
      <div className="w-[min(82vw,340px)] md:w-[clamp(220px,34vw,500px)] aspect-[7/10] relative mx-auto md:mx-0">
        <Image
          className="opacity-0 object-cover"
          ref={projectImg}
          alt=""
          src={`/images/projects/${image}`}
          fill
        />
      </div>

      <div className="w-full md:w-auto">
        <ScrollAnimatedParagraph
          top="65%"
          className="max-w-[500px] px-0 md:px-5 text-xs sm:text-sm md:text-md font-medium opacity-55 uppercase"
        >
          Next.js Gsap
        </ScrollAnimatedParagraph>
        <ScrollAnimatedHeading className="-ml-[1%] md:-ml-[5%] text-3xl sm:text-5xl md:text-inherit leading-[0.95]">
          {title}
        </ScrollAnimatedHeading>
        <div className="overflow-hidden">
          <ScrollAnimatedParagraph className="max-w-[500px] px-0 md:p-5 py-3 text-base sm:text-lg md:text-xl">
            {desc}
          </ScrollAnimatedParagraph>

          <Link href="">
            <ScrollAnimatedHeading
              hover
              className="text-lg sm:text-xl md:text-2xl px-0 md:p-5 pointer-events-auto cursor-pointer"
            >
              View Live
            </ScrollAnimatedHeading>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Experiment
