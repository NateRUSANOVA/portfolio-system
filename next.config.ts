import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // GitHub-режим Keystatic локально працює через 127.0.0.1.
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  // Сторінки читають кейси з файлів: без цього на Vercel їх може не бути поруч із серверним кодом.
  outputFileTracingIncludes: { "/**": ["./src/content/work/**/*"] },
  // Preview чернеток показує картинки прямо з репозиторію, ще до деплою.
  images: {
    remotePatterns: [new URL("https://raw.githubusercontent.com/NateRUSANOVA/portfolio-system/**")],
  },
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
