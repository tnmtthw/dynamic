"use client";

import Image from "next/image";
import { useSite } from "@/lib/hooks";
import { galleryImages } from "@/data";
import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SocialGlyph,
} from "./icons";

export function Footer() {
  const { data: site } = useSite();
  if (!site) return null;

  return (
    <footer className="bg-black py-14 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <span className="text-xl font-extrabold tracking-[0.25em]">
              {site.brand}
            </span>
            <p className="mt-1 text-[8px] font-medium tracking-[0.35em] text-white/50">
              PHOTO &amp; VIDEO SERVICES
            </p>
            <p className="mt-5 max-w-xs text-sm text-white/60">
              {site.tagline}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {site.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {site.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
                >
                  <SocialGlyph platform={social.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>

            <h4 className="mb-4 mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              Get in Touch
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 text-white/50" />
                {site.contact.phone}
              </li>
              <li className="flex items-center gap-2">
                <MailIcon className="h-4 w-4 text-white/50" />
                {site.contact.email}
              </li>
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                {site.contact.address}
              </li>
            </ul>
          </div>

          <div>
            <div className="grid grid-cols-4 gap-2">
              {galleryImages.map((img) => (
                <div
                  key={img.id}
                  className="relative aspect-square overflow-hidden rounded-sm"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} FMT
        </div>
      </div>
    </footer>
  );
}
