"use client";

import { useSyncExternalStore } from "react";
import { HeroNetwork } from "./HeroNetwork";
import { HeroMap } from "./HeroMap";
import { HeroNotifications } from "./HeroNotifications";
import { HeroBridge } from "./HeroBridge";
import { HeroBridgeClassic } from "./HeroBridgeClassic";
import { HeroTracker } from "./HeroTracker";

/*
  The picture on the right of the Home hero (between the subheading and buttons on phones).
  Options to compare:
    "network"        the S with role and stage pills (HeroNetwork.tsx)
    "map"            the US and Canada at night with glowing links (HeroMap.tsx)
    "notifications"  updates from a search sliding in (HeroNotifications.tsx)
    "bridge"         people on the left, startups on the right, matched through the S (HeroBridge.tsx)
    "bridge-classic" the first bridge design, kept to compare (HeroBridgeClassic.tsx)
    "tracker"        roles moving from plan to offer (HeroTracker.tsx)
  `defaultHeroVisual` is what everyone sees. To preview another one, add ?hero=map (or notifications,
  bridge, tracker) to the Home page address (works on the live site too).
*/
export const defaultHeroVisual: HeroVisualName = "bridge";

type HeroVisualName = "network" | "map" | "notifications" | "bridge" | "bridge-classic" | "tracker";
const names: HeroVisualName[] = ["network", "map", "notifications", "bridge", "bridge-classic", "tracker"];

// Reads ?hero= from the address. The server (and the first paint) always uses the default.
function useHeroVisual() {
  return useSyncExternalStore(
    () => () => {},
    () => {
      const asked = new URLSearchParams(window.location.search).get("hero");
      return names.includes(asked as HeroVisualName) ? (asked as HeroVisualName) : defaultHeroVisual;
    },
    () => defaultHeroVisual,
  );
}

export function HeroVisual({ phone = false, className = "" }: { phone?: boolean; className?: string }) {
  const visual = useHeroVisual();
  // The size limit passed in is for the S illustration; the other options use the full width on phones
  if (visual === "map") return <HeroMap className={phone ? "" : className} />;
  if (visual === "notifications") return <HeroNotifications className={phone ? "" : className} />;
  if (visual === "bridge") return <HeroBridge className={phone ? "" : className} />;
  if (visual === "bridge-classic") return <HeroBridgeClassic className={phone ? "" : className} />;
  if (visual === "tracker") return <HeroTracker className={phone ? "" : className} />;
  return <HeroNetwork phone={phone} className={className} />;
}
