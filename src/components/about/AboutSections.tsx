"use client";

import { useAbout } from "@/lib/hooks";
import {
  AboutStatGlyph,
  ArrowUpRightIcon,
  PlayIcon,
} from "../icons";

export function AboutHero() {
  const { data } = useAbout();
  if (!data) return null;
  const { hero } = data;

  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-black pb-16 pt-32 sm:min-h-[80vh] sm:pb-20 lg:items-center lg:pb-0">
      <img
        src={hero.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
              {hero.label}
            </span>
            <span className="h-px w-10 bg-white/40" />
          </div>
          <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            {hero.description}
          </p>
          <a
            href={hero.ctaHref}
            className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-80"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50">
              <PlayIcon className="ml-0.5 h-4 w-4" />
            </span>
            {hero.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

export function AboutStats() {
  const { data } = useAbout();
  if (!data) return null;

  return (
    <section className="border-y border-black/5 bg-[#f3f1ee] py-10 lg:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
        {data.stats.map((stat) => (
          <div key={stat.id} className="flex flex-col items-start gap-3">
            <span className="text-[#1a1a1a]">
              <AboutStatGlyph icon={stat.icon} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-lg font-bold text-[#1a1a1a] sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-black/55">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutJourney() {
  const { data } = useAbout();
  if (!data) return null;
  const { journey } = data;

  return (
    <section id="milestones" className="bg-[#0e0e0e] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
                {journey.label}
              </span>
              <span className="h-px w-10 bg-white/25" />
            </div>
            <h2 className="max-w-sm font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
              {journey.title}
            </h2>
            <p className="mt-4 max-w-sm text-sm text-white/55">
              {journey.description}
            </p>
            <a
              href={journey.ctaHref}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-black"
            >
              {journey.ctaLabel}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-white/20 lg:block" />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {journey.milestones.map((item) => (
                <li key={item.id} className="relative">
                  <span className="relative z-10 mb-4 flex h-6 w-6 items-center justify-center rounded-full border border-white/40 bg-[#0e0e0e]">
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </span>
                  <p className="text-sm font-bold text-white">{item.year}</p>
                  <p className="mt-1 text-xs font-semibold text-white/85">
                    {item.title}
                  </p>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/50">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
