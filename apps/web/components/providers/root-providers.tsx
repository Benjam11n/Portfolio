"use client";

import { AnalyticsProvider } from "@repo/analytics";
import type { ReactNode } from "react";

import { ThemeProvider } from "@/components/shared/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimationSkipProvider } from "@/lib/contexts/animation-skip-context";
import { clientEnv } from "@/lib/env/client";

interface RootProvidersProps {
  children: ReactNode;
}

export const RootProviders = ({ children }: RootProvidersProps) => (
  <AnalyticsProvider
    disabled={!clientEnv.NEXT_PUBLIC_POSTHOG_KEY}
    host={clientEnv.NEXT_PUBLIC_POSTHOG_HOST}
    writeKey={clientEnv.NEXT_PUBLIC_POSTHOG_KEY ?? ""}
  >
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
  </AnalyticsProvider>
);
