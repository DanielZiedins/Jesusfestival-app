import { ImageResponse } from "next/og";

export const alt = "The Advent Calendar: 25 days of Bible readings to Christmas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const rings = [90, 160, 230, 300];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          color: "white",
          backgroundImage:
            "radial-gradient(circle at 50% 30%, rgba(247,201,72,.38), transparent 42%), radial-gradient(circle at 8% 100%, rgba(147,51,234,.45), transparent 45%), linear-gradient(150deg,#0b0616,#3b0f6b 55%,#6b4210)",
        }}
      >
        {rings.map((r) => (
          <div
            key={r}
            style={{
              position: "absolute",
              left: 600 - r,
              top: 230 - r,
              width: r * 2,
              height: r * 2,
              borderRadius: 9999,
              border: "1.5px solid rgba(255,210,122,.22)",
              display: "flex",
            }}
          />
        ))}
        <div style={{ display: "flex", fontSize: 120, marginTop: -40 }}>⭐</div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 22, fontWeight: 900, letterSpacing: 6, color: "#FFD27A", textTransform: "uppercase" }}>
          December 1 → Christmas morning
        </div>
        <div style={{ display: "flex", marginTop: 14, fontSize: 76, fontWeight: 900, letterSpacing: -2 }}>The Advent Calendar</div>
        <div style={{ display: "flex", marginTop: 12, fontSize: 28, color: "rgba(255,255,255,.8)" }}>
          25 doors · five minutes a day · Genesis to Bethlehem
        </div>
        <div style={{ position: "absolute", bottom: 40, display: "flex", fontSize: 18, fontWeight: 800, letterSpacing: 2, color: "rgba(255,255,255,.6)" }}>
          JESUSFESTIVAL.APP/ADVENT
        </div>
      </div>
    ),
    size,
  );
}
