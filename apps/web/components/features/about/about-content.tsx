import { Mail } from "lucide-react";

import { Magnetic } from "@/components/shared/effects/magnetic";
import { LightweightMarkdown } from "@/components/shared/lightweight-markdown";
import { ShiftButton } from "@/components/shared/shift-button";
import { ABOUT_CONTENT } from "@/lib/constants/about";
import { ROUTES } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";

export const AboutContent = ({ skip }: { skip: boolean }) => (
  <>
    <div
      className={cn(
        "text-foreground text-md leading-relaxed",
        !skip && "motion-safe:animate-rise"
      )}
    >
      <LightweightMarkdown>{ABOUT_CONTENT.description}</LightweightMarkdown>
    </div>

    <div className="about-button opacity-0">
      <Magnetic strength={0.25}>
        <ShiftButton
          href={ROUTES.CONTACT}
          icon={<Mail className="size-4" />}
          variant="primary"
        >
          Get in Touch
        </ShiftButton>
      </Magnetic>
    </div>
  </>
);
