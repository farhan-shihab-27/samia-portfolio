import { Award } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function AboutSection() {
  const { about, honors, nav } = portfolioData;
  const { academic } = about;
  const eyebrow = nav.find((link) => link.href === "#about")?.label;
  const rows = [
    ["University", academic.university],
    ["Faculty", academic.faculty],
    ["Degree", academic.degree],
    ["Department", academic.department],
    ["Batch", academic.batch],
    ...(academic.cgpa ? [["CGPA", academic.cgpa]] : []),
  ];

  return (
    <section id="about" className="mx-auto grid max-w-7xl scroll-mt-24 gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
      <div className="lg:col-span-7">
        <h2 className="text-sm text-champagne">{eyebrow}</h2>
        <p className="mt-6 font-display text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">
          {about.narrative}
        </p>

        <div className="mt-10 rounded-2xl border border-champagne/12 bg-surface p-6 sm:p-8">
          <h3 className="font-display text-lg font-semibold">Academic Foundation</h3>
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

      <div className="lg:col-span-5 lg:pl-6">
        <h3 className="font-display text-2xl font-semibold">Key Honors</h3>
        <ul className="mt-6">
          {honors.map((honor) => (
            <li key={honor.title} className="flex gap-4 border-t border-champagne/12 py-6">
              <Award aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-champagne" strokeWidth={1.25} />
              <div>
                <p className="font-display font-semibold text-ink">{honor.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{honor.context}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}