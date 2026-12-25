"use client";

import { useRef } from "react";

import { HeroActions } from "@/components/features/hero/hero-actions";
import { HeroProfile } from "@/components/features/hero/hero-profile";
import { HeroTitle } from "@/components/features/hero/hero-title";
import { LightweightMarkdown } from "@/components/shared/lightweight-markdown";
import { SectionCard } from "@/components/shared/section-card";
import { HERO_CONTENT } from "@/lib/constants/hero";
import { useHeroAnimation } from "@/lib/hooks/animation/use-hero-animation";
import { useShouldSkipEntranceAnimation } from "@/lib/hooks/animation/use-should-skip-entrance-animation";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { useProfileImageSource } from "@/lib/hooks/ui/use-profile-image-source";
import { cn } from "@/lib/utils";

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useShouldReduceMotion();
  const shouldSkipEntranceAnimation = useShouldSkipEntranceAnimation(900);
  const profileImageSrc = useProfileImageSource({
    animationRef: imageRef,
    shouldReduceMotion,
  });
  const skip = shouldReduceMotion || shouldSkipEntranceAnimation;
  useHeroAnimation({
    buttonsRef,
    containerRef,
    imageRef,
    skip,
  });

  return (
    <SectionCard id="hero">
      <div ref={containerRef}>
        <HeroProfile imageRef={imageRef} profileImageSrc={profileImageSrc} />

        <HeroTitle skip={skip} />

        {/* Role */}
        <h2
          className={cn(
            "mb-6 font-medium text-md text-muted-foreground",
            !skip && "motion-safe:animate-rise"
          )}
        >
          {HERO_CONTENT.role}
        </h2>

        {/* Description */}
        <div
          className={cn("mb-8 max-w-sm", !skip && "motion-safe:animate-rise")}
        >
          <LightweightMarkdown className="font-sans text-foreground text-md leading-relaxed">
            {HERO_CONTENT.description}
          </LightweightMarkdown>
        </div>

        <HeroActions buttonsRef={buttonsRef} />
      </div>
    </SectionCard>
  );
};
