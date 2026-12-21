"use client";

import { createMediaQueryHook } from "@/lib/hooks/utils/create-media-query-hook";

interface DeviceNavigator extends Navigator {
  connection?: EventTarget & { saveData?: boolean };
  deviceMemory?: number;
}

export const useShouldReduceMotion = createMediaQueryHook(
  "(prefers-reduced-motion: reduce)",
  {
    getTarget: () => (navigator as DeviceNavigator).connection,
    matches: () => {
      const { connection, deviceMemory, hardwareConcurrency } =
        navigator as DeviceNavigator;
      return (
        connection?.saveData === true ||
        hardwareConcurrency <= 4 ||
        (deviceMemory !== undefined && deviceMemory <= 4)
      );
    },
  }
);
