import { createContext } from "react";
import type gsap from "gsap";

export const HorizontalScrollTweenContext =
  createContext<gsap.core.Tween | null>(null);
