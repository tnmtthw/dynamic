"use client";

import { useMemo, useRef, useState } from "react";
import { usePackages } from "@/lib/hooks";
import type { PackagePlan } from "@/types";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  PackageGlyph,
  PackagePerkGlyph,
} from "../icons";

function formatPrice(price: number, currency: string) {
  if (currency === "PHP") {
    return `₱${price.toLocaleString("en-PH")}`;
  }
  return `${currency} ${price.toLocaleString()}`;
}

export function PackagesHero() {
  const { data } = usePackages();
  if (!data) return null;
  const { hero } = data;

  return (
    <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-black pb-16 pt-32 sm:min-h-[65vh] sm:pb-20 lg:items-center lg:pb-0">
      <img
        src={hero.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
              {hero.label}
            </span>
            <span className="h-px w-10 bg-brand" />
          </div>
          <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
            {hero.description}
          </p>
        </div>
      </div>
    </section>
  );
}

function PackageCard({ plan }: { plan: PackagePlan }) {
  return (
    <article
      className={`relative flex h-full min-w-[260px] flex-col rounded-2xl bg-white p-6 shadow-sm sm:min-w-[280px] ${
        plan.popular ? "ring-2 ring-brand" : "ring-1 ring-black/5"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white">
          Most Popular
        </span>
      )}

      <div className="mb-5 flex justify-center">
        <span
          className={
            plan.popular
              ? "flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white"
              : "flex h-12 w-12 items-center justify-center rounded-full bg-black text-white"
          }
        >
          <PackageGlyph icon={plan.icon} className="h-5 w-5" />
        </span>
      </div>

      <h3 className="text-center text-sm font-bold uppercase tracking-[0.12em] text-[#1a1a1a]">
        {plan.title}
      </h3>
      <p className="mt-1 text-center text-xs text-black/45">{plan.tagline}</p>

      <ul className="mt-6 flex-1 space-y-2.5">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-xs leading-snug text-black/65"
          >
            <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-6 text-center">
        <p className="text-2xl font-bold text-[#1a1a1a]">
          {formatPrice(plan.price, plan.currency)}
        </p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-black/40">
          Starts At
        </p>
      </div>

      <a
        href="/#contact"
        className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
          plan.popular
            ? "bg-brand text-white hover:bg-brand-hover"
            : "border border-black/20 text-[#1a1a1a] hover:bg-brand hover:border-brand hover:text-white"
        }`}
      >
        Inquire Now
        <ArrowUpRightIcon className="h-3.5 w-3.5" />
      </a>
    </article>
  );
}

export function PackagesPlans() {
  const { data } = usePackages();
  const [activeCategory, setActiveCategory] = useState("weddings");
  const scrollRef = useRef<HTMLDivElement>(null);

  const plans = useMemo(() => {
    if (!data) return [];
    return data.packages.filter((pkg) =>
      pkg.categoryIds.includes(activeCategory)
    );
  }, [data, activeCategory]);

  if (!data) return null;

  const scrollNext = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <section className="bg-[#f6f4f1] pb-6 pt-10 lg:pt-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto flex w-full max-w-4xl gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm ring-1 ring-black/5">
          {data.categories.map((category) => {
            const active = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`flex-1 rounded-full px-2 py-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-3 sm:text-[11px] sm:tracking-[0.12em] ${
                  active
                    ? "bg-brand text-white"
                    : "text-black/55 hover:text-black"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="relative mt-10">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0"
          >
            {plans.map((plan) => (
              <PackageCard key={`${activeCategory}-${plan.id}`} plan={plan} />
            ))}
          </div>

          <button
            type="button"
            aria-label="Scroll packages"
            onClick={scrollNext}
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-md ring-1 ring-black/10 lg:hidden"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function PackagesPerks() {
  const { data } = usePackages();
  if (!data) return null;

  return (
    <section className="border-y border-black/5 bg-[#eeebe6] py-10 lg:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
        {data.perks.map((perk) => (
          <div key={perk.id} className="flex flex-col items-start gap-3">
            <span className="text-[#1a1a1a]">
              <PackagePerkGlyph icon={perk.icon} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1a1a1a]">
                {perk.title}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-black/50">
                {perk.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PackagesCta() {
  const { data } = usePackages();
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
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-brand px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-transform hover:scale-[1.03] hover:bg-brand-hover sm:self-center"
        >
          {cta.ctaLabel}
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
