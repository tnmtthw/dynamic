"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useStats, useTestimonials } from "@/lib/hooks";
import { ArrowRightIcon } from "./icons";

export function Journey() {
  const { data: stats = [] } = useStats();
  const { data: testimonials = [] } = useTestimonials();
  const [active, setActive] = useState(0);

  const count = testimonials.length;

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => setActive((v) => (v + 1) % count), 5000);
    return () => clearInterval(id);
  }, [count]);

  return (
    <section
      id="testimonials"
      className="bg-[#0e0e0e] py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-10">
        {/* Journey + stats */}
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
            Our Journey
          </p>
          <h2 className="max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">
            Over 10 Years Capturing the Philippines.
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id}>
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wide text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="lg:border-l lg:border-white/10 lg:pl-14">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
            Client Love
          </p>

          <div className="relative min-h-[150px]">
            {testimonials.map((t, i) => (
              <blockquote
                key={t.id}
                className={`transition-opacity duration-500 ${
                  i === active ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0"
                }`}
              >
                <p className="text-base leading-relaxed text-white/85">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-3">
                  <span className="relative h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      src={t.avatar}
                      alt={t.author}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <cite className="not-italic text-sm font-medium text-white">
                    — {t.author}
                  </cite>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    i === active ? "bg-brand" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setActive((v) => (count ? (v + 1) % count : 0))}
              className="ml-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
