import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Дані форми не пишуться в журнал (docs/homepage.md, розділ 9): `next dev` інакше друкує аргументи дій.
  logging: { serverFunctions: false },
  // Storybook лежить статичними файлами в public/storybook, а Next.js не відкриває index.html сам.
  // `/storybook/` → `/storybook` → `/storybook/index.html`; повний шлях потрібен відносним файлам.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
