"use client";

import { trackEvent } from "@repo/analytics";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { SectionCard } from "@/components/shared/section-card";
import { ShiftButton } from "@/components/shared/shift-button";
import { Button } from "@/components/ui/button";
import { EMAIL, SOCIAL_LINKS } from "@/lib/constants/socials";

const trackEmailClick = () => trackEvent("email_click");

export const Contact = () => {
  const [status, setStatus] = useState("");

  const copied = status === "Email copied";
  useEffect(() => {
    if (!copied) {
      return;
    }
    const timeout = window.setTimeout(() => setStatus(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      setStatus("Select the address to copy it manually.");
      return;
    }
    setStatus("Email copied");
    trackEvent("email_copy");
  }, []);

  return (
    <SectionCard id="contact" title="Contact">
      <div className="flex items-center gap-2 rounded-xl border border-border/50 bg-card p-2 pl-3 shadow-sm sm:pl-4">
        <a
          className="flex min-w-0 flex-1 items-center gap-3 font-semibold text-[13px] min-[360px]:text-sm underline-offset-4 hover:underline sm:text-base"
          href={`mailto:${EMAIL}`}
          onClick={trackEmailClick}
        >
          <Mail
            aria-hidden="true"
            className="hidden size-5 shrink-0 text-muted-foreground sm:block"
          />
          <span className="select-all wrap-anywhere">{EMAIL}</span>
        </a>
        <Button
          aria-label="Copy email address"
          className="shrink-0 rounded-full text-muted-foreground"
          onClick={copyEmail}
          size="icon"
          type="button"
          variant="ghost"
        >
          {copied ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
        </Button>
      </div>
      <output
        className={
          copied
            ? "sr-only"
            : "block text-sm text-muted-foreground not-empty:mt-2"
        }
      >
        {status}
      </output>
      <div className="mt-4 flex flex-wrap gap-2">
        {SOCIAL_LINKS.map(({ link, title }) => (
          <ShiftButton
            className="px-3 text-xs sm:px-4 sm:text-sm"
            href={link}
            icon={
              <ArrowUpRight
                aria-hidden="true"
                className="hidden size-3.5 min-[360px]:block"
              />
            }
            key={title}
            rel="noopener noreferrer"
            target="_blank"
            variant="secondary"
          >
            {title}
          </ShiftButton>
        ))}
      </div>
    </SectionCard>
  );
};
