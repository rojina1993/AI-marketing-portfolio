import { ImageResponse } from "next/og";
import { site } from "@/lib/constants";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          color: "white",
          background: "linear-gradient(135deg, #111827 0%, #1E3A8A 55%, #7C3AED 100%)",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 700, color: "#BFDBFE" }}>{`${site.name}`}</div>
        <div style={{ marginTop: 28, maxWidth: 900, fontSize: 76, fontWeight: 800, lineHeight: 1.02 }}>
          AI-Powered Marketing for Faster Business Growth
        </div>
        <div style={{ marginTop: 30, fontSize: 30, color: "#E0E7FF" }}>{`${site.person} | ${site.role}`}</div>
      </div>
    ),
    size,
  );
}
