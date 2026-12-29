import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";

// Desktop flank positions, kept clear of the face
const badgePositions = ["xl:left-0 xl:top-[56%]", "xl:right-0 xl:top-[22%]", "xl:right-0 xl:top-[76%]"];

export default function Hero({ liveSections }: { liveSections: readonly string[] }) {
  const { person, cta, contact, heroBadges, metrics } = portfolioData;
  const showWork = liveSections.includes(cta.work.href);
  const contactHref = liveSections.includes(cta.contact.href) ? cta.contact.href : `mailto:${contact.email}`;

  return (
    <section aria-labelledby="hero-title" className="mx-auto grid max-w-6xl gap-y-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:gap-x-8 lg:pb-20 lg:pt-12">
      <div className="min-w-0 lg:col-span-7 lg:self-end">
        <p className="eyebrow">{person.eyebrow[0]}</p>
        <p className="mt-2 pl-11 text-xs tracking-wide text-muted">{person.eyebrow.slice(1).join(" · ")}</p>
        <h1 id="hero-title" className="mt-6 font-display text-[2.25rem] font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-[3.5rem] xl:text-[4rem]">
          {person.headline.lead}{" "}
          <span className="block pb-1 pr-2 italic text-mint">{person.headline.highlight}</span>
        </h1>
        <p className="mt-5 max-w-lg leading-relaxed text-muted">{person.subheadline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {showWork && (
            <a href={cta.work.href} className="rounded-full bg-mint px-7 py-3.5 text-sm font-bold text-midnight transition-colors hover:bg-teal">
              {cta.work.label}
            </a>
          )}
          <a href={contactHref} className="rounded-full border border-champagne/50 px-7 py-3.5 text-sm font-semibold text-champagne transition-colors hover:border-mint hover:text-mint">
            {cta.contact.label}
          </a>
        </div>
      </div>

      <div className="relative self-center lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
        <div className="mx-auto w-full max-w-[24rem] pt-6">
          <div className="relative aspect-[1086/1448]">
            <div aria-hidden="true" className="ambient-glow absolute -inset-x-[14%] -top-[10%] aspect-square" />
            <div aria-hidden="true" className="absolute inset-x-0 -top-[5%] aspect-square rounded-full border border-champagne/30 [mask-image:linear-gradient(to_bottom,#000_50%,transparent_95%)]" />
            <div aria-hidden="true" className="absolute inset-x-[6%] -top-[1%] aspect-square rounded-full border border-teal/30 bg-[radial-gradient(circle_at_50%_38%,rgb(45_212_191/0.30),rgb(12_24_24/0.85)_70%)] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]" />
            <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_88%,transparent)]">
              <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_66%,transparent_99%)]">
                <Image src={person.portrait.src} alt={person.portrait.alt} fill preload sizes="(min-width: 640px) 384px, 92vw" className="object-contain drop-shadow-[0_0_16px_rgba(45,212,191,0.22)]" />
              </div>
            </div>
          </div>
        </div>

        <ul className="relative mt-4 grid gap-2 sm:grid-cols-3 xl:pointer-events-none xl:absolute xl:inset-0 xl:mt-0 xl:block">
          {heroBadges.map((badge, i) => (
            <li key={badge.title} className={`glass rounded-2xl px-4 py-3 text-center xl:absolute xl:w-40 ${badgePositions[i] ?? ""}`}>
              <p className="font-display text-base text-ink">{badge.title}</p>
              <p className="text-[11px] text-muted">{badge.context}</p>
            </li>
          ))}
        </ul>
      </div>

      <dl className="grid grid-cols-2 gap-x-5 gap-y-6 self-start border-t border-champagne/15 pt-6 sm:grid-cols-4 lg:col-span-7 lg:col-start-1 lg:row-start-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex min-w-0 flex-col-reverse justify-end gap-2">
            <dt className="text-xs leading-relaxed text-muted">{metric.label}</dt>
            <dd className="font-display text-4xl text-champagne">{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}