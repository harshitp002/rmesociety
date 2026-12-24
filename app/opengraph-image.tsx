import { ImageResponse } from "next/og";
import { brand } from "@/content/site-data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 82px", color: "#fff", background: "#12382f", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#f6c445", fontSize: 33, fontWeight: 700 }}>
        <div style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 24, color: "#12382f", background: "#f6c445" }}>♥</div>
        {brand.name}.
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ color: "#f6c445", fontSize: 19, letterSpacing: 4, textTransform: "uppercase" }}>Local action. Lasting change.</div>
        <div style={{ maxWidth: 970, fontSize: 76, fontWeight: 700, lineHeight: 1.08 }}>Stronger communities, brighter futures.</div>
      </div>
      <div style={{ color: "#c5d6cd", fontSize: 21 }}>Neighbors first, always.</div>
    </div>,
    size,
  );
}
