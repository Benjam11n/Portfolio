"use client";

import { useEffect, useRef, useState } from "react";

import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { createMediaQueryHook } from "@/lib/hooks/utils/create-media-query-hook";

import { PROJECT_PREVIEW_DELAY_MS } from "./constants";

const useDesktopHover = createMediaQueryHook(
  "(min-width: 768px) and (hover: hover) and (pointer: fine)"
);

export const useProjectCardPreview = (hasPreviewVideo: boolean) => {
  const desktopHover = useDesktopHover();
  const reduceMotion = useShouldReduceMotion();
  const enabled = hasPreviewVideo && desktopHover && !reduceMotion;
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  if (!enabled && state !== "idle") setState("idle");

  const isPreviewVisible = enabled && state === "playing";
  const cancelTimer = () => window.clearTimeout(timer.current);
  useEffect(() => cancelTimer, [enabled]);

  const handleStartPreview = () => {
    if (!enabled) return;
    cancelTimer();
    timer.current = window.setTimeout(
      () => setState("playing"),
      PROJECT_PREVIEW_DELAY_MS
    );
  };
  const handleStopPreview = () => {
    cancelTimer();
    setState((current) => (current === "idle" ? "idle" : "paused"));
  };

  useEffect(() => {
    const video = previewVideoRef.current;
    if (!video || !isPreviewVisible) return;
    video.play().catch(() => {
      /* Keep the poster when autoplay is blocked. */
    });
    return () => {
      video.pause();
      video.currentTime = 0;
    };
  }, [isPreviewVisible]);

  return {
    handleStartPreview,
    handleStopPreview,
    isPreviewVisible,
    previewVideoRef,
    shouldLoadPreview: enabled && state !== "idle",
  };
};
