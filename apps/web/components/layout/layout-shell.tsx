"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import type { ReactNode } from "react";

import { Dither } from "@/components/layout/dither/dither";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";

const DynamicNavbar = dynamic(
  async () => {
    const { Navbar } = await import("@/components/layout/navbar");
    return Navbar;
  },
  { ssr: false }
);
const DynamicFooter = dynamic(
  async () => {
    const { Footer } = await import("@/components/layout/footer");
    return Footer;
  },
  { ssr: false }
);

interface LayoutShellProps {
  children: ReactNode;
  projectPage?: boolean;
}

export const LayoutShell = ({
  children,
  projectPage = false,
}: LayoutShellProps) => {
  const reduceMotion = useShouldReduceMotion();
  useEffect(() => {
    document.documentElement.dataset.scrollBehavior = reduceMotion
      ? "auto"
      : "smooth";
    return () => {
      delete document.documentElement.dataset.scrollBehavior;
    };
  }, [reduceMotion]);
  return (
    <>
      <Dither lowPower={reduceMotion} />
      <div className="relative z-50 mx-4 w-full max-w-2xl overflow-hidden rounded-xl border border-border/40 bg-card shadow-xl sm:mx-8">
        <main className="w-full" id="main-content">
          {children}
        </main>
        {!projectPage && <DynamicNavbar />}
      </div>
      <div className="relative z-10 mx-4 w-full max-w-2xl sm:mx-8">
        <DynamicFooter />
      </div>
    </>
  );
};
