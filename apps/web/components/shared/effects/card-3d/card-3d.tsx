"use client";

import type { ReactNode } from "react";

import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { useIsSafari } from "@/lib/hooks/utils/use-is-safari";
import { useMobileDetection } from "@/lib/hooks/utils/use-mobile-detection";
import { cn } from "@/lib/utils";

import { CardDepth } from "./card-depth";
import type { CardVariant } from "./constants";
import { CARD_VARIANTS } from "./constants";
import { useCardTilt } from "./hooks";

interface Card3DProps {
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
  containerClassName?: string;
}

export const Card3D = (props: Card3DProps) => {
  const reduceMotion = useShouldReduceMotion();
  const isSafari = useIsSafari();
  const isMobile = useMobileDetection();
  if (reduceMotion || isMobile || isSafari) {
    return (
      <div className={cn("relative h-full w-full", props.containerClassName)}>
        <div
          className={cn(
            "relative h-full w-full overflow-hidden rounded-xl bg-card shadow-xl",
            props.className
          )}
        >
          {props.children}
        </div>
      </div>
    );
  }
  return <AnimatedCard {...props} />;
};

const AnimatedCard = ({
  children,
  className,
  containerClassName,
  variant = "standard",
}: Card3DProps) => {
  const { cardRef, contentRef, glareRef, handleMouseMove, handleMouseLeave } =
    useCardTilt(variant);
  return (
    <div
      className={cn("relative h-full w-full", containerClassName)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      role="presentation"
      style={{ perspective: 1000 }}
    >
      <div
        className="relative h-full w-full rounded-xl transition-shadow hover:shadow-2xl"
        ref={cardRef}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className={cn(
            "relative h-full w-full overflow-hidden rounded-xl bg-card",
            className
          )}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative z-10 h-full w-full" ref={contentRef}>
            {children}
          </div>
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 size-[250%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_50%)] opacity-0 mix-blend-plus-lighter"
            ref={glareRef}
            style={{ transform: "translateZ(1px)" }}
          />
        </div>
        <CardDepth thickness={CARD_VARIANTS[variant].thickness} />
      </div>
    </div>
  );
};
