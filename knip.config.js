/** @type {import('knip').KnipConfig} */
export default {
  workspaces: {
    "apps/web": {
      entry: ["app/**/*.{ts,tsx}!", "scripts/check-homepage-media.ts!"],
      project: [
        "**/*.{ts,tsx,css}!",
        "!**/*.test.{ts,tsx}!",
        "!e2e/**!",
        "!__mocks__/**!",
      ],
    },
    "packages/*": {
      project: ["**/*.{ts,tsx}"],
    },
    "packages/typescript-config": {
      entry: [],
      ignoreDependencies: ["next"],
      project: [],
    },
  },
};
