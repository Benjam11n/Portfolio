"use client";

import { useState } from "react";

import { useAnimationSkipContext } from "@/lib/contexts/animation-skip-context";

export const useShouldSkipEntranceAnimation = (thresholdMs = 1200) => {
  const skip = useAnimationSkipContext();
  const [mountedLate] = useState(
    () => typeof window !== "undefined" && performance.now() > thresholdMs
  );
  return skip || mountedLate;
};
