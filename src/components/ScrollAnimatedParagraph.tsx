"use client";

import { type RefObject, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

type ScrollAnimatedParagraphProps = {
  children: string;
  className?: string;
  delay?: number;
  as?: "p" | "span";
  parentRef?: RefObject<HTMLElement | null>;
  top?: String 
};

export function ScrollAnimatedParagraph({
  children,
  className,
  delay = 0,
  as: Tag = "p",
  parentRef,
  top= '55%'
}: ScrollAnimatedParagraphProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      const trigger = containerRef.current;
      if (!el || !trigger) return;

      const split = SplitText.create(el, {
        type: "words",
        mask: "words",
      });

      const words = split.words;

      gsap.set(words, { yPercent: 110 });

      const entranceTl = gsap.timeline({ delay, paused: true });

      entranceTl.to(words, {
        yPercent: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.06,
      });

      const st = ScrollTrigger.create({
        trigger,
        start: `top ${top}`,
        onEnter: () => entranceTl.play(),
        onLeaveBack: () => entranceTl.reverse(),
        onEnterBack: () => entranceTl.restart(),
      });

      ScrollTrigger.refresh();
      

      return () => {
        st.kill();
        entranceTl.kill();
        split.revert();
      };
    },
    { scope: containerRef, dependencies: [children, delay, parentRef] },
  );

  return (
    <Tag ref={containerRef as never} className={className}>
      {children}
    </Tag>
  );
}
