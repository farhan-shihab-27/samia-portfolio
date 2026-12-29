"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { portfolioData } from "@/data/portfolioData";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
type Status = "idle" | "submitting" | "success" | "error";

const field =
  "mt-2 w-full rounded-lg border border-champagne/15 bg-midnight px-4 py-3 text-base text-ink focus:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/50";
const pill =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-champagne/20 px-5 text-sm text-ink hover:border-teal focus-visible:ring-2 focus-visible:ring-mint";

const inputs = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject / Inquiry Type", type: "text", autoComplete: "off" },
];

export default function ContactSection() {
  const { contact, cta, person } = portfolioData;
  const [status, setStatus] = useState<Status>("idle");
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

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
    if (!ACCESS_KEY || status === "submitting") return;
    const data = new FormData(event.currentTarget);
    if (data.get("botcheck")) return;
    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          from_name: data.get("name"),
          name: data.get("name"),
          email: data.get("email"),
          subject: `Portfolio inquiry: ${data.get("subject")}`,
          message: data.get("message"),
        }),
      });
      const result: { success?: boolean } = await response.json();
      setStatus(response.ok && result.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const mailLink = (
    <a href={`mailto:${contact.email}`} className="break-all text-teal underline underline-offset-4 hover:text-mint">{contact.email}</a>
  );

  return (
    <section id={cta.contact.href.slice(1)} aria-labelledby="contact-title" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs uppercase tracking-widest text-champagne">{person.eyebrow.join(" · ")}</p>
          <h2 id="contact-title" className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{contact.heading}</h2>
          <p className="mt-5 leading-relaxed text-muted">{person.subheadline}</p>

          <div className="mt-8 border-y border-champagne/12 py-5">
            <p>{mailLink}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={copyEmail} className={pill}>
                {copy === "copied" ? "Copied" : copy === "failed" ? "Copy failed" : "Copy Email"}
              </button>
              {contact.linkedinUrl && <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className={pill}>LinkedIn</a>}
              {cta.cv && <a href={cta.cv.href} download className={pill}>{cta.cv.label}</a>}
            </div>
            <span aria-live="polite" className="sr-only">
              {copy === "copied" ? "Email copied" : copy === "failed" ? "Could not copy email" : ""}
            </span>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-champagne/12 bg-surface p-6 sm:p-8 lg:col-span-7">
          {status === "success" ? (
            <div role="status" className="py-12 text-center">
              <p className="font-display text-2xl font-bold text-ink">Message sent. Thank you.</p>
              <button type="button" onClick={() => setStatus("idle")} className={`${pill} mt-6`}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {!ACCESS_KEY && <p className="text-sm text-champagne">The form is not available right now. Please email {mailLink}.</p>}
              {inputs.map((input) => (
                <div key={input.name}>
                  <label htmlFor={input.name} className="text-sm text-muted">{input.label}</label>
                  <input id={input.name} name={input.name} type={input.type} autoComplete={input.autoComplete} required maxLength={150} className={field} />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="text-sm text-muted">Message</label>
                <textarea id="message" name="message" rows={5} required maxLength={3000} autoComplete="off" className={field} />
              </div>
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {status === "error" && <p role="alert" className="text-sm text-champagne">Your message could not be sent. Please try again or email {mailLink}.</p>}
              <button type="submit" disabled={!ACCESS_KEY || status === "submitting"}
                className="min-h-11 w-full rounded-full bg-mint px-6 text-sm font-semibold text-midnight hover:bg-teal focus-visible:ring-2 focus-visible:ring-champagne disabled:cursor-not-allowed disabled:opacity-60">
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}