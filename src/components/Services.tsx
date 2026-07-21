"use client";

import { useServices } from "@/lib/hooks";
import { ServiceGlyph } from "./icons";

export function Services() {
  const { data: services = [] } = useServices();

  return (
    <section id="services" className="bg-[#f6f4f1] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-black/50">
            Our Services
          </p>
          <h2 className="text-3xl font-bold leading-tight text-[#1a1a1a] sm:text-4xl">
            Everything you need for unforgettable memories.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="group flex items-start gap-4 rounded-xl border border-black/10 bg-white p-5 transition-shadow hover:shadow-lg"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f0ede8] text-[#1a1a1a]">
                <ServiceGlyph icon={service.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#1a1a1a]">
                  {service.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-black/55">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
