"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText);

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type AnimatedHeadingProps = {
  children: string;
  className?: string;
  delay?: number;
  as?: HeadingTag;
};

export function AnimatedHeading({
  children,
  className,
  delay = 0,
  as: Tag = "h2",
}: AnimatedHeadingProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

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

      gsap
        .timeline({ delay })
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
        );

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

      el.addEventListener("mouseenter", playHoverAnimation);

      return () => {
        el.removeEventListener("mouseenter", playHoverAnimation);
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
