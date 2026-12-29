"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Navbar({ liveSections }: { liveSections: readonly string[] }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { person, nav, cta, contact } = portfolioData;

  const links = nav.filter((link) => liveSections.includes(link.href));
  const contactHref = liveSections.includes(cta.contact.href)
    ? cta.contact.href
    : `mailto:${contact.email}`;
  const hasMenu = links.length > 0 || Boolean(cta.cv);
  const linkClass = "text-sm text-muted transition-colors hover:text-mint";

  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-champagne/30 font-display text-sm tracking-widest text-champagne">
            {person.monogram}
          </span>
          <span className="truncate font-display text-sm font-semibold text-ink">{person.name}</span>
        </a>

        <div className="flex shrink-0 items-center gap-3 lg:gap-8">
          {hasMenu && (
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              {links.map((link) => (
                <a key={link.href} href={link.href} className={linkClass}>{link.label}</a>
              ))}
              {cta.cv && <a href={cta.cv.href} download className={linkClass}>{cta.cv.label}</a>}
            </nav>
          )}
          <a
            href={contactHref}
            className="whitespace-nowrap rounded-full border border-champagne/25 px-4 py-2 text-sm text-champagne transition-colors hover:border-mint hover:text-mint"
          >
            {cta.contact.label}
          </a>
          {hasMenu && (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center text-ink lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && hasMenu && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-champagne/12 bg-surface lg:hidden"
          >
            <div className="flex flex-col border-t border-champagne/10 px-5 py-3">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={`${linkClass} py-3`}>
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