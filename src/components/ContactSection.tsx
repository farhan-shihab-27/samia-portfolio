"use client";

import { useState, type ComponentProps } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || portfolioData.contact.web3formsAccessKey;

type Status = "idle" | "submitting" | "success" | "error";

const label = "block text-[13px] font-semibold text-ink";
const field =
  "mt-2 w-full rounded-lg border border-champagne/12 bg-champagne/[0.03] px-3.5 text-base text-ink outline-none transition-colors placeholder:text-muted focus:border-mint/70 focus-visible:ring-2 focus-visible:ring-mint/25 sm:text-[15px]";

const ICONS = {
  Email:
    "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
  LinkedIn:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  Facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
};

export default function ContactSection() {
  const { contact, cta, person } = portfolioData;
  const [status, setStatus] = useState<Status>("idle");

  const split = contact.heading.indexOf("&");
  const lead = split > 0 ? contact.heading.slice(0, split).trim() : contact.heading;
  const rest = split > 0 ? contact.heading.slice(split) : "";
  const location = "location" in contact && typeof contact.location === "string" ? contact.location : "";

  const socials = (
    [
      ["LinkedIn", contact.linkedinUrl],
      ["Facebook", contact.facebookUrl],
    ] as const
  ).flatMap(([name, url]) =>
    url && /^https?:\/\//.test(url) ? [{ name, value: person.name, href: url, external: true }] : [],
  );
  const channels = [
    { name: "Email" as const, value: contact.email, href: `mailto:${contact.email}`, external: false },
    ...socials,
  ];

  const handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;
    const data = new FormData(event.currentTarget);
    if (data.get("botcheck")) return;
    const subject = `Portfolio inquiry: ${data.get("subject")}`;

    if (!accessKey) {
      const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
      window.location.assign(
        `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      );
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: data.get("name"),
          name: data.get("name"),
          email: data.get("email"),
          subject,
          message: data.get("message"),
        }),
      });
      const result: { success?: boolean } = await response.json();
      setStatus(response.ok && result.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id={cta.contact.href.slice(1)}
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 overflow-hidden border-t border-champagne/12 bg-midnight"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 right-0 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(45_212_191/0.18),transparent)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="mt-6 font-display text-[2.25rem] font-semibold italic leading-[1.1] tracking-[-0.02em] text-ink sm:text-[3.25rem] lg:text-[3rem]">
            <span className="block">{lead}</span>
            {rest && <span className="block">{rest}</span>}
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted">{person.subheadline}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            {location && (
              <p className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {location}
              </p>
            )}
            <p className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-mint shadow-[0_0_10px_rgba(110,231,183,0.7)]" />
              Available for Collaborations
            </p>
          </div>

          <ul className="mt-8 divide-y divide-champagne/12 overflow-hidden rounded-2xl border border-champagne/15 bg-surface/65 backdrop-blur-xl">
            {channels.map((channel) => (
              <li key={channel.name}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="group flex min-h-[64px] items-center justify-between gap-4 px-4 py-4 transition-colors duration-200 hover:bg-champagne/[0.04] focus-visible:-outline-offset-2 sm:px-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-champagne/20 bg-midnight/50 text-champagne transition-colors group-hover:border-champagne/60">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
                      <path d={ICONS[channel.name]} />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{channel.name}</span>
                    <span className="mt-1 block text-sm text-ink [overflow-wrap:anywhere]">{channel.value}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted transition group-hover:text-champagne motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0 rounded-2xl border border-champagne/15 bg-surface/65 p-5 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8 lg:col-span-7">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-16 -top-px h-px bg-linear-to-r from-transparent via-champagne/70 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 top-0 h-10 bg-[radial-gradient(50%_100%_at_50%_0%,rgb(226_213_195/0.14),transparent)]" />

          {status === "success" ? (
            <div role="status" className="relative py-24 text-center">
              <p className="font-display text-3xl italic text-ink">Message sent. Thank you.</p>
              <button type="button" onClick={() => setStatus("idle")} className="mt-6 min-h-11 text-sm text-mint underline underline-offset-4">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative">
              <p className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-3 py-1 text-[13px] text-mint">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-mint" />
                <span><strong className="font-semibold">Open</strong> — to collaborations</span>
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="name" className={label}>Full Name</label>
                  <input id="name" name="name" autoComplete="name" required maxLength={150} placeholder="Enter your full name" className={`${field} h-11 sm:h-10`} />
                </div>
                <div>
                  <label htmlFor="email" className={label}>Email Address</label>
                  <input id="email" name="email" type="email" autoComplete="email" required maxLength={150} placeholder="you@example.com" className={`${field} h-11 sm:h-10`} />
                </div>
                <div>
                  <label htmlFor="subject" className={label}>Subject / Inquiry Type</label>
                  <div className="relative">
                    <select id="subject" name="subject" required defaultValue="" className={`${field} h-11 appearance-none truncate pr-10 invalid:text-muted sm:h-10`}>
                      <option value="" disabled>Select inquiry type</option>
                      {["Speaking", "Project", "Collaboration", "Other"].map((type) => (
                        <option key={type} value={type} className="bg-surface text-ink">{type}</option>
                      ))}
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-muted" />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className={label}>Message</label>
                  <textarea id="message" name="message" required maxLength={3000} placeholder="Tell me about your project, speaking engagement, or idea..." className={`${field} h-28 resize-y py-3`} />
                </div>
              </div>

              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {status === "error" && (
                <p role="alert" className="mt-4 text-sm text-champagne">Your message could not be sent. Please email {contact.email}.</p>
              )}

              <button type="submit" disabled={status === "submitting"} className="group mt-6 inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-mint to-teal font-bold text-midnight shadow-[0_0_0_4px_rgba(110,231,183,0.14),0_8px_32px_-8px_rgba(45,212,191,0.6)] transition-[filter] hover:brightness-110 disabled:cursor-wait">
                {status === "submitting" ? "Sending..." : "Send Message"}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-1" />
              </button>
              <p className="mt-4 text-center text-[11px] text-muted">
                {accessKey ? "Sent via Web3Forms • Delivered to email" : "Opens in your email app"}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}