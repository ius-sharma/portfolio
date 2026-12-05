import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Vantage palette, as hex for the image renderer
const paper = "#06090c";
const ink = "#eef1f3";
const muted = "#8c969e";
const lime = "#c6f05a";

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
          padding: "72px",
          background: paper,
          color: ink,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 30 }}>Ayush Sharma</div>
          <div style={{ display: "flex", background: lime, color: "#0f1a05", fontSize: 24, padding: "12px 24px", borderRadius: 999 }}>Start a project</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, lineHeight: 1, fontWeight: 300, letterSpacing: -3, maxWidth: 900 }}>
            Websites that get shops found
          </div>
          <div style={{ fontSize: 30, color: muted, maxWidth: 900 }}>
            Fast websites for small shops, built start to finish. Creator of BoringTools.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
