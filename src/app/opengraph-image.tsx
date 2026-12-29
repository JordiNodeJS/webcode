import { ImageResponse } from "next/og";

export const alt = "webcode — Hago webs para tu negocio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const stripes = ["#C8552E", "#FAF3E7", "#C8552E", "#FAF3E7", "#C8552E", "#FAF3E7", "#C8552E"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#FAF3E7",
          color: "#1E4634",
          fontFamily: "Georgia, serif"
        }}
      >
        <div style={{ display: "flex", marginBottom: 8 }}>
          {stripes.map((fill, i) => (
            <div
              key={i}
              style={{
                width: 34,
                height: 52,
                background: fill,
                border: "3px solid #1E4634",
                borderRadius: "0 0 17px 17px"
              }}
            />
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 54, fontWeight: 800, fontFamily: "Arial, sans-serif" }}>
          webcode<span style={{ color: "#C8552E" }}>.</span>
        </div>
        <div style={{ fontSize: 84, lineHeight: 1.05, marginTop: 36, maxWidth: 950 }}>
          Hago webs para tu negocio.
        </div>
        <div style={{ fontSize: 38, marginTop: 24, color: "#4C6154", fontFamily: "Arial, sans-serif" }}>
          Desde tu barrio hasta donde vendas.
        </div>
      </div>
    ),
    { ...size }
  );
}
