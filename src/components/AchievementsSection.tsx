"use client";

import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";
import { portfolioData } from "@/data/portfolioData";
import type { ImageAsset } from "@/types/portfolio";

const CAP = 8;
type GroupId = "certificates" | "ambassador" | "activations";
type Item = ImageAsset & { title?: string; meta?: string };
interface Group { id: GroupId; label: string; noun: string; items: Item[]; notes: string[] }

const { vault, nav } = portfolioData;

const groups: Group[] = [
  { id: "certificates", label: "Certificates", noun: "credentials", notes: [],
    items: vault.certificates.map((c) => ({ ...c.image, title: c.title, meta: c.issuer })) },
  { id: "ambassador", label: "Campus Ambassador", noun: "posters",
    items: vault.ambassadorGallery, notes: vault.ambassadorRoles },
  { id: "activations", label: "Seminars & Activations", noun: "photos", items: vault.activationGallery,
    notes: vault.activations.map((a) => (a.date ? `${a.title} · ${a.date}` : a.title)) },
];

export default function AchievementsSection() {
  const link = nav.find((n) => n.label === "Achievements");
  const [groupId, setGroupId] = useState<GroupId>("certificates");
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const group = groups.find((g) => g.id === groupId) ?? groups[0];
  const visible = showAll ? group.items : group.items.slice(0, CAP);

  return (
    <section id={link?.href.slice(1)} aria-labelledby="vault-title" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="text-xs uppercase tracking-widest text-champagne">Credentials</p>
          <h2 id="vault-title" className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{link?.label}</h2>
          <p className="mt-3 text-muted">{vault.certificates.length} verified credentials</p>
        </header>

        <div role="group" aria-label="Filter achievements" className="mb-8 flex flex-wrap gap-2">
          {groups.map((g) => (
            <button key={g.id} type="button" aria-pressed={g.id === groupId}
              onClick={() => { setGroupId(g.id); setShowAll(false); setActive(null); }}
              className={`min-h-11 rounded-full border px-5 text-sm focus-visible:ring-2 focus-visible:ring-mint ${g.id === groupId ? "border-teal bg-teal/10 text-ink" : "border-champagne/12 text-muted hover:text-ink"}`}>
              {g.label} <span className="text-champagne">{g.items.length}</span>
            </button>
          ))}
        </div>

        {group.notes.length > 0 && (
          <ul className="mb-8 divide-y divide-champagne/12 border-y border-champagne/12">
            {group.notes.map((note) => <li key={note} className="py-3 text-sm text-ink">{note}</li>)}
          </ul>
        )}

        <ul id="vault-grid" className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {visible.map((item, i) => (
            <li key={item.src} className="min-w-0">
              <button type="button" onClick={() => setActive(i)} aria-label={`Open ${item.alt}`}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-champagne/12 bg-midnight transition-colors hover:border-mint/60 focus-visible:ring-2 focus-visible:ring-mint motion-reduce:transition-none">
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-contain p-2" />
              </button>
              {item.title && <p className="mt-2 text-sm text-ink">{item.title}</p>}
              {item.meta && <p className="text-xs text-muted">{item.meta}</p>}
            </li>
          ))}
        </ul>

        {group.items.length > CAP && (
          <button type="button" aria-expanded={showAll} aria-controls="vault-grid" onClick={() => setShowAll((v) => !v)}
            className="mt-8 min-h-11 rounded-full border border-champagne/20 px-6 text-sm text-ink hover:border-teal focus-visible:ring-2 focus-visible:ring-mint">
            {showAll ? "Show fewer" : `Show all ${group.items.length} ${group.noun}`}
          </button>
        )}
      </div>

      <ImageLightbox images={visible} activeIndex={active} onClose={() => setActive(null)} onChangeIndex={setActive} />
    </section>
  );
}