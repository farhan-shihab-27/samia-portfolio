import { portfolioData } from "@/data/portfolioData";

// Module scope on purpose: new Date() during render breaks the build with cacheComponents.
const YEAR = new Date().getFullYear();

const linkClass = "inline-flex min-h-11 items-center text-sm text-muted hover:text-mint focus-visible:ring-2 focus-visible:ring-mint";

export default function Footer() {
  const { person, nav, contact } = portfolioData;

  return (
    <footer className="border-t border-champagne/12 bg-surface/40 px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl border border-teal/50 font-display font-bold text-teal">{person.monogram}</span>
            <div>
              <p className="font-display font-bold text-ink">{person.name}</p>
              <p className="text-xs text-muted">{person.eyebrow.join(" · ")}</p>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
            {nav.map((item) => <a key={item.href} href={item.href} className={linkClass}>{item.label}</a>)}
            <a href="#top" className={linkClass}>Back to top</a>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-champagne/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">© {YEAR} {person.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href={`mailto:${contact.email}`} className={linkClass}>Email</a>
            {contact.linkedinUrl && <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>}
          </div>
        </div>
      </div>
    </footer>
  );
}