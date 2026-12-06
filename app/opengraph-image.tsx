import { ImageResponse } from "next/og";
import { portfolioData } from "@/content/data";

export const alt = portfolioData.meta.siteTitle;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0D0D0D",
          color: "#FFFFFF",
          padding: "64px 72px",
          borderTop: "10px solid #E10600",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            letterSpacing: "4px",
            color: "#FF524C",
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: "36px",
              height: "4px",
              backgroundColor: "#E10600",
            }}
          />
          <span>PORTFOLIO · DATA SCIENCE &amp; ML</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 800,
              letterSpacing: "2px",
              lineHeight: 0.95,
              color: "#FFFFFF",
            }}
          >
            {portfolioData.meta.ogTitle}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#D4D4D4",
              lineHeight: 1.35,
            }}
          >
            {portfolioData.meta.ogSubtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#B3B3B3",
          }}
        >
          <span>RedLine · AirSense · DBMS HMS · IDEAS-TIH (ISI Kolkata)</span>
          <span style={{ color: "#E10600", fontWeight: 700 }}>01 — 06</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
