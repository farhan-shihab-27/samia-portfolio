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
    <section id="stage" aria-labelledby="stage-title" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12">
          <h2 id="stage-title" className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{heading}</h2>
          <p className="mt-3 text-muted">{events.length} events · {gallery.length} photos</p>
        </header>

        <ol className="divide-y divide-champagne/12 border-y border-champagne/12">
          {events.map((event) => (
            <li key={event.title} className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
              <div className="min-w-0 md:col-span-5">
                {event.date && <p className="mb-2 text-sm text-champagne">{event.date}</p>}
                <h3 className="font-display text-xl font-bold text-ink">{event.title}</h3>
              </div>
              <div className="min-w-0 md:col-span-7">
                <p className="leading-relaxed text-muted">{event.description}</p>
                {event.video?.url && (
                  <a href={event.video.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-teal hover:text-mint">
                    Watch video
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <ul id="stage-gallery" className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {visible.map((photo, i) => (
            <li key={photo.src} className="min-w-0">
              <button type="button" onClick={() => setActive(i)} aria-label={`Open ${photo.alt}`} className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-champagne/12 bg-surface">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]" />
              </button>
            </li>
          ))}
        </ul>

        {gallery.length > PREVIEW && (
          <button type="button" aria-expanded={showAll} aria-controls="stage-gallery" onClick={() => setShowAll((v) => !v)} className="mt-8 min-h-11 rounded-full border border-champagne/20 px-6 text-sm text-ink hover:border-teal">
            {showAll ? "Show fewer photos" : `Show all ${gallery.length} photos`}
          </button>
        )}
      </div>

      {active !== null && (
        <ImageLightbox images={gallery} activeIndex={active} onClose={() => setActive(null)} onChangeIndex={setActive} />
      )}
    </section>
  );
}