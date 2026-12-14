import { ImageResponse } from "next/og";

export const alt = "Margin: pay for your projects, not your clients";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Pin({ n, bg, fg, x, y }: { n: number; bg: string; fg: string; x: number; y: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 52,
        height: 52,
        borderRadius: "50% 50% 50% 0",
        background: bg,
        color: fg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 26,
        fontWeight: 700,
      }}
    >
      {n}
    </div>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4f5f7", color: "#1a1d2e" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "72px 64px", position: "relative" }}>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1.5 }}>margin</div>
          <div
            style={{
              marginTop: 90,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: -4,
              maxWidth: 760,
            }}
          >
            Pay for projects, not clients.
          </div>
          <Pin n={1} bg="#3b3fe4" fg="#fff" x={500} y={185} />
          <Pin n={2} bg="#f5c542" fg="#1a1d2e" x={790} y={285} />
        </div>
        <div
          style={{
            width: 300,
            borderLeft: "2px solid #d9dce3",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 32,
            gap: 16,
            fontSize: 22,
            color: "#4a4f66",
          }}
        >
          <div style={{ display: "flex" }}>Websites</div>
          <div style={{ display: "flex" }}>Web apps</div>
          <div style={{ display: "flex" }}>App screenshots</div>
          <div style={{ display: "flex" }}>Images</div>
          <div style={{ display: "flex" }}>PDFs</div>
        </div>
      </div>
    ),
    size,
  );
}
