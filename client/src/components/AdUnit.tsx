import { ADSENSE_CLIENT_ID, pushAdSenseSlot } from "@/lib/lazy-ads";
import { useEffect, useRef } from "react";

interface AdUnitProps {
  /**
   * Numeric AdSense ad unit slot ID from your AdSense dashboard (e.g. "1234567890").
   * When omitted or empty, nothing is rendered so no empty ad boxes or placeholders
   * appear on the site before approval or when relying on AdSense Auto Ads.
   */
  slot?: string;
  format?: "auto" | "horizontal" | "rectangle" | "vertical";
  responsive?: boolean;
  className?: string;
}

export default function AdUnit({
  slot,
  format = "auto",
  responsive = true,
  className = "",
}: AdUnitProps) {
  const pushedRef = useRef(false);
  const trimmedSlot = slot?.trim();

  useEffect(() => {
    if (!trimmedSlot || pushedRef.current) {
      return;
    }

    pushedRef.current = pushAdSenseSlot();
  }, [trimmedSlot]);

  if (!trimmedSlot) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 rounded-2xl border border-border/60 bg-card/40 p-3 text-center ${className}`.trim()}
    >
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block min-h-[90px] w-full overflow-hidden"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={trimmedSlot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </aside>
  );
}
