# Homepage Media

The homepage loads posters first and fetches preview videos only on interaction.
Full demos (`video.mp4`) belong on project detail pages.

## Assets

Project previews live in `apps/web/public/projects/<id>/`:

- `video.mp4`: full demo and source for the generated files.
- `preview.mp4`: short, silent homepage preview.
- `preview-poster.jpg`: still shown before the preview plays.

`public/experiences/govtech-preview.mp4` is maintained by hand.

## Regenerating previews

Requires `ffmpeg`. This overwrites the preview and poster of every project that
has a `video.mp4`:

```bash
bash apps/web/scripts/generate-homepage-previews.sh
```

## Checks

Budgets live in `apps/web/lib/constants/homepage-media-budgets.ts`. If an asset
exceeds its budget, compress the asset rather than raising the limit.

```bash
# File references and sizes
pnpm homepage:media-check

# Requests made on initial page load
pnpm --filter web test:e2e --project=chromium homepage-performance.test.ts
```
