"use client";

import { useState } from "react";
import Image from "next/image";
import ImageLightbox from "@/components/ImageLightbox";
import { portfolioData } from "@/data/portfolioData";
import type { ImageAsset } from "@/types/portfolio";

export default function VenturesSection() {
  const [active, setActive] = useState<{ images: ImageAsset[]; index: number } | null>(null);

  return (
    <section aria-labelledby="ventures-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 id="ventures-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Ventures &amp; Research
      </h2>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {portfolioData.ventures.map((venture) => {
          const isBrand = venture.id === "rivalin";
          return (
            <article key={venture.id} className="flex flex-col rounded-2xl border border-champagne/12 bg-surface p-5 sm:p-8">
              <h3 className="font-display text-xl font-semibold">{venture.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{venture.summary}</p>

              <ul className={`mt-auto grid gap-2 pt-8 ${isBrand ? "grid-cols-2" : "grid-cols-4"}`}>
                {venture.gallery.map((image, index) => (
                  <li key={image.src}>
                    <button
                      type="button"
                      onClick={() => setActive({ images: venture.gallery, index })}
                      aria-label={`View ${image.alt}`}
                      className={`relative block w-full overflow-hidden rounded-lg border border-champagne/12 bg-midnight transition-colors hover:border-mint/60 ${
                        isBrand ? "aspect-[4/5]" : "aspect-square"
                      }`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes={isBrand ? "(min-width: 1024px) 280px, 50vw" : "(min-width: 1024px) 140px, 25vw"}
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