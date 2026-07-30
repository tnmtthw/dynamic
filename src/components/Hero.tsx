"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useHeroSlides } from "@/lib/hooks";
import { ArrowDownIcon, ArrowUpRightIcon, PlayIcon } from "./icons";

export function Hero() {
  const { data: slides = [] } = useHeroSlides();
  const [active, setActive] = useState(0);

  const count = slides.length;
  const next = useCallback(() => {
    setActive((v) => (count ? (v + 1) % count : 0));
  }, [count]);

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [count, next]);

  if (!count) return null;
  const slide = slides[active];

  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden bg-black">
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={`${s.titleTop} ${s.titleBottom}`}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-medium tracking-wide text-white/80">
            {slide.eyebrow}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            {slide.titleTop}
            <br />
            <span className="font-extrabold">{slide.titleBottom}</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-white/75 sm:text-lg">
            {slide.subtitle}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="/portfolio"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:scale-[1.03] hover:bg-brand-hover"
            >
              View Portfolio
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10"
            >
              Book Now
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Slide index (left) */}
      <div className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex lg:left-10">
        <span className="text-xs font-semibold tracking-widest text-white">
          0{active + 1}
        </span>
        <span className="h-16 w-px bg-white/30" />
        <div className="flex flex-col gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === active ? "bg-brand" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Play showreel (right) */}
      <button
        type="button"
        className="absolute bottom-10 right-6 z-10 hidden items-center gap-3 text-white lg:right-10 lg:flex"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brand text-brand">
          <PlayIcon className="ml-0.5 h-4 w-4" />
        </span>
        <span className="text-xs font-medium tracking-wide">Play Showreel</span>
      </button>

      {/* Scroll indicator (center) */}
      <a
        href="#what-we-do"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/40 text-white"
      >
        <ArrowDownIcon className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
