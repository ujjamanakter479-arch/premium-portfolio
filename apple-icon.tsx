import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0f",
        }}
      >
        <div
          style={{
            width: "70%",
            height: "70%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6E5BFF, #33E6B4)",
            color: "#0a0a0f",
            fontSize: 92,
            fontWeight: 700,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          A
        </div>
      </div>
    ),
    { ...size }
  );
}
