"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Поточний рік. `new Date()` під час пререндера ламає збірку з `cacheComponents`
 * (документація Next.js 16: blocking-prerender-current-time), тому дату читаємо лише в браузері:
 * на сервері й під час гідратації знімок порожній, потім з’являється рік.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year}</>;
}
