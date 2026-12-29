import { portfolioData } from "@/data/portfolioData";

export default function OrgMarquee() {
  const { organizations } = portfolioData;

  return (
    <section aria-label="Organizations" className="border-y border-champagne/10 bg-surface/50 py-6">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className={`flex items-center ${
                copy === 1
                  ? "shrink-0 motion-reduce:hidden"
                  : "shrink-0 motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3"
              }`}
            >
              {organizations.map((organization) => (
                <li key={organization} className="whitespace-nowrap px-8 font-display text-sm tracking-wider text-muted">
                  {organization}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}