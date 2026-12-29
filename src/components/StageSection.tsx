"use client";

import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";
import { portfolioData } from "@/data/portfolioData";

const PREVIEW = 8;

export default function StageSection() {
  const { events, gallery } = portfolioData.stage;
  const heading = portfolioData.nav.find((n) => n.href === "#stage")?.label;
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const visible = showAll ? gallery : gallery.slice(0, PREVIEW);

  return (
    <section id="stage" aria-labelledby="stage-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <header className="mb-12">
        <p className="eyebrow">Hosting &amp; speaking</p>
        <h2 id="stage-title" className="section-title mt-4">{heading}</h2>
        <p className="mt-3 text-muted">{events.length} events · {gallery.length} photos</p>
      </header>

      <ol className="divide-y divide-champagne/12 border-y border-champagne/12">
        {events.map((event) => (
          <li key={event.title} className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
            <p className="text-sm text-champagne empty:hidden md:col-span-2 md:pt-1 md:empty:block">{event.date}</p>
            <h3 className="min-w-0 font-display text-2xl leading-snug text-ink md:col-span-4">{event.title}</h3>
            <div className="min-w-0 md:col-span-6">
              <p className="leading-relaxed text-muted">{event.description}</p>
              {event.video?.url && (
                <a href={event.video.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-mint underline underline-offset-4">
                  Watch video
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <ul id="stage-gallery" className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {visible.map((photo, i) => (
          <li key={photo.src} className="min-w-0">
            <button type="button" onClick={() => setActive(i)} aria-label={`Open ${photo.alt}`} className="relative block aspect-square w-full overflow-hidden rounded-xl border border-champagne/12 bg-surface transition-colors hover:border-mint/45">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 270px, 50vw" className="object-cover object-top" />
            </button>
          </li>
        ))}
      </ul>

      {gallery.length > PREVIEW && (
        <button type="button" aria-expanded={showAll} aria-controls="stage-gallery" onClick={() => setShowAll((v) => !v)} className="mt-8 min-h-11 rounded-full border border-champagne/30 px-6 text-sm text-champagne hover:border-mint">
          {showAll ? "Show fewer photos" : `Show all ${gallery.length} photos`}
        </button>
      )}

      <ImageLightbox images={gallery} activeIndex={active} onClose={() => setActive(null)} onChangeIndex={setActive} />
    </section>
  );
}