import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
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
          backgroundColor: "#0D0D0D",
          borderRadius: "36px",
          border: "4px solid #262626",
          gap: "14px",
        }}
      >
        <div
          style={{
            width: "16px",
            height: "96px",
            borderRadius: "4px",
            backgroundColor: "#E10600",
          }}
        />
        <div
          style={{
            fontSize: "96px",
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1,
            fontFamily: "sans-serif",
          }}
        >
          R
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
