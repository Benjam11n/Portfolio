import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type MouseEvent } from "react";

import { CARD_VARIANTS, type CardVariant } from "./constants";

export const useCardTilt = (variant: CardVariant) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const { rotationIntensity, parallaxIntensity, glareIntensity } =
    CARD_VARIANTS[variant];
  const { contextSafe } = useGSAP({ scope: cardRef });

  const animate = (
    x: number,
    y: number,
    width: number,
    height: number,
    active: boolean
  ) => {
    const tween = {
      duration: active ? 0.3 : 0.5,
      ease: "power2.out",
      overwrite: true,
    };
    gsap.to(cardRef.current, {
      ...tween,
      rotateX: -y * rotationIntensity,
      rotateY: x * rotationIntensity,
    });
    if (parallaxIntensity) {
      gsap.to(contentRef.current, {
        ...tween,
        x: x * width * parallaxIntensity,
        y: y * height * parallaxIntensity,
      });
    }
    gsap.to(glareRef.current, {
      ...tween,
      opacity: active ? glareIntensity : 0,
      x: (x * width) / -1.5,
      y: (y * height) / -1.5,
    });
  };

  const handleMouseMove = contextSafe((event: MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    if (!width || !height) return;
    animate(
      (2 * (event.clientX - left)) / width - 1,
      (2 * (event.clientY - top)) / height - 1,
      width,
      height,
      true
    );
  });
  const handleMouseLeave = contextSafe(() => animate(0, 0, 0, 0, false));
  return { cardRef, contentRef, glareRef, handleMouseMove, handleMouseLeave };
};
