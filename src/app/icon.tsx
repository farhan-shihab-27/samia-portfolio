import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolioData";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, border: "2px solid #E2D5C3", backgroundColor: "#060D0D", color: "#E2D5C3", fontSize: 30, letterSpacing: -1 }}>
        {portfolioData.person.monogram}
      </div>
    ),
    size,
  );
}