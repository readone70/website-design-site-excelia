import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.niche}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview image shown when the site is shared on WhatsApp, LinkedIn, X, Slack…
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#ffffff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "#E3D9F7", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 30, height: 30, background: "#6A3DC5", transform: "rotate(45deg)", borderRadius: 4 }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, color: "#0f0f11" }}>{SITE.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, color: "#0f0f11", letterSpacing: -4, lineHeight: 1 }}>Websites designed</div>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1.05 }}>
            <span style={{ color: "#0f0f11" }}>to&nbsp;</span>
            <span style={{ color: "#6A3DC5" }}>perform.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#4d4d55" }}>
          <span>{SITE.niche}</span>
          <span>{new URL(SITE.url).host.replace(/^www\./, "")}</span>
        </div>
      </div>
    ),
    size
  );
}
