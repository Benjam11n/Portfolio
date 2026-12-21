"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";

const AnimationSkipContext = createContext(false);
export const AnimationSkipProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [skipAnimations, setSkipAnimations] = useState(false);
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.repeat && event.key === "Escape") {
        setSkipAnimations((current) => !current);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  return (
    <AnimationSkipContext value={skipAnimations}>
      {children}
    </AnimationSkipContext>
  );
};

export const useAnimationSkipContext = () => useContext(AnimationSkipContext);
