const icon = (file: string, colorLight: string, colorDark: string) => ({
  src: `/tech-stack/${file}`,
  colorLight,
  colorDark,
});

export const PROJECT_ICONS = {
  "Base UI": icon("base-ui.svg", "#18181B", "#18181B"),
  "Cloudflare Workers": icon("cloudflare-workers.svg", "#FFF3E0", "#3B2005"),
  Docker: icon("docker.svg", "#E1F5FE", "#0D2C4A"),
  "Drizzle ORM": icon("drizzle.svg", "#E3F2FD", "#E3F2FD"),
  Electron: icon("electron.svg", "#f0f0f0", "#f0f0f0"),
  FastAPI: icon("fastapi.svg", "#E6F8F4", "#E6F8F4"),
  "Framer Motion": icon("framer.png", "#F3E5F5", "#180036"),
  MongoDB: icon("mongodb.svg", "#E8F5E9", "#001E0E"),
  "Next.js": icon("nextjs.svg", "#F3F4F6", "#F3F4F6"),
  Postgres: icon("pgsql.svg", "#E3F2FD", "#0E1A2B"),
  PyTorch: icon("pytorch.svg", "#FFF3E0", "#64271bff"),
  Python: icon("python.svg", "#E3F2FD", "#1E2D3B"),
  React: icon("react.svg", "#E0F7FA", "#001b59"),
  Supabase: icon("supabase.svg", "#E8F5E9", "#146541ff"),
  "Tailwind CSS": icon("tailwindcss.png", "#E0F2F1", "#0B2830"),
  "TanStack Start": icon("tanstack.svg", "#27272A", "#27272A"),
  TypeScript: icon("typescript.svg", "#E3F2FD", "#00273F"),
  Vite: icon("vite.svg", "#EEF2FF", "#231A45"),
  Zustand: icon("zustand.png", "#FFFDE7", "#6f675fff"),
  "shadcn/ui": icon("shadcn-ui.svg", "#F8FAFC", "#E2E8F0"),
};
