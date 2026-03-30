import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "はすや | 弘前 居酒屋・日本酒バー";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background: "linear-gradient(135deg, #0A0A12 0%, #14141E 50%, #0A0A12 100%)",
          position: "relative",
        }}
      >
        {/* Warm glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(ellipse, rgba(139,58,58,0.2) 0%, transparent 70%)",
          }}
        />

        {/* Genre label */}
        <div
          style={{
            display: "flex",
            fontSize: 20,
            color: "#B8956A",
            letterSpacing: "0.5em",
            marginBottom: 24,
          }}
        >
          居酒屋・日本酒バー
        </div>

        {/* Shop name */}
        <div
          style={{
            display: "flex",
            fontSize: 120,
            color: "#EDE8E0",
            letterSpacing: "0.2em",
            lineHeight: 1,
            marginBottom: 32,
          }}
        >
          はすや
        </div>

        {/* Divider */}
        <div
          style={{
            display: "flex",
            width: 80,
            height: 1,
            background: "linear-gradient(90deg, transparent, #8B3A3A, transparent)",
            marginBottom: 32,
          }}
        />

        {/* Tagline */}
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "rgba(237,232,224,0.8)",
            letterSpacing: "0.3em",
          }}
        >
          一献の静寂、津軽の夜。
        </div>

        {/* Location */}
        <div
          style={{
            display: "flex",
            fontSize: 16,
            color: "rgba(184,149,106,0.5)",
            letterSpacing: "0.3em",
            marginTop: 20,
          }}
        >
          青森県弘前市上瓦ケ町
        </div>
      </div>
    ),
    { ...size }
  );
}
