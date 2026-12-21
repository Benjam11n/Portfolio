"use client";

import gsap from "gsap";
import { useTheme } from "next-themes";
import { useEffect, useRef, type RefObject } from "react";

import { useHasHydrated } from "./use-has-hydrated";

interface ProfileOptions {
  animationRef?: RefObject<HTMLElement | null>;
  shouldReduceMotion?: boolean;
}

export const useProfileImageSource = ({
  animationRef,
  shouldReduceMotion,
}: ProfileOptions = {}) => {
  const { resolvedTheme } = useTheme();
  const hydrated = useHasHydrated();
  const light = hydrated && resolvedTheme === "light";
  const previous = useRef<boolean | null>(null);
  useEffect(() => {
    if (!hydrated) return;
    const changed = previous.current !== null && previous.current !== light;
    previous.current = light;
    if (changed && !shouldReduceMotion && animationRef?.current) {
      gsap.fromTo(
        animationRef.current,
        { autoAlpha: 0.8, scale: 0.96, y: 4 },
        {
          autoAlpha: 1,
          duration: 0.28,
          ease: "power2.out",
          overwrite: "auto",
          scale: 1,
          y: 0,
        }
      );
    }
  }, [animationRef, hydrated, light, shouldReduceMotion]);
  return light ? "/benjamin-light.avif" : "/benjamin.avif";
};
