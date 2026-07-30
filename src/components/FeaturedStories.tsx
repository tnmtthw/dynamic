"use client";

import Image from "next/image";
import { useFeaturedStories } from "@/lib/hooks";
import { ArrowUpRightIcon } from "./icons";

export function FeaturedStories() {
  const { data: stories = [] } = useFeaturedStories();

  return (
    <section id="portfolio" className="bg-[#0e0e0e]">
      <div className="px-4 pt-6">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
          Featured Stories
        </p>
      </div>
      <div className="flex flex-col md:h-[420px] md:flex-row">
        {stories.map((story) => (
          <a
            key={story.id}
            href={story.href}
            className="group relative flex-1 overflow-hidden md:transition-[flex] md:duration-500 md:hover:flex-[1.6]"
          >
            <div className="relative h-64 w-full md:h-full">
              <Image
                src={story.image}
                alt={story.title}
                fill
                sizes="(max-width: 768px) 100vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                {story.category}
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">{story.title}</h3>
              <p className="text-xs text-white/60">{story.location}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-brand">
                View Story
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
