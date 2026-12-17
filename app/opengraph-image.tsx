import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Quindart — Software Engineer portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "#0a0a0a",
        color: "#fafafa",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          letterSpacing: 4,
          color: "#a3a3a3",
        }}
      >
        <span>QUINDART</span>
        <span>PORTFOLIO</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          From lines of code
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: -4,
            lineHeight: 1.05,
            color: "#737373",
          }}
        >
          to a lasting mark.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 28,
          borderTop: "1px solid #262626",
          paddingTop: 32,
        }}
      >
        <span>Le Minh Quang — Software Engineer</span>
        <span style={{ color: "#a3a3a3" }}>React · Next.js · Node.js</span>
      </div>
    </div>,
    size,
  );
}
