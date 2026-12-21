"use client";

import type Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { ScrollLink } from "@/components/shared/scroll-link";
import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { cn } from "@/lib/utils";

type ShiftButtonProps = ComponentProps<typeof Link> & {
  children: string;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export const ShiftButton = ({
  children,
  className,
  icon,
  variant = "primary",
  ...props
}: ShiftButtonProps) => {
  const reduceMotion = useShouldReduceMotion();
  const baseStyles =
    "shift-button relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-4 py-2 font-bold text-sm";
  const variants: Record<NonNullable<ShiftButtonProps["variant"]>, string> = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary:
      "bg-secondary text-secondary-foreground shadow-sm hover:bg-accent hover:text-accent-foreground",
  };

  return (
    <ScrollLink
      className={cn(
        baseStyles,
        !reduceMotion && "transition-transform hover:scale-105",
        variants[variant],
        className
      )}
      {...props}
    >
      {icon}
      {reduceMotion ? (
        children
      ) : (
        <span className="relative inline-block overflow-hidden align-top">
          <span aria-hidden="true">
            {[...children].map((char, index) => (
              <span
                key={index}
                data-char={char}
                style={{ transitionDelay: `${index * 10}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
          <span className="sr-only">{children}</span>
        </span>
      )}
    </ScrollLink>
  );
};
