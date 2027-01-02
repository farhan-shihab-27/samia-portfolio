"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Navbar({ liveSections }: { liveSections: readonly string[] }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { person, nav, cta, contact } = portfolioData;

  const links = nav.filter((link) => liveSections.includes(link.href));
  const contactHref = liveSections.includes(cta.contact.href) ? cta.contact.href : `mailto:${contact.email}`;
  const hasMenu = links.length > 0 || Boolean(cta.cv);
  const linkClass = "text-[13px] font-medium tracking-wide text-muted transition-colors hover:text-mint";

  return (
    <header className="sticky top-0 z-50 border-b border-champagne/12 bg-midnight/92 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <span aria-hidden="true" className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-champagne/40 bg-surface transition-colors group-hover:border-mint">
            <Image
              src={person.portrait.src}
              alt=""
              aria-hidden="true"
              fill
              sizes="36px"
              loading="eager"
              className="h-full w-full scale-105 object-cover object-top transition-transform duration-300 ease-out group-hover:scale-110"
            />
          </span>
          <span className="truncate font-display text-lg text-ink">{person.name}</span>
        </a>

        <div className="flex shrink-0 items-center gap-2 lg:gap-7">
          {hasMenu && (
            <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
              {links.map((link) => <a key={link.href} href={link.href} className={linkClass}>{link.label}</a>)}
              {cta.cv && <a href={cta.cv.href} download className={linkClass}>{cta.cv.label}</a>}
            </nav>
          )}
          <a href={contactHref} className="hidden whitespace-nowrap rounded-full border border-champagne/40 px-4 py-2 text-[13px] font-semibold text-champagne transition-colors hover:border-mint hover:text-mint min-[400px]:inline-block">
            {cta.contact.label}
          </a>
          {hasMenu && (
            <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid size-11 place-items-center text-ink lg:hidden">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && hasMenu && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: reduceMotion ? 0 : 0.22 }} className="absolute inset-x-0 top-full overflow-hidden border-b border-champagne/12 bg-surface lg:hidden">
            <div className="flex flex-col px-5 py-3">
              {[...links, cta.contact].map((link) => (
                <a key={link.href} href={link.href === cta.contact.href ? contactHref : link.href} onClick={() => setOpen(false)} className={`${linkClass} py-3`}>
                  {link.label}
                </a>
              ))}
              {cta.cv && <a href={cta.cv.href} download className={`${linkClass} py-3`}>{cta.cv.label}</a>}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}