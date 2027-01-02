import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const ICONS = {
  LinkedIn:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  Facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
};

export default function SocialLinks({ variant }: { variant: "contact" | "footer" }) {
  const { person, contact } = portfolioData;
  const links = (
    [
      ["LinkedIn", contact.linkedinUrl],
      ["Facebook", contact.facebookUrl],
    ] as const
  ).flatMap(([name, url]) => (url && /^https?:\/\//.test(url) ? [{ name, url }] : []));

  if (links.length === 0) return null;
  const compact = variant === "footer";

  return (
    <div className={compact ? "" : "mt-6 border-t border-champagne/12 pt-6"}>
      {!compact && <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Connect</p>}
      <ul className="flex flex-wrap gap-3">
        {links.map(({ name, url }) => (
          <li key={name}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${person.name} on ${name}`}
              className={`group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full border border-champagne/25 bg-surface/60 text-sm text-muted backdrop-blur transition-colors hover:border-champagne/70 hover:text-champagne ${compact ? "w-11" : "px-5"}`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4 shrink-0">
                <path d={ICONS[name]} />
              </svg>
              {!compact && (
                <>
                  {name}
                  <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </>
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}