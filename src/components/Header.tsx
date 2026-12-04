"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, visibleNav } from "@/data/site-content";
import { waLink } from "@/lib/links";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-[#f7f7f7]/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4 px-5">
        <a href="#inicio" aria-label={`${site.name}, ir al inicio`}>
          <Image src={site.assets.logo.src} alt={site.name} width={site.assets.logo.width} height={site.assets.logo.height} className="h-11 w-auto" priority />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-6 font-semibold">
            {visibleNav.map((i) => (
              <li key={i.href}><a href={i.href} className="py-2 hover:text-sky">{i.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary hidden sm:inline-flex">
            {site.whatsappButtonText}
          </a>
          <button
            type="button"
            className="btn-ghost !px-4 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Menú móvil" className="border-t border-ink/10 bg-white px-5 pb-5 lg:hidden">
          <ul className="flex flex-col">
            {visibleNav.map((i) => (
              <li key={i.href}>
                <a href={i.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-ink/10 font-semibold">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">
            {site.whatsappButtonText}
          </a>
        </nav>
      )}
    </header>
  );
}
