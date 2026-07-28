"use client";

import { useEffect, useState } from "react";
import { useServicesPage } from "@/lib/hooks";
import type { ServiceOffering } from "@/types";
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  PlayIcon,
  ServiceDetailHighlightGlyph,
  ServicesHighlightGlyph,
  ServicesPageGlyph,
} from "../icons";

const ACCENT = "#c4a484";

export function ServicesHero() {
  const { data } = useServicesPage();
  if (!data) return null;
  const { hero } = data;

  return (
    <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-black pb-16 pt-32 sm:min-h-[65vh] sm:pb-20 lg:items-center lg:pb-0">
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
            <span className="h-px w-8 bg-white/40" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
              {hero.label}
            </span>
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

export function ServicesHighlights() {
  const { data } = useServicesPage();
  if (!data) return null;

  return (
    <section className="border-y border-black/5 bg-[#f3f1ee] py-10 lg:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
        {data.highlights.map((item) => (
          <div key={item.id} className="flex flex-col items-start gap-3">
            <span className="text-[#1a1a1a]">
              <ServicesHighlightGlyph icon={item.icon} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#1a1a1a]">
                {item.title}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-black/50">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServiceModal({
  service,
  onClose,
}: {
  service: ServiceOffering;
  onClose: () => void;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const gallery = service.detail.gallery;
  const current = gallery[activeImage];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setActiveImage((v) => (v + 1) % gallery.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveImage((v) => (v - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [gallery.length, onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        aria-label="Close modal backdrop"
        className="absolute inset-0 bg-black/75"
        onClick={onClose}
      />

      <div className="relative z-10 grid max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-[#141414] shadow-2xl lg:grid-cols-[1.05fr_1.15fr]">
        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="mb-5 flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
              <ServicesPageGlyph icon={service.icon} className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-serif text-3xl font-medium text-white">
                {service.title}
              </h2>
              <p
                className="mt-1 text-sm font-medium"
                style={{ color: ACCENT }}
              >
                {service.detail.tagline}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-white/65">
            {service.detail.description}
          </p>

          <div className="mt-7">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              What&apos;s Included
            </p>
            <ul className="space-y-2.5">
              {service.detail.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-white/80"
                >
                  <CheckIcon
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: ACCENT }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {service.detail.highlights.map((item) => (
              <div key={item.id}>
                <span style={{ color: ACCENT }}>
                  <ServiceDetailHighlightGlyph
                    icon={item.icon}
                    className="h-5 w-5"
                  />
                </span>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/50">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Perfect For
            </p>
            <div className="flex flex-wrap gap-2">
              {service.detail.perfectFor.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/25 px-3 py-1.5 text-[11px] text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <a
            href="/#contact"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1a1a1a] transition-opacity hover:opacity-90"
            style={{ backgroundColor: ACCENT }}
          >
            Inquire About {service.title}
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="relative hidden min-h-[520px] bg-black lg:block">
          <img
            src={current.src}
            alt={current.caption ?? service.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm"
          >
            <CloseIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setActiveImage((v) => (v - 1 + gallery.length) % gallery.length)
            }
            className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => setActiveImage((v) => (v + 1) % gallery.length)}
            className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>

          {(current.caption || current.location) && (
            <div className="absolute bottom-24 right-6 z-10 text-right">
              {current.caption && (
                <p className="font-serif text-lg italic text-white">
                  {current.caption}
                </p>
              )}
              {current.location && (
                <p className="text-xs text-white/70">{current.location}</p>
              )}
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 z-10 p-5">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {gallery.map((img, i) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md ring-2 transition ${
                    i === activeImage ? "ring-white" : "ring-transparent opacity-70"
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
            <div className="mt-2 flex justify-center gap-1.5">
              {gallery.map((img, i) => (
                <span
                  key={img.id}
                  className={`h-1 rounded-full transition-all ${
                    i === activeImage ? "w-5 bg-white" : "w-2 bg-white/35"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white lg:hidden"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function ServicesGrid() {
  const { data } = useServicesPage();
  const [activeId, setActiveId] = useState<string | null>(null);

  if (!data) return null;

  const active = data.offerings.find((item) => item.id === activeId) ?? null;

  return (
    <section className="bg-[#0e0e0e] py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-5 lg:px-10">
        {data.offerings.map((service) => (
          <article
            key={service.id}
            className="group relative min-h-[280px] overflow-hidden rounded-xl"
          >
            <img
              src={service.image}
              alt={service.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25" />

            <div className="relative z-10 flex h-full flex-col p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-white">
                <ServicesPageGlyph icon={service.icon} className="h-4 w-4" />
              </span>
              <div className="mt-auto">
                <h3 className="font-serif text-xl font-medium text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65">
                  {service.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-80"
                >
                  Learn More
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {active && (
        <ServiceModal service={active} onClose={() => setActiveId(null)} />
      )}
    </section>
  );
}

export function ServicesCta() {
  const { data } = useServicesPage();
  if (!data) return null;
  const { cta } = data;

  return (
    <section className="relative overflow-hidden bg-[#0e0e0e]">
      <div className="absolute inset-y-0 right-0 hidden w-2/5 lg:block">
        <img
          src={cta.image}
          alt=""
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e] via-[#0e0e0e]/70 to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:flex-row sm:items-center sm:justify-between lg:px-10 lg:py-20">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
            {cta.title}
          </h2>
          <p className="mt-4 text-sm text-white/60">{cta.description}</p>
        </div>
        <a
          href={cta.ctaHref}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-black transition-transform hover:scale-[1.03] sm:self-center"
        >
          {cta.ctaLabel}
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
