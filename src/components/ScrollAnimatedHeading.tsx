"use client";

import { type RefObject, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type ScrollAnimatedHeadingProps = {
  children: string;
  className?: string;
  delay?: number;
  as?: HeadingTag;
  parentRef?: RefObject<HTMLElement | null>;
  hover?: Boolean,
  top?: String
};

export function ScrollAnimatedHeading({
  children,
  className,
  delay = 0,
  as: Tag = "h2",
  parentRef,
  hover = false,
  top = '55%'
}: ScrollAnimatedHeadingProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      const trigger = containerRef.current;
      if (!el || !trigger) return;

      const split = SplitText.create(el, {
        type: "chars",
        mask: "chars",
      });

      const chars = split.chars;

      chars.forEach((char) => {
        char.className = "splitTextChar";
      });

      gsap.set(chars, { yPercent: 110, display: "flex" });
      gsap.set(el, { scale: 3, opacity: 1 });

      const entranceTl = gsap.timeline({ delay, paused: true });

      entranceTl
      .set(el, {pointerEvents: 'none'})
        .to(chars, {
          yPercent: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.03,
        })
        .to(
          el,
          {
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "<",
        )
        .set(el, {pointerEvents: 'auto'});

      const st = ScrollTrigger.create({
        trigger,
        start: `top ${top}`,
        onEnter: () => entranceTl.play(),
        onLeaveBack: () => entranceTl.reverse(),
        // onEnterBack: () => entranceTl.restart(),

      });

      ScrollTrigger.refresh();
      const playHoverAnimation = () => {
        gsap.killTweensOf(chars);

        gsap
          .timeline()
          .to(chars, {
            yPercent: -120,
            rotateX: 90,
            scaleX: 0.6,
            opacity: 0,
            transformOrigin: "center bottom",
          })
          .set(chars, { yPercent: 120, rotateX: -90, scaleX: 0.6, opacity: 0 })
          .to(chars, {
            yPercent: 0,
            rotateX: 0,
            scaleX: 1,
            opacity: 1,
            transformOrigin: "center top",
          });
      };

     if (hover)  el.addEventListener("mouseenter", playHoverAnimation);

      return () => {
        if (hover)  el.removeEventListener("mouseenter", playHoverAnimation);
        split.revert();
        st.kill();
        entranceTl.kill();
        split.revert();
      };
    },
    { scope: containerRef, dependencies: [children, delay, parentRef] },
  );

  return (
    <Tag ref={containerRef as never} className={className + ' overflow-hidden w-fit'}>
      {children}
     
    </Tag>
  );
}
