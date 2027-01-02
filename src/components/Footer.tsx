import Image from "next/image";
import SocialLinks from "@/components/SocialLinks";
import { portfolioData } from "@/data/portfolioData";

// Module scope on purpose: new Date() during render breaks the build with cacheComponents.
const YEAR = new Date().getFullYear();

const linkClass = "inline-flex min-h-11 items-center text-sm text-muted hover:text-mint focus-visible:ring-2 focus-visible:ring-mint";

export default function Footer() {
  const { person, nav, contact } = portfolioData;

  return (
    <footer className="border-t border-champagne/12 bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="group flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-champagne/40 bg-surface transition-colors group-hover:border-mint">
              <Image
                src={person.portrait.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="36px"
                className="h-full w-full scale-105 object-cover object-top transition-transform duration-300 ease-out group-hover:scale-110"
              />
            </span>
            <div className="min-w-0">
              <p className="font-display text-xl text-ink">{person.name}</p>
              <p className="text-xs leading-relaxed text-muted">{person.eyebrow.join(" · ")}</p>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
            {nav.map((item) => <a key={item.href} href={item.href} className={linkClass}>{item.label}</a>)}
            <a href="#top" className={linkClass}>Back to top</a>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-champagne/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">© {YEAR} {person.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              aria-label={`Email ${person.name}`}
              title="Email"
              className="group inline-flex min-h-[44px] w-11 items-center justify-center gap-2.5 rounded-full border border-champagne/25 bg-surface/60 text-sm text-muted backdrop-blur transition-colors hover:border-champagne/70 hover:text-champagne"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4 shrink-0">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
              </svg>
            </a>
            <SocialLinks variant="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}