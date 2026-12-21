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
  useHeroAnimation({
    buttonsRef,
    containerRef,
    imageRef,
    skip: shouldReduceMotion || shouldSkipEntranceAnimation,
  });

  return (
    <SectionCard id="hero">
      <div ref={containerRef}>
        <HeroProfile imageRef={imageRef} profileImageSrc={profileImageSrc} />

        <HeroTitle />

        {/* Role */}
        <h2 className="hero-text mb-6 translate-y-10 opacity-0 font-medium text-md text-muted-foreground">
          {HERO_CONTENT.role}
        </h2>

        {/* Description */}
        <div className="hero-text mb-8 max-w-sm translate-y-10 opacity-0">
          <LightweightMarkdown className="font-sans text-foreground text-md leading-relaxed">
            {HERO_CONTENT.description}
          </LightweightMarkdown>
        </div>

        <HeroActions buttonsRef={buttonsRef} />
      </div>
    </SectionCard>
  );
};
