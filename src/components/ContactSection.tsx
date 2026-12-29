"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Copy, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || portfolioData.contact.web3formsAccessKey;

type Status = "idle" | "submitting" | "success" | "error";

const label = "block text-[13px] font-semibold text-ink";
const field =
  "mt-2 w-full rounded-lg border border-champagne/12 bg-champagne/[0.03] px-3.5 text-base text-ink outline-none transition-colors placeholder:text-muted focus:border-mint/70 focus-visible:ring-2 focus-visible:ring-mint/25 sm:text-[15px]";

export default function ContactSection() {
  const { contact, cta, person, about } = portfolioData;
  const [status, setStatus] = useState<Status>("idle");
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

  const split = contact.heading.indexOf("&");
  const lead = split > 0 ? contact.heading.slice(0, split).trim() : contact.heading;
  const rest = split > 0 ? contact.heading.slice(split) : "";

  useEffect(() => {
    if (copy === "idle") return;
    const timer = setTimeout(() => setCopy("idle"), 2000);
    return () => clearTimeout(timer);
  }, [copy]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };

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

          <div className="mt-10 border-y border-champagne/12 py-7">
            <a href={`mailto:${contact.email}`} className="inline-flex max-w-full items-center gap-2.5 text-mint">
              <Mail aria-hidden="true" className="size-4 shrink-0 text-ink" />
              <span className="min-w-0 break-all underline decoration-mint/60 underline-offset-[6px]">{contact.email}</span>
            </a>
            <div className="mt-5">
              <button type="button" onClick={copyEmail} className="inline-flex h-11 items-center gap-2.5 rounded-full border border-champagne/30 px-4 text-sm font-semibold text-ink transition-colors hover:border-mint sm:h-9">
                {copy === "copied" ? <Check aria-hidden="true" className="size-4 text-mint" /> : <Copy aria-hidden="true" className="size-4" />}
                {copy === "copied" ? "Copied" : copy === "failed" ? "Copy failed" : "Copy Email"}
              </button>
            </div>
            <span aria-live="polite" className="sr-only">
              {copy === "copied" ? "Email copied" : copy === "failed" ? "Could not copy email" : ""}
            </span>
          </div>

          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-mint shadow-[0_0_0_4px_rgba(110,231,183,0.14),0_0_12px_rgba(110,231,183,0.7)]" />
            {about.academic.university}
            <span aria-hidden="true">•</span>
            Available for Collaborations
          </p>
          {contact.linkedinUrl && (
            <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 max-w-full items-center gap-2.5 text-sm text-muted transition-colors hover:text-mint">
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 break-all">{contact.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
            </a>
          )}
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
  