"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSite } from "@/lib/hooks";
import { CloseIcon, MenuIcon } from "./icons";

export function Navbar() {
  const { data: site } = useSite();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!site) return null;

  const isActive = (href: string) => {
    if (href === "/about") return pathname === "/about";
    if (href === "/packages") return pathname === "/packages";
    if (href === "/services") return pathname === "/services";
    if (href === "/") return pathname === "/";
    return false;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-black/85 backdrop-blur-md"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="shrink-0">
          <img
            src="/asset/logo/dynamic.png"
            alt={`${site.brand} Photo & Video`}
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                    active
                      ? "text-white underline underline-offset-8"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden rounded-full border border-white/70 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-black sm:inline-block"
          >
            Book Now
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Menu"
            className="hidden h-10 w-10 items-center justify-center text-white lg:flex"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-50 bg-black/95 transition-opacity duration-300 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <img
            src="/asset/logo/dynamic.png"
            alt={`${site.brand} Photo & Video`}
            className="h-12 w-12 object-contain"
          />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center text-white"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <ul className="flex flex-col gap-2 px-6 pt-6">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block border-b border-white/10 py-4 text-lg font-medium ${
                  isActive(item.href) ? "text-white" : "text-white/90"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-6">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-white px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.15em] text-black"
            >
              Book Now
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
