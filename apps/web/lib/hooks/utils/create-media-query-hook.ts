"use client";

import { useSyncExternalStore } from "react";

const serverSnapshot = () => false;

export const createMediaQueryHook = (
  query: string,
  device?: {
    getTarget: () => EventTarget | undefined;
    matches: () => boolean;
  }
) => {
  let media: MediaQueryList | undefined;
  const listeners = new Set<() => void>();
  const notify = () => {
    for (const update of listeners) update();
  };
  const getMedia = () => (media ??= window.matchMedia(query));
  const subscribe = (update: () => void) => {
    if (!listeners.size) {
      getMedia().addEventListener("change", notify);
      device?.getTarget()?.addEventListener?.("change", notify);
    }
    listeners.add(update);
    return () => {
      listeners.delete(update);
      if (!listeners.size) {
        media?.removeEventListener("change", notify);
        device?.getTarget()?.removeEventListener?.("change", notify);
        media = undefined;
      }
    };
  };
  const snapshot = () => getMedia().matches || device?.matches() === true;
  return function useMediaQuery() {
    return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  };
};
