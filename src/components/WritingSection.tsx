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
    <section id="writing" aria-labelledby="writing-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <header className="mb-12">
        <p className="eyebrow">Publications</p>
        <h2 id="writing-title" className="section-title mt-4">{heading}</h2>
        <p className="mt-3 text-muted">{publications.length} publications · {categories.length} outlets</p>
      </header>

      <a href={portfolioPdf.href} target="_blank" rel="noopener noreferrer" className="group mb-10 flex flex-col gap-4 rounded-2xl border border-champagne/25 bg-surface p-6 transition-colors hover:border-mint/45 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <span className="font-display text-2xl text-ink sm:text-3xl">{portfolioPdf.label}</span>
        <span className="inline-flex min-h-11 items-center justify-center rounded-full bg-mint px-6 text-sm font-bold text-midnight group-hover:bg-teal">
          Open PDF
        </span>
      </a>

      <div role="group" aria-label="Filter publications" className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`min-h-11 rounded-full border px-5 text-sm ${filter === f ? "border-teal bg-teal/10 text-ink" : "border-champagne/12 text-muted hover:text-ink"}`}>
            {f} <span className="text-champagne">{inFilter(f).length}</span>
          </button>
        ))}
      </div>

      <ol className="border-t border-champagne/12">
        {inFilter(filter).map((post, index) => (
          <li key={post.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 border-b border-champagne/12 py-6 sm:grid-cols-[4rem_minmax(0,1fr)_9rem]">
            <span aria-hidden="true" className="font-display text-lg italic text-champagne">{String(index + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <h3 className="break-words font-display text-xl leading-snug text-ink">{post.title}</h3>
              {post.excerpt && <p className="mt-2 max-w-prose text-muted">{post.excerpt}</p>}
              {post.body && <p className="mt-2 max-w-prose whitespace-pre-line text-muted">{post.body}</p>}
              {post.url && (
                <a href={post.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm text-mint underline underline-offset-4">
                  Read post
                </a>
              )}
            </div>
            <p className="col-start-2 mt-2 text-xs uppercase tracking-widest text-muted sm:col-start-3 sm:mt-1 sm:text-right">{post.category}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}