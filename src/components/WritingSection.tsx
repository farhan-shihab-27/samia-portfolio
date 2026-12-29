"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import type { PublicationCategory } from "@/types/portfolio";

type Filter = "All" | PublicationCategory;

export default function WritingSection() {
  const { publications, portfolioPdf } = portfolioData.writing;
  const heading = portfolioData.nav.find((n) => n.href === "#writing")?.label;
  const [filter, setFilter] = useState<Filter>("All");
  const categories = Array.from(new Set(publications.map((p) => p.category)));
  const filters: Filter[] = ["All", ...categories];
  const inFilter = (f: Filter) => publications.filter((p) => f === "All" || p.category === f);

  return (
    <section id="writing" aria-labelledby="writing-title" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="writing-title" className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{heading}</h2>
            <p className="mt-3 text-muted">{publications.length} publications · {categories.length} outlets</p>
          </div>
          <a href={portfolioPdf.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-teal/50 px-6 text-sm text-teal hover:bg-teal/10">
            {portfolioPdf.label}
          </a>
        </header>

        <div role="group" aria-label="Filter publications" className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`min-h-11 rounded-full border px-5 text-sm ${filter === f ? "border-teal bg-teal/10 text-ink" : "border-champagne/12 text-muted hover:text-ink"}`}>
              {f} <span className="text-champagne">{inFilter(f).length}</span>
            </button>
          ))}
        </div>

        <ul className="grid border-t border-champagne/12 md:grid-cols-2 md:gap-x-10">
          {inFilter(filter).map((post) => (
            <li key={post.title} className="min-w-0 border-b border-champagne/12 py-6">
              <p className="text-xs uppercase tracking-widest text-champagne">{post.category}</p>
              <h3 className="mt-2 break-words font-display text-lg font-bold text-ink">{post.title}</h3>
              {post.excerpt && <p className="mt-2 text-muted">{post.excerpt}</p>}
              {post.body && <p className="mt-2 whitespace-pre-line text-muted">{post.body}</p>}
              {post.url && (
                <a href={post.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-teal hover:text-mint">
                  Read post
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}