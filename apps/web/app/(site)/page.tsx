import { createMetadata } from "@repo/seo";
import { JsonLd } from "@repo/seo/json-ld";

import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { SITE_METADATA } from "@/lib/constants/metadata";

export const metadata = createMetadata({
  canonical: "/",
  description: SITE_METADATA.description,
  title: SITE_METADATA.title,
});

export default function Home() {
  return (
    <main className="mx-auto flex flex-col gap-4 p-2">
      <JsonLd
        code={{
          "@context": "https://schema.org",
          "@type": "Person",
          alternateName: "Benjamin Wang Jiayuan",
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "National University of Singapore",
          },
          jobTitle: "Software Engineer",
          name: "Benjamin Wang Jiayuan (Benjamin Wang)",
          sameAs: [
            "https://github.com/Benjam11n",
            "https://www.linkedin.com/in/benjaminwang-sg/",
            "https://codedbyben.com",
          ],
          url: "https://codedbyben.com",
        }}
      />
      <JsonLd
        code={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          description: SITE_METADATA.description,
          name: "Benjamin Wang Portfolio",
          url: "https://codedbyben.com",
        }}
      />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
