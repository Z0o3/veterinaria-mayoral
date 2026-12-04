"use client";

import Image from "next/image";
import { useRef } from "react";

export interface CarouselSlide {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  href?: string;
  cta?: string;
  video?: string;
}

interface Props {
  label: string;
  slides: CarouselSlide[];
  variant: "promo" | "photo";
}

export function Carousel({ label, slides, variant }: Props) {
  const listRef = useRef<HTMLUListElement>(null);

  const move = (dir: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={label}>
      <ul
        ref={listRef}
        tabIndex={0}
        aria-label={`${label}: desliza o usa las flechas del teclado`}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
      >
        {slides.map((s, i) => (
          <li key={s.src} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]" aria-label={`${i + 1} de ${slides.length}`}>
            <figure>
              <div className={`overflow-hidden rounded-2xl border border-ink/15 ${variant === "promo" ? "aspect-square bg-white" : "aspect-[4/5] bg-cream"}`}>
                {s.video ? (
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={s.src}
                    aria-label={s.alt}
                    className="h-full w-full bg-black object-contain"
                  >
                    <source src={s.video} type="video/mp4" />
                  </video>
                ) : (
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 82vw"
                  loading="lazy"
                  className={`h-full w-full ${variant === "promo" ? "object-contain" : "object-cover"}`}
                />
                )}
              </div>
              {s.caption && <figcaption className="mt-2 font-semibold">{s.caption}</figcaption>}
            </figure>
            {s.href && s.cta && (
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full">
                {s.cta}
              </a>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-1 flex gap-3">
        <button type="button" onClick={() => move(-1)} className="btn-ghost" aria-label={`${label}: anterior`}>← Anterior</button>
        <button type="button" onClick={() => move(1)} className="btn-ghost" aria-label={`${label}: siguiente`}>Siguiente →</button>
      </div>
    </div>
  );
}
