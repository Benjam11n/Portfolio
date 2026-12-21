"use client";

import { useGSAP } from "@gsap/react";
import gsapCore from "gsap";
import type { RefObject } from "react";

import {
  ANIMATION_DURATION,
  ANIMATION_EASING,
  ANIMATION_STAGGER,
} from "@/lib/constants/animation";

interface UseHeroAnimationOptions {
  buttonsRef: RefObject<HTMLDivElement | null>;
  containerRef: RefObject<HTMLDivElement | null>;
  imageRef: RefObject<HTMLDivElement | null>;
  skip: boolean;
}

const duration = ANIMATION_DURATION.MEDIUM_FAST / 1000;
const rise = { autoAlpha: 1, stagger: ANIMATION_STAGGER.QUICK, y: 0 };

export const useHeroAnimation = ({
  buttonsRef,
  containerRef,
  imageRef,
  skip,
}: UseHeroAnimationOptions) => {
  useGSAP(
    () => {
      const image = imageRef.current;
      const buttons = buttonsRef.current?.children;
      if (!(image && buttons)) {
        return;
      }
      if (skip) {
        gsapCore.set(image, { autoAlpha: 1, rotate: 0, scale: 1, x: 0 });
        gsapCore.set(".hero-badge", { autoAlpha: 1, scale: 1 });
        gsapCore.set(".char, .hero-text", { autoAlpha: 1, y: 0 });
        gsapCore.set(buttons, { autoAlpha: 1, y: 0 });
        return;
      }

      const media = gsapCore.matchMedia();
      media.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
        },
        ({ conditions }) => {
          gsapCore
            .timeline({
              defaults: { duration, ease: ANIMATION_EASING.DEFAULT },
            })
            .fromTo(
              image,
              {
                autoAlpha: 0,
                rotate: -15,
                scale: 0,
                x: conditions?.desktop ? 0 : -40,
              },
              {
                autoAlpha: 1,
                ease: ANIMATION_EASING.ELASTIC,
                rotate: 0,
                scale: 1,
                x: 0,
              }
            )
            .to(".char", { ...rise }, 0.1)
            .fromTo(
              ".hero-badge",
              { autoAlpha: 0, scale: 0 },
              {
                autoAlpha: 1,
                duration: ANIMATION_DURATION.QUICK / 1000,
                ease: ANIMATION_EASING.BACK_STRONG,
                scale: 1,
              },
              `-=${duration - 0.05}`
            )
            .fromTo(
              ".hero-text",
              { autoAlpha: 0, y: 40 },
              { ...rise },
              `-=${duration}`
            )
            .fromTo(
              buttons,
              { autoAlpha: 0, y: 20 },
              { ...rise, ease: ANIMATION_EASING.POWER3 },
              `-=${duration}`
            );
        }
      );
      return () => media.revert();
    },
    { dependencies: [skip], revertOnUpdate: true, scope: containerRef }
  );
};
