import { ogImage } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Scalewrk: Tech recruiting for Las Vegas startups.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Las Vegas",
    title: "Tech recruiting for Las Vegas startups.",
  });
}
