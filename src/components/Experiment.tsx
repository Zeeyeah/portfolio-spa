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
import { hasHref } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

type ProjectProps = {
  title: string
  image: string
  desc: string
  useHorizontalScroll?: boolean,
  href: string
}

const Experiment = ({
  title,
  image,
  desc,
  useHorizontalScroll = false,
  href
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
      <div className="w-[min(82vw,240px)] md:w-[clamp(220px,34vw,500px)] aspect-[7/10] relative mx-auto md:mx-0">
        <Image
          className="opacity-0 object-cover"
          ref={projectImg}
          alt={title.replace(/^\d+\s*\/\s*/, '')}
          src={`/images/experiments/${image}`}
          sizes="(max-width: 768px) 82vw, 34vw"
          fill
        />
      </div>

      <div className="w-full md:w-auto">
        {/* <ScrollAnimatedParagraph
          top="75%"
          className="max-w-[500px] px-0 md:px-5 text-xs sm:text-sm md:text-md font-medium opacity-55  uppercase tracking-[0.25em] "
        >
          Next.js Gsap
        </ScrollAnimatedParagraph> */}
        <ScrollAnimatedHeading   top={'75%'} className="-ml-[1%] md:-ml-[5%] text-2xl sm:text-5xl md:text-inherit leading-[0.95]">
          {title}
        </ScrollAnimatedHeading>
        <div className="overflow-hidden">
          <ScrollAnimatedParagraph  top={'75%'} className="max-w-[500px] px-0 md:p-5 py-3 text-base sm:text-lg md:text-xl mb-4 opacity-75">
            {desc}
          </ScrollAnimatedParagraph>

          {hasHref(href) && (
          <Link href={href} target='_blank' rel='noopener noreferrer'>
            <ScrollAnimatedHeading top={'75%'}
              hover
              className="text-lg sm:text-xl md:text-2xl px-0 md:p-5 pointer-events-auto cursor-pointer"
            >
              View Live
            </ScrollAnimatedHeading>
          </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default Experiment
