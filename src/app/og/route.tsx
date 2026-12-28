import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(120deg, #e3ebe5, #f6f1ea 55%, #f8e8dc)", color: "#2d3633", padding: 72 }}>
      <div style={{ fontSize: 84, lineHeight: 1.1, letterSpacing: -2, display: "flex", maxWidth: 1000 }}>Counselling &amp; Well-being in Gorakhpur</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, borderTop: "2px solid #41625a", paddingTop: 28 }}><div>Mindshift</div><div style={{ color: "#5f6a66" }}>Malika Vasudeva</div></div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400" } },
  );
}
