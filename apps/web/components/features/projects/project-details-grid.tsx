"use client";

import { Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { FullscreenVideo } from "@/components/features/projects/fullscreen-video";
import { Card3D } from "@/components/shared/effects/card-3d";
import { MediaPreviewOverlay } from "@/components/ui/media-preview-overlay";
import { useScrollReveal } from "@/lib/hooks/animation/use-scroll-reveal";
import type { RevealStep } from "@/lib/hooks/animation/use-scroll-reveal";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import type { Project } from "@/lib/types/index.ts";

interface ProjectDetailsGridProps {
  project: Project;
}

const REVEAL_STEPS: RevealStep[] = [
  {
    from: { autoAlpha: 0, scale: 0.98, y: 16 },
    target: ".details-card",
    to: {
      autoAlpha: 1,
      duration: 0.6,
      scale: 1,
      stagger: 0.1,
      y: 0,
    },
  },
  {
    from: { autoAlpha: 0, scale: 1.02 },
    position: "-=0.4",
    target: ".details-video",
    to: { autoAlpha: 1, duration: 1, ease: "back.out(1.5)", scale: 1 },
  },
];

export const ProjectDetailsGrid = ({ project }: ProjectDetailsGridProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useShouldReduceMotion();
  useEffect(() => {
    const video = videoRef.current;
    const src = project.video_overview;
    if (!video || !src || reduceMotion || isFullscreen) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        if (!video.hasAttribute("src")) video.src = src;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [project.video_overview, reduceMotion, isFullscreen]);

  const details = [
    { label: "Year", value: project.year },
    { label: "Location", value: project.location },
  ];

  useScrollReveal(containerRef, REVEAL_STEPS);

  return (
    <div className="space-y-4" ref={containerRef}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {details.map((detail) => (
          <Card3D
            className="h-full border border-border/50 bg-card p-4 shadow-sm transition-colors"
            containerClassName="details-card"
            key={detail.label}
            variant="compact"
          >
            <span className="mb-2 block font-bold font-mono text-muted-foreground text-xs uppercase tracking-[0.2em]">
              {detail.label}
            </span>
            <span className="block font-semibold text-foreground text-md">
              {detail.value}
            </span>
          </Card3D>
        ))}
      </div>

      {/* Project Visual Below Grid */}
      {project.video_overview && (
        <>
          <button
            aria-label={`Open ${project.title} video preview fullscreen`}
            className="details-video group relative mt-8 w-full cursor-zoom-in overflow-hidden rounded-xl bg-card p-3 shadow-sm"
            onClick={() => setIsFullscreen(true)}
            type="button"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <video
                aria-label={`${project.title} video preview`}
                ref={videoRef}
                key={project.video_overview}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                loop
                muted
                playsInline
                poster={project.preview_poster ?? project.hero_image}
              />

              <MediaPreviewOverlay icon={<Maximize2 className="size-4" />} />
            </div>
          </button>
          <FullscreenVideo
            open={isFullscreen}
            onOpenChange={setIsFullscreen}
            src={project.video_overview}
          />
        </>
      )}
    </div>
  );
};
