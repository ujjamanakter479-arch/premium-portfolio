import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#0a0a0f",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(110,91,255,0.55), transparent 55%), radial-gradient(circle at 75% 70%, rgba(51,230,180,0.35), transparent 55%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6E5BFF, #33E6B4)",
            color: "#0a0a0f",
            fontSize: 44,
            fontWeight: 700,
            marginBottom: 36,
          }}
        >
          A
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 600,
            color: "#f4f4f7",
            letterSpacing: "-0.02em",
            textAlign: "center",
            padding: "0 80px",
          }}
        >
          {SITE.name}
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 28,
            color: "#9a9aa5",
            textAlign: "center",
            padding: "0 120px",
          }}
        >
          Product Engineer &amp; Designer
        </div>
      </div>
    ),
    { ...size }
  );
}
