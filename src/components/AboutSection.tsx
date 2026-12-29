import { Award } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function AboutSection() {
  const { about, honors, nav } = portfolioData;
  const { academic } = about;
  const heading = nav.find((link) => link.href === "#about")?.label;
  const rows = [
    ["University", academic.university],
    ["Faculty", academic.faculty],
    ["Degree", academic.degree],
    ["Department", academic.department],
    ["Batch", academic.batch],
    ...(academic.cgpa ? [["CGPA", academic.cgpa]] : []),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <header className="mb-12">
        <p className="eyebrow">Profile</p>
        <h2 id="about-title" className="section-title mt-4">{heading}</h2>
      </header>

      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="font-display text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{about.narrative}</p>
          <div className="mt-10 rounded-2xl border border-champagne/12 bg-surface p-6 sm:p-8">
            <h3 className="font-display text-2xl">Academic Foundation</h3>
            <dl className="mt-4">
              {rows.map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1 border-t border-champagne/12 py-3 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="text-sm text-ink sm:text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5 lg:pl-6">
          <h3 className="font-display text-2xl">Key Honors</h3>
          <ul className="mt-6">
            {honors.map((honor) => (
              <li key={honor.title} className="flex gap-4 border-t border-champagne/12 py-6">
                <Award aria-hidden="true" className="mt-1 size-5 shrink-0 text-champagne" strokeWidth={1.25} />
                <div>
                  <p className="font-display text-lg text-ink">{honor.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{honor.context}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}