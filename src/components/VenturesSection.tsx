"use client";

import { useState } from "react";
import Image from "next/image";
import ImageLightbox from "@/components/ImageLightbox";
import { portfolioData } from "@/data/portfolioData";
import type { ImageAsset } from "@/types/portfolio";

export default function VenturesSection() {
  const [active, setActive] = useState<{ images: ImageAsset[]; index: number } | null>(null);

  return (
    <section aria-labelledby="ventures-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <header className="mb-12">
        <p className="eyebrow">Selected work</p>
        <h2 id="ventures-title" className="section-title mt-4">Ventures &amp; Research</h2>
      </header>

      <div className="space-y-6">
        {portfolioData.ventures.map((venture) => {
          const isBrand = venture.id === "rivalin";
          return (
            <article key={venture.id} className="grid gap-8 rounded-2xl border border-champagne/12 bg-surface p-5 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl">{venture.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{venture.summary}</p>
              </div>
              <ul className={`grid min-w-0 grid-cols-2 content-start gap-3 lg:col-span-8 ${isBrand ? "" : "sm:grid-cols-3"}`}>
                {venture.gallery.map((image, index) => (
                  <li key={image.src}>
                    <button
                      type="button"
                      onClick={() => setActive({ images: venture.gallery, index })}
                      aria-label={`View ${image.alt}`}
                      className={`relative block w-full overflow-hidden rounded-lg border border-champagne/12 bg-midnight transition-colors hover:border-mint/60 ${isBrand ? "aspect-square" : "aspect-[4/3]"}`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes={isBrand ? "(min-width: 1024px) 360px, 50vw" : "(min-width: 1024px) 240px, 50vw"}
                        className={isBrand ? "object-contain" : "object-cover"}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <ImageLightbox
        images={active?.images ?? []}
        activeIndex={active?.index ?? null}
        onClose={() => setActive(null)}
        onChangeIndex={(index) => setActive((current) => current && { ...current, index })}
      />
    </section>
  );
}