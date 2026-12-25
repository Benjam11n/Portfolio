"use client";

import { Analytics } from "@vercel/analytics/react";
import type { ReactNode } from "react";

import { ThemeProvider } from "@/components/shared/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimationSkipProvider } from "@/lib/contexts/animation-skip-context";

interface RootProvidersProps {
  children: ReactNode;
}

export const RootProviders = ({ children }: RootProvidersProps) => (
  <>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
    >
      <AnimationSkipProvider>
        <TooltipProvider delayDuration={60} skipDelayDuration={0}>
          {children}
        </TooltipProvider>
      </AnimationSkipProvider>
    </ThemeProvider>
    <Analytics />
  </>
);
