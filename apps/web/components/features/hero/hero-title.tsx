import { BadgeCheck } from "lucide-react";

import { HERO_CONTENT } from "@/lib/constants/hero";
import { cn } from "@/lib/utils";

const characters = Array.from(HERO_CONTENT.name, (char, position) => ({
  char,
  key: position,
}));

export const HeroTitle = ({ skip }: { skip: boolean }) => (
  <div className="mb-2 flex items-center gap-2">
    <h1 className="flex font-bold text-foreground text-xl tracking-tight sm:text-2xl">
      {characters.map(({ char, key }) => (
        <span
          className={cn("inline-block", !skip && "motion-safe:animate-rise")}
          key={key}
          style={{ animationDelay: `${key * 20}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </h1>
    <div className="hero-badge opacity-0">
      <BadgeCheck
        className="size-6"
        strokeWidth={2.5}
        style={{
          color: "white",
          fill: "#1DA1F2",
        }}
      />
    </div>
  </div>
);
