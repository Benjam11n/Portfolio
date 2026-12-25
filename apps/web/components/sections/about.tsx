"use client";

import { useRef } from "react";

import { AboutContent } from "@/components/features/about/about-content";
import { AboutImages } from "@/components/features/about/about-images";
import { SectionCard } from "@/components/shared/section-card";
import { useAboutAnimation } from "@/lib/hooks/animation/use-about-animation";
import { useShouldSkipEntranceAnimation } from "@/lib/hooks/animation/use-should-skip-entrance-animation";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { useProfileImageSource } from "@/lib/hooks/ui/use-profile-image-source";

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const profileImageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useShouldReduceMotion();
  const shouldSkipEntranceAnimation = useShouldSkipEntranceAnimation();
  const profileImageSrc = useProfileImageSource({
    animationRef: profileImageRef,
    shouldReduceMotion,
  });
  const skip = shouldReduceMotion || shouldSkipEntranceAnimation;
  useAboutAnimation({
    containerRef,
    skip,
  });

  return (
    <SectionCard id="about" title="About Me">
      {/* Content Wrapper */}
      <div className="flex flex-col gap-4" ref={containerRef}>
        <AboutImages
          profileImageRef={profileImageRef}
          profileImageSrc={profileImageSrc}
        />
        <AboutContent skip={skip} />
      </div>
    </SectionCard>
  );
};
