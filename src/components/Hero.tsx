import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";

// Desktop flank positions, kept clear of the face
const badgePositions = ["xl:left-0 xl:top-[54%]", "xl:right-0 xl:top-[22%]", "xl:right-0 xl:top-[74%]"];

export default function Hero({ liveSections }: { liveSections: readonly string[] }) {
  const { person, cta, contact, heroBadges, metrics } = portfolioData;
  const showWork = liveSections.includes(cta.work.href);
  const contactHref = liveSections.includes(cta.contact.href)
    ? cta.contact.href
    : `mailto:${contact.email}`;

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl gap-y-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:gap-x-10 lg:pb-20 lg:pt-14"
    >
      <div className="lg:col-span-6 lg:self-end">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-champagne">
          {person.eyebrow.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h1
          id="hero-title"
          className="mt-6 text-balance font-display text-[2.1rem] font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl"
        >
          {person.headline.lead}{" "}
          <span className="block bg-linear-to-r from-mint to-champagne bg-clip-text text-transparent">
            {person.headline.highlight}
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{person.subheadline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {showWork && (
            <a href={cta.work.href} className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-midnight transition-colors hover:bg-mint">
              {cta.work.label}
            </a>
          )}
          <a
            href={contactHref}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
              showWork
                ? "border border-champagne/25 text-ink hover:border-mint hover:text-mint"
                : "bg-teal text-midnight hover:bg-mint"
            }`}
          >
            {cta.contact.label}
          </a>
        </div>
      </div>

      <div className="relative self-center lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
        <div className="mx-auto w-full max-w-[26rem] pt-8 xl:max-w-[27rem]">
          <div className="relative aspect-[1086/1448]">
            <div aria-hidden="true" className="ambient-glow absolute -inset-x-[14%] -top-[10%] aspect-square" />
            <div aria-hidden="true" className="absolute inset-x-0 -top-[5%] aspect-square rounded-full border border-champagne/20 [mask-image:linear-gradient(to_bottom,#000_50%,transparent_95%)]" />
            <div aria-hidden="true" className="absolute inset-x-[6%] -top-[1%] aspect-square rounded-full border border-teal/20 bg-[radial-gradient(circle_at_50%_38%,rgb(45_212_191/0.30),rgb(12_24_24/0.85)_70%)] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]" />

            {/* Two nested masks: sides, then bottom */}
            <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_88%,transparent)]">
              <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_62%,transparent_99%)]">
                <Image
                  src={person.portrait.src}
                  alt={person.portrait.alt}
                  fill
                  preload
                  sizes="(min-width: 1280px) 432px, (min-width: 640px) 416px, 92vw"
                  className="object-contain drop-shadow-[0_0_16px_rgba(45,212,191,0.22)]"
                />
              </div>
            </div>
          </div>
        </div>

        <ul className="relative mt-4 grid gap-2 sm:grid-cols-3 xl:pointer-events-none xl:absolute xl:inset-0 xl:mt-0 xl:block">
          {heroBadges.map((badge, i) => (
            <li key={badge.title} className={`glass rounded-full px-5 py-3 text-center xl:absolute xl:w-44 ${badgePositions[i] ?? ""}`}>
              <p className="font-display text-sm font-semibold text-ink">{badge.title}</p>
              <p className="text-xs text-muted">{badge.context}</p>
            </li>
          ))}
        </ul>
      </div>

      <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-2xl border border-champagne/10 bg-champagne/10 lg:col-span-6 lg:col-start-1 lg:row-start-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 bg-surface p-5">
            <dt className="text-xs leading-snug text-muted sm:text-sm">{metric.label}</dt>
            <dd className="font-display text-2xl font-semibold text-champagne sm:text-3xl">{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}