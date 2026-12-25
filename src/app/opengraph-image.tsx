import { ImageResponse } from "next/og";

export const alt = "Shivam Mishra, full-stack and AI developer";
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
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, letterSpacing: -2 }}>Shivam Mishra</div>
          <div style={{ fontSize: 40, color: "#a1a1aa", marginTop: 16 }}>
            Full-stack developer building AI products
          </div>
        </div>
        <div style={{ fontSize: 32, color: "#38bdf8" }}>shivamport.online</div>
      </div>
    ),
    size,
  );
}
