import { ImageResponse } from "next/og";
import { BUSINESS } from "@/content/business";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CONTENT_TYPE = "image/png";

/** Generates a branded Open Graph card without stock photography. */
export function renderOgImage(subtitle: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "#f3eada",
          color: "#001804",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "#001804",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "999px",
                border: "7px solid #ff8559",
              }}
            />
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {BUSINESS.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#001804",
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "26px",
              fontWeight: 600,
              color: "#344b46",
            }}
          >
            <span
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "999px",
                background: "#339989",
              }}
            />
            <span>{BUSINESS.serviceArea}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <div style={{ width: "48px", height: "8px", borderRadius: "4px", background: "#ff8559" }} />
          <div style={{ width: "48px", height: "8px", borderRadius: "4px", background: "#339989" }} />
          <div style={{ width: "48px", height: "8px", borderRadius: "4px", background: "#344b46" }} />
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
