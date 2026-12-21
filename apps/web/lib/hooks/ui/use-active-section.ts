"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const useActiveSection = (sectionIds: string[]): string | null => {
  const pathname = usePathname();
  const [active, setActive] = useState<{ pathname: string; id: string } | null>(
    null
  );

  useEffect(() => {
    if (!sectionIds.length) return;

    const ratios = new Map(sectionIds.map((id) => [id, 0]));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        // Keep the last active section while scrolling through a gap.
        let bestRatio = 0;
        let bestId = "";
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestId = id;
            bestRatio = ratio;
          }
        }
        if (bestId) {
          setActive((previous) =>
            previous?.pathname === pathname && previous.id === bestId
              ? previous
              : { pathname, id: bestId }
          );
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname, sectionIds]);

  return active?.pathname === pathname && sectionIds.includes(active.id)
    ? active.id
    : (sectionIds[0] ?? null);
};
