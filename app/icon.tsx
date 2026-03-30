import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A12",
          borderRadius: "6px",
        }}
      >
        <div
          style={{
            fontSize: 20,
            color: "#8B3A3A",
            display: "flex",
          }}
        >
          蓮
        </div>
      </div>
    ),
    { ...size }
  );
}
