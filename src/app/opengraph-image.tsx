import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolioData";

export const dynamic = "force-static";
export const alt = `${portfolioData.person.name} portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { person, about, metrics } = portfolioData;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 32, backgroundColor: "#060D0D", backgroundImage: "radial-gradient(circle at 85% 15%, rgba(45,212,191,0.22), rgba(6,13,13,0) 55%)", color: "#F5F2EB" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: "36px 44px", border: "1px solid rgba(226,213,195,0.3)", borderRadius: 24 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 72, height: 72, marginRight: 24, borderRadius: 18, border: "2px solid #E2D5C3", color: "#E2D5C3", fontSize: 30 }}>
              {person.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 34 }}>{person.name}</div>
              <div style={{ display: "flex", fontSize: 21, color: "#E2D5C3" }}>{person.eyebrow.join(" · ")}</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 58, letterSpacing: -1 }}>{person.headline.lead}</div>
            <div style={{ display: "flex", fontSize: 72, letterSpacing: -2, color: "#6EE7B7" }}>{person.headline.highlight}</div>
            <div style={{ display: "flex", marginTop: 16, fontSize: 24, color: "#94A8A8" }}>
              {`BBA in ${about.academic.department} · ${about.academic.university}`}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 24, borderTop: "1px solid rgba(226,213,195,0.2)" }}>
            {metrics.map((metric) => (
              <div key={metric.label} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", fontSize: 36, color: "#2DD4BF" }}>{metric.value}</div>
                <div style={{ display: "flex", fontSize: 18, color: "#94A8A8" }}>{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}