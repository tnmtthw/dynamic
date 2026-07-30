"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePortfolioProject } from "@/lib/hooks";
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MapPinIcon,
} from "../icons";

export function ProjectDetail({ slug }: { slug: string }) {
  const { data, error } = usePortfolioProject(slug);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (!data) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((v) =>
          v === null ? 0 : (v + 1) % data.project.gallery.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((v) =>
          v === null
            ? 0
            : (v - 1 + data.project.gallery.length) % data.project.gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, data]);

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6 pt-32 text-white">
        <div className="text-center">
          <h1 className="font-serif text-3xl">Project not found</h1>
          <Link
            href="/portfolio"
            className="mt-6 inline-flex text-sm uppercase tracking-widest text-white/70 underline"
          >
            Back to portfolio
          </Link>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { project, related } = data;
  const activeImage =
    lightbox !== null ? project.gallery[lightbox] : undefined;

  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden bg-black">
        <img
          src={project.coverImage}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/40" />

        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-32 lg:px-10 lg:pb-20">
          <Link
            href="/portfolio"
            className="mb-8 inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-white"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
            {project.categoryLabel}
            {project.date ? ` · ${project.date}` : ""}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <MapPinIcon className="h-4 w-4" />
            {project.location}
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {project.excerpt}
          </p>
        </div>
      </section>

      <section className="bg-[#0e0e0e] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-10">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
              The Story
            </p>
            <p className="text-base leading-relaxed text-white/75 sm:text-lg">
              {project.story}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
              Services Used
            </p>
            <ul className="mt-4 space-y-2">
              {project.services.map((service) => (
                <li
                  key={service}
                  className="border-b border-white/10 py-2 text-sm text-white/80 last:border-0"
                >
                  {service}
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-transform hover:scale-[1.02] hover:bg-brand-hover"
            >
              Book a Similar Project
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0e0e] pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
                Gallery
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-white">
                Selected Frames
              </h2>
            </div>
            <p className="text-xs text-white/40">
              {project.gallery.length} photos
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
            {project.gallery.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setLightbox(index)}
                className={`group relative overflow-hidden rounded-sm ${
                  index === 0 || index === 5
                    ? "col-span-2 aspect-[16/10] md:col-span-1 md:aspect-[4/5] lg:col-span-1"
                    : "aspect-[4/5]"
                } ${index === 0 ? "md:col-span-2 md:aspect-[16/10]" : ""}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/25" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-white/10 bg-[#0e0e0e] py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
              More Like This
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-white">
              Related Projects
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/portfolio/${item.slug}`}
                  className="group relative min-h-[280px] overflow-hidden rounded-sm"
                >
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/55">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-white">
                      {item.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 border-b border-brand pb-0.5 text-[11px] uppercase tracking-[0.14em] text-white group-hover:text-brand">
                      View Project
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#141414] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
          <div>
            <h2 className="font-serif text-3xl font-medium text-white">
              Love this story?
            </h2>
            <p className="mt-2 text-sm text-white/55">
              Let&apos;s create something just as meaningful for your day.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white hover:bg-brand-hover"
          >
            Inquire Now
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {activeImage && lightbox !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4">
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute inset-0"
            onClick={() => setLightbox(null)}
          />
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Previous"
            onClick={() =>
              setLightbox(
                (lightbox - 1 + project.gallery.length) % project.gallery.length
              )
            }
            className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white sm:left-8"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="relative z-10 max-h-[85vh] max-w-full object-contain"
          />
          <button
            type="button"
            aria-label="Next"
            onClick={() =>
              setLightbox((lightbox + 1) % project.gallery.length)
            }
            className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white sm:right-8"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
