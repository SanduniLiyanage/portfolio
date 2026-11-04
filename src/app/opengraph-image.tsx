import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: I build software that keeps working when things go wrong.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The link preview: the hero's line, on the site's dark ground. */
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
          padding: "72px 80px",
          background: "#13110f",
          color: "#f4efe9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              border: "2px solid #2f2a25",
              background: "#25211d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            S<span style={{ color: "#ff7a3d" }}>L</span>
          </div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3 }}>
          <span>I build software that&nbsp;</span>
          <span style={{ color: "#ff7a3d" }}>keeps working&nbsp;</span>
          <span>when things go wrong.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#aba196" }}>
          <span>{site.availability}</span>
          <span>{site.university}</span>
        </div>
      </div>
    ),
    size,
  );
}
