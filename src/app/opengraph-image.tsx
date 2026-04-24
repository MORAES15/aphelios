import { ImageResponse } from "next/og";

export const alt =
  "Aphelios Group. A privately held capital and operating group.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const VOID = "#030303";
const SIGNAL = "#F4F1E8";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: VOID,
          color: SIGNAL,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 88px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            textTransform: "uppercase",
            letterSpacing: "0.36em",
            opacity: 0.75,
          }}
        >
          <span>Aphelios Group</span>
          <span style={{ opacity: 0.6 }}>Est. MMXXVI</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 40,
          }}
        >
          <div
            style={{
              fontSize: 88,
              lineHeight: 1.02,
              letterSpacing: "-0.01em",
              fontFamily: "Georgia, 'Times New Roman', serif",
              maxWidth: 900,
            }}
          >
            At distance, direction matters.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
            }}
          >
            <div
              style={{
                width: 72,
                height: 1,
                background: SIGNAL,
                opacity: 0.4,
              }}
            />
            <span
              style={{
                fontSize: 22,
                opacity: 0.72,
                lineHeight: 1.4,
                maxWidth: 820,
              }}
            >
              A privately held capital and operating group building and backing
              enduring companies at the frontiers of human capability.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 14,
            textTransform: "uppercase",
            letterSpacing: "0.42em",
            opacity: 0.55,
          }}
        >
          <span>Origin · Distance · Direction</span>
          <span>aphelios.group</span>
        </div>
      </div>
    ),
    size,
  );
}
