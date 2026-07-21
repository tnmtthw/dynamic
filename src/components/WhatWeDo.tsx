"use client";

import { useFeatures } from "@/lib/hooks";
import { FeatureGlyph } from "./icons";

export function WhatWeDo() {
  const { data: features = [] } = useFeatures();

  return (
    <section id="what-we-do" className="bg-[#f6f4f1] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-black/50">
              What We Do
            </p>
            <h2 className="max-w-md text-3xl font-bold leading-tight text-[#1a1a1a] sm:text-4xl">
              More than Photography. We create timeless stories through photos,
              films, and unforgettable experiences.
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.id} className="flex flex-col">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-black/15 text-[#1a1a1a]">
                  <FeatureGlyph icon={feature.icon} className="h-6 w-6" />
                </span>
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#1a1a1a]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-black/55">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
