import { makeRouteHandler } from "@keystatic/next/route-handler";

import config from "../../../../../keystatic.config";

/*
 * Без ключів GitHub App обробник Keystatic поза `next dev` кидає помилку ще під час збірки.
 * Тоді його не створюємо: сайт збирається, а запити адмінки отримують 503.
 * У `next dev` ключі не обов’язкові: так працюють локальний режим і екран створення GitHub App.
 */
const isReady =
  process.env.NODE_ENV === "development" ||
  Boolean(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
      process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
      process.env.KEYSTATIC_SECRET,
  );

const handlers = isReady ? makeRouteHandler({ config }) : null;

const notConfigured = () => new Response("Keystatic is not configured", { status: 503 });

export const GET = handlers?.GET ?? notConfigured;
export const POST = handlers?.POST ?? notConfigured;
