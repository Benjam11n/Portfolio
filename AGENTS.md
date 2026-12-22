# AGENTS.md

Personal portfolio. `apps/web` is the product (Next.js App Router);
`packages/*` holds shared infrastructure only. Move code into a package once it
has real, ongoing reuse.

## Communication

- Reply to the user in ultra-terse style (`caveman` skill, intensity `ultra`,
  when installed). Switch to normal prose when they ask for it.
- Write code, commits, PRs, and docs in normal prose.

## Workflow

- Run root `package.json` scripts with `pnpm`; use `pnpm --filter web <script>`
  for app-only work.
- Start a dev server only when asked.
- Before finishing code changes, run `pnpm fix`, `pnpm lint`, and
  `pnpm typecheck`, plus `pnpm test:ci` when behavior changes.
- After removing code or dependencies, run `pnpm knip`.
- When adding or changing motion, read
  [`ANIMATION_GUIDELINES.md`](apps/web/docs/ANIMATION_GUIDELINES.md).
- When touching homepage images or video, read
  [`HOMEPAGE_MEDIA.md`](apps/web/docs/HOMEPAGE_MEDIA.md).

## Code

- Every line should earn its place: delete unused code, and update callers
  directly instead of leaving shims, aliases, or re-exports.
- Keep static content in `apps/web/lib/constants`.
- Declare environment variables in `packages/next-config/keys.ts`, which
  validates them. App code reads `NEXT_PUBLIC_*` values from
  `@/lib/env/client`.
- Keep security, env validation, and analytics intact when simplifying.

## Components

Under `apps/web/components`:

- `sections/`: thin page-section composition.
- `features/`: domain UI, with its constants, hooks, utils, and tests alongside.
- `layout/`: site chrome, including the background dither.
- `shared/`: app components reused across features.
- `ui/`: base primitives.

Import through `@/`, from the concrete file or the folder's own `index.ts`. Move
code to `shared/` when a second feature needs it, rather than importing across
features.

## UI

Preserve the minimal, polished, motion-forward direction. Reuse existing
primitives and theme tokens, and keep layouts responsive and
keyboard-accessible.

## Testing

- Put repeated infrastructure mocks in `apps/web/__mocks__`. External packages
  resolve them through `vi.mock`; alias always-mocked workspace packages in
  `apps/web/vitest.config.ts`.
- Auto-mock internal modules with `vi.mock(import("..."))`, then set behavior in
  `beforeEach`.
- Keep one-off mocks beside their tests.
- Visual changes need refreshed Playwright snapshots for both macOS and Linux.
