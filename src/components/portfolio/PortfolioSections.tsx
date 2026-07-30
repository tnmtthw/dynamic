"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePortfolio } from "@/lib/hooks";
import type { PortfolioProject } from "@/types";
import { ArrowUpRightIcon, FilterIcon, MapPinIcon } from "../icons";

function ProjectCard({
  project,
  large,
}: {
  project: PortfolioProject;
  large?: boolean;
}) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={`group relative block overflow-hidden rounded-sm ${
        large ? "min-h-[320px] lg:min-h-[380px]" : "min-h-[360px] lg:min-h-[420px]"
      }`}
    >
      <img
        src={project.coverImage}
        alt={project.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
          {project.categoryLabel}
        </p>
        <h3 className="mt-1 font-serif text-2xl font-medium text-white sm:text-[1.7rem]">
          {project.title}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-white/65">
          <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
          {project.location}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 border-b border-brand pb-0.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-opacity group-hover:text-brand">
          View Project
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function PortfolioHero() {
  const { data } = usePortfolio();
  if (!data) return null;

  return (
    <section className="relative overflow-hidden bg-[#0e0e0e] px-6 pb-10 pt-32 lg:px-10 lg:pb-14 lg:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-16 flex justify-center overflow-hidden">
        <span className="select-none font-serif text-[18vw] font-medium leading-none tracking-tight text-white/[0.04] sm:text-[14vw]">
          {data.watermark}
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h1 className="font-serif text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
          {data.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
          {data.description}
        </p>
      </div>
    </section>
  );
}

export function PortfolioGrid() {
  const { data } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState("all");

  const projects = useMemo(() => {
    if (!data) return [];
    if (activeCategory === "all") return data.projects;
    return data.projects.filter((p) => p.categoryId === activeCategory);
  }, [data, activeCategory]);

  if (!data) return null;

  return (
    <section className="bg-[#0e0e0e] pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1 overflow-x-auto pb-1 sm:gap-2">
            {data.categories.map((category) => {
              const active = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`shrink-0 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-white underline decoration-brand underline-offset-8"
                      : "text-white/45 hover:text-white/80"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brand/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-white sm:self-auto"
          >
            <FilterIcon className="h-3.5 w-3.5" />
            Filter
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => {
            const isWide =
              activeCategory === "all"
                ? index >= 4
                : project.size === "lg" || index >= 4;
            return (
              <div
                key={project.id}
                className={isWide ? "lg:col-span-4" : "lg:col-span-3"}
              >
                <ProjectCard project={project} large={isWide} />
              </div>
            );
          })}
        </div>

        {projects.length === 0 && (
          <p className="py-20 text-center text-sm text-white/50">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
