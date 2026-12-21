"use client";

import Link from "next/link";

import { FOOTER_LINK_CLASS } from "@/components/layout/footer/constants";
import { FooterColumn } from "@/components/layout/footer/footer-column";
import { useFooterTime } from "@/components/layout/footer/hooks";
import { ScrollLink } from "@/components/shared/scroll-link";
import { NAVITEMS, ROUTES } from "@/lib/constants/navigation";
import { EMAIL, SOCIAL_LINKS } from "@/lib/constants/socials";

export const Footer = () => {
  const clock = useFooterTime();

  return (
    <footer className="mt-4 grid grid-cols-2 gap-8 rounded-xl border border-border/40 bg-card px-6 pt-8 pb-24 text-sm shadow-xl sm:grid-cols-3 sm:p-8">
      <FooterColumn title="Navigation">
        {NAVITEMS.filter((item) => item.href !== ROUTES.CONTACT).map((item) => (
          <ScrollLink
            className={FOOTER_LINK_CLASS}
            href={item.href}
            key={item.href}
          >
            {item.name}
          </ScrollLink>
        ))}
      </FooterColumn>

      <FooterColumn title="Socials">
        <a className={FOOTER_LINK_CLASS} href={`mailto:${EMAIL}`}>
          Email
        </a>
        {SOCIAL_LINKS.map((item) => (
          <a
            className={FOOTER_LINK_CLASS}
            href={item.link}
            key={item.title}
            rel="noopener noreferrer"
            target="_blank"
          >
            {item.title}
          </a>
        ))}
      </FooterColumn>

      <FooterColumn title="Details">
        <p>{clock?.time || "Loading..."}</p>
        <p>{clock?.year ? `© ${clock.year} Benjamin Wang` : "Benjamin Wang"}</p>
        <Link className={`${FOOTER_LINK_CLASS} mt-4`} href={ROUTES.PRIVACY}>
          Privacy Policy
        </Link>
      </FooterColumn>
    </footer>
  );
};
