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
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <header className="max-w-3xl">
          <p className="eyebrow">Case study</p>
          <h2 className="section-title mt-4">{name}</h2>
          <p className="mt-4 font-display text-xl italic leading-relaxed text-ink sm:text-2xl">{tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{program}</p>
          <a href={deck.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-mint px-7 py-3.5 text-sm font-bold text-midnight transition-colors hover:bg-teal">
            {deck.label}
          </a>
        </header>

        <dl className="mt-14 grid grid-cols-2 gap-x-5 gap-y-8 border-y border-champagne/15 py-8 lg:grid-cols-4">
          {traction.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-xs leading-relaxed text-muted">{metric.label}</dt>
              <dd className="font-display text-4xl text-champagne">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {story.map((entry) => (
              <article key={entry.heading} className="border-b border-champagne/12 py-7 first:pt-0">
                <h3 className="font-display text-2xl">{entry.heading}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-muted">{entry.body}</p>
              </article>
            ))}
          </div>
          {video.poster && (
            <figure className="lg:col-span-5">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-champagne/20 bg-midnight">
                <Image src={video.poster.src} alt={video.poster.alt} fill sizes="(min-width: 1024px) 450px, 100vw" className="object-contain" />
              </div>
              {video.url && (
                <figcaption className="mt-3 text-sm">
                  <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-mint underline underline-offset-4">Watch the Pitch Film</a>
                </figcaption>
              )}
            </figure>
          )}
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {visible.map((image, index) => (
            <li key={image.src}>
              <button type="button" onClick={() => setActiveIndex(index)} aria-label={`View ${image.alt}`} className="relative block aspect-square w-full overflow-hidden rounded-xl border border-champagne/12 bg-midnight transition-colors hover:border-mint/60">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 360px, 50vw" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>

        {gallery.length > PREVIEW_COUNT && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setShowAll((value) => !value)} aria-expanded={showAll} className="rounded-full border border-champagne/30 px-6 py-3 text-sm text-champagne transition-colors hover:border-mint hover:text-mint">
              {showAll ? "Show fewer visuals" : `Show all ${gallery.length} campaign visuals`}
            </button>
          </div>
        )}
      </div>

      <ImageLightbox images={gallery} activeIndex={activeIndex} onClose={() => setActiveIndex(null)} onChangeIndex={setActiveIndex} />
    </section>
  );
}