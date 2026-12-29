"use client";

import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";
import { portfolioData } from "@/data/portfolioData";
import type { DesignCategory } from "@/types/portfolio";

type Filter = "All" | DesignCategory;
const CAP = 9;

export default function DesignSection() {
  const { categories, highlights, artworks } = portfolioData.design;
  const heading = portfolioData.nav.find((n) => n.href === "#design")?.label;
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const filters: Filter[] = ["All", ...categories];
  const inFilter = (f: Filter) => artworks.filter((a) => f === "All" || a.category === f);
  const filtered = inFilter(filter);
  const visible = showAll ? filtered : filtered.slice(0, CAP);

  const choose = (f: Filter) => {
    setFilter(f);
    setShowAll(false);
    setActive(null);
  };

  return (
    <section id="design" aria-labelledby="design-title" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <h2 id="design-title" className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{heading}</h2>
          <p className="mt-3 text-muted">{artworks.length} works</p>
        </header>

        <ul className="mb-10 grid border-t border-champagne/12 sm:grid-cols-2 sm:gap-x-8">
          {highlights.map((item) => (
            <li key={item} className="border-b border-champagne/12 py-4 text-sm text-ink">{item}</li>
          ))}
        </ul>

        <div role="group" aria-label="Filter designs" className="mb-8 flex gap-2 overflow-x-auto p-1 sm:flex-wrap">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)} className={`min-h-11 shrink-0 rounded-full border px-5 text-sm ${filter === f ? "border-teal bg-teal/10 text-ink" : "border-champagne/12 text-muted hover:text-ink"}`}>
              {f} <span className="text-champagne">{inFilter(f).length}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div role="status" className="rounded-2xl border border-champagne/12 bg-surface px-6 py-14 text-center">
            <p className="text-muted">Pieces for this collection are still being tagged.</p>
            <button type="button" onClick={() => choose("All")} className="mt-4 min-h-11 text-teal hover:text-mint">View all work</button>
          </div>
        ) : (
          <ul id="design-grid" className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {visible.map((art, i) => (
              <li key={art.src} className="min-w-0">
                <button type="button" onClick={() => setActive(i)} aria-label={`Open ${art.alt}`} className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl border border-champagne/12 bg-surface hover:border-teal/40">
                  <Image src={art.src} alt={art.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-contain p-2" />
                </button>
                {art.caption && <p className="mt-2 text-sm text-muted">{art.caption}</p>}
              </li>
            ))}
          </ul>
        )}

        {filtered.length > CAP && (
          <button type="button" aria-expanded={showAll} aria-controls="design-grid" onClick={() => setShowAll((v) => !v)} className="mt-8 min-h-11 rounded-full border border-champagne/20 px-6 text-sm text-ink hover:border-teal">
            {showAll ? "Show fewer artworks" : `Show all ${filtered.length} artworks`}
          </button>
        )}
      </div>

      {active !== null && (
        <ImageLightbox images={filtered} activeIndex={active} onClose={() => setActive(null)} onChangeIndex={setActive} />
      )}
    </section>
  );
}