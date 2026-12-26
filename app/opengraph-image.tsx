import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#0c0a09",
        color: "#f5f5f4",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, color: "#fb923c", fontFamily: "monospace" }}>
        {`~/${site.shortName.toLowerCase()}`}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#a8a29e" }}>
          {`${site.title} · ${site.stack.join(" · ")}`}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#a8a29e" }}>
        <div style={{ width: 48, height: 6, background: "#fb923c", borderRadius: 3 }} />
        {site.location}
      </div>
    </div>,
    size,
  );
}
