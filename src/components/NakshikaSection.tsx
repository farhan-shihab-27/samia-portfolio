"use client";

import { useState } from "react";
import Image from "next/image";
import ImageLightbox from "@/components/ImageLightbox";
import { portfolioData } from "@/data/portfolioData";

const PREVIEW_COUNT = 6;

export default function NakshikaSection() {
  const { name, program, tagline, story, traction, video, deck, gallery } = portfolioData.nakshika;
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const visible = showAll ? gallery : gallery.slice(0, PREVIEW_COUNT);

  return (
    <section id="nakshika" className="scroll-mt-24 border-y border-champagne/12 bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <header className="max-w-3xl">
          <p className="text-sm leading-relaxed text-champagne">{program}</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">{name}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted sm:text-xl">{tagline}</p>
          <a
            href={deck.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-teal px-6 py-3 text-sm font-semibold text-midnight transition-colors hover:bg-mint"
          >
            {deck.label}
          </a>
        </header>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-champagne/12 bg-champagne/12 lg:grid-cols-4">
          {traction.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 bg-surface p-5 sm:p-6">
              <dt className="text-xs leading-snug text-muted sm:text-sm">{metric.label}</dt>
              <dd className="font-display text-2xl font-semibold text-champagne sm:text-3xl">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            {story.map((entry) => (
              <article key={entry.heading} className="border-t border-champagne/12 py-8">
                <h3 className="font-display text-xl font-semibold">{entry.heading}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-muted">{entry.body}</p>
              </article>
            ))}
          </div>

          <figure>
            {video.poster && (
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-champagne/20 bg-midnight">
                <Image
                  src={video.poster.src}
                  alt={video.poster.alt}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-contain"
                />
              </div>
            )}
            <figcaption className="mt-3 text-sm text-muted">
              {video.url ? (
                <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-mint underline underline-offset-4">
                  Watch the Pitch Film
                </a>
              ) : (
                "Pitch Film — Coming Soon"
              )}
            </figcaption>
          </figure>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {visible.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${image.alt}`}
                className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl border border-champagne/12 bg-midnight transition-colors hover:border-mint/60"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 50vw"
                  className="object-contain"
                />
              </button>
            </li>
          ))}
        </ul>

        {gallery.length > PREVIEW_COUNT && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              className="rounded-full border border-champagne/20 px-6 py-3 text-sm text-champagne transition-colors hover:border-mint hover:text-mint"
            >
              {showAll ? "Show fewer visuals" : `Show all ${gallery.length} campaign visuals`}
            </button>
          </div>
        )}
      </div>

      <ImageLightbox
        images={gallery}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}