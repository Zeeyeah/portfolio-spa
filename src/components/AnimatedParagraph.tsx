"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText);

type AnimatedParagraphProps = {
  children: string;
  className?: string;
  delay?: number;
  as?: "p" | "span";
};

export function AnimatedParagraph({
  children,
  className,
  delay = 0,
  as: Tag = "p",
}: AnimatedParagraphProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const split = SplitText.create(el, {
        type: "words",
        mask: "words",
      });

      const words = split.words;

      gsap.set(words, { yPercent: 110 });

      gsap.to(words, {
        yPercent: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.06,
        delay,
      });

      return () => {
        split.revert();
      };
    },
    { scope: containerRef, dependencies: [children, delay] },
  );

  return (
    <Tag ref={containerRef as never} className={className}>
      {children}
    </Tag>
  );
}
