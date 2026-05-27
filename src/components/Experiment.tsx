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
      className="flex h-screen w-[5s0vw] shrink-0 items-center justify-center"
    >
      <div className="w-[clamp(220px,34vw,500px)] aspect-[7/10] relative">
        <Image
          className="opacity-0 object-cover"
          ref={projectImg}
          alt=""
          src={`/images/projects/${image}`}
          fill
        />
      </div>

      <div>
        <ScrollAnimatedParagraph
          top="65%"
          className="max-w-[500px] px-5 text-md font-medium opacity-55 uppercase"
        >
          Next.js Gsap
        </ScrollAnimatedParagraph>
        <ScrollAnimatedHeading className="-ml-[5%]">{title}</ScrollAnimatedHeading>
        <div className="overflow-hidden">
          <ScrollAnimatedParagraph className="max-w-[500px] p-5 text-xl">
            {desc}
          </ScrollAnimatedParagraph>

          <Link href="">
            <ScrollAnimatedHeading
              hover
              className="text-2xl p-5 pointer-events-auto cursor-pointer"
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
