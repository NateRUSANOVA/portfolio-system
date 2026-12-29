import { makeRouteHandler } from "@keystatic/next/route-handler";

import config from "../../../../../keystatic.config";

const handlers = makeRouteHandler({ config });

// Локальний режим читає й пише файли проєкту: поза `next dev` цих адрес немає.
const guard = (handler: (request: Request) => Promise<Response>) => (request: Request) =>
  process.env.NODE_ENV === "development"
    ? handler(request)
    : new Response("Not found", { status: 404 });

export const GET = guard(handlers.GET);
export const POST = guard(handlers.POST);
