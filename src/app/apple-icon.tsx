import { ImageResponse } from "next/og";
import { markDataUri } from "@/lib/brand";

export const dynamic = "force-static";

// Home-screen icon for iPhone/iPad
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "white" }}>
        <img src={markDataUri(110)} height={110} width={77} alt="" />
      </div>
    ),
    size,
  );
}
