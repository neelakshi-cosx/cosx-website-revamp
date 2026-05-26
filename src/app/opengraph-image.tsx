import { ImageResponse } from "next/og";

export const alt = "CosX — AI for Business Operations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(150deg, #ffffff 0%, #f2f3fe 60%, #ece4f4 100%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#0e1012",
            }}
          >
            CosX
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#5b5cf6",
              paddingTop: "6px",
            }}
          >
            AI Operations
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 76,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "rgba(0,0,0,0.82)",
            }}
          >
            <span>AI for&nbsp;</span>
            <span style={{ color: "#5b5cf6" }}>Business Operations</span>
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "rgba(0,0,0,0.55)",
              maxWidth: "880px",
            }}
          >
            Production-grade AI agents, workflows, and platforms that compound
            operational advantage.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: 22,
            color: "rgba(0,0,0,0.4)",
          }}
        >
          cosx.ai
        </div>
      </div>
    ),
    { ...size }
  );
}
