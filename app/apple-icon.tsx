import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iPhone/iPad (they ignore SVG favicons).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#E3D9F7" }}>
        <div style={{ width: 80, height: 80, background: "#6A3DC5", transform: "rotate(45deg)", borderRadius: 10 }} />
      </div>
    ),
    size
  );
}
