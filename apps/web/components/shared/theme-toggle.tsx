"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";

export const ThemeToggle = () => {
  const { setTheme, resolvedTheme } = useTheme();
  const reduceMotion = useShouldReduceMotion();
  const transition = reduceMotion ? "" : "transition-transform duration-300";
  return (
    <Button
      className="relative size-11 hover:bg-transparent"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      size="icon"
      variant="ghost"
    >
      <Sun
        className={`absolute size-4 text-yellow-500 dark:scale-0 dark:rotate-180 ${transition}`}
      />
      <Moon
        className={`absolute size-4 scale-0 -rotate-180 text-primary dark:scale-100 dark:rotate-0 ${transition}`}
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};
