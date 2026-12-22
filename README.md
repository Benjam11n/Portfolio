# My Portfolio Website!

This is my little corner of the internet to share my projects, experience, and the kind of stuff I like building.

<p align="center">
  <a href="https://codedbyben.com"><strong>Explore the live site</strong></a>
</p>

## About

I wanted this to feel clean, beautiful, and a bit more alive than a standard portfolio site, so it mixes minimal layouts and smooth motion without getting in the way of the content.

## Tech Stack

<p align="center">
  <img
    src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,vercel,pnpm,vitest,playwright"
    alt="Next.js, React, TypeScript, Tailwind CSS, Vercel, pnpm, Vitest, and Playwright"
  />
</p>

Motion uses GSAP and CSS, and the background is a small native WebGL shader.

## Run Locally

Requires the Node and pnpm versions pinned in [`package.json`](./package.json).

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm dev
```

The app lives in [`apps/web`](./apps/web), with shared infrastructure in [`packages`](./packages).
