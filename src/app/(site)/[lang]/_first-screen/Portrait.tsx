import Image from "next/image";

import portrait from "@/assets/portrait.jpg";

import { HairStrands } from "./HairStrands";

/** Портрет заповнює блок обрізанням, без розтягування. Декоративний: імʼя є в заголовку поруч. */
export function Portrait() {
  return (
    <div aria-hidden className="portrait-light absolute inset-0">
      <Image
        src={portrait}
        alt=""
        fill
        sizes="(min-width: 48rem) 42vw, 100vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover"
      />
      <HairStrands />
      {/* графітова вуаль: портрет читається як атмосферний силует */}
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-canvas/40 via-transparent to-canvas/60" />
    </div>
  );
}
