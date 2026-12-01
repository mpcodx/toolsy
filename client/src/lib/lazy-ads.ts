/**
 * Google AdSense helpers.
 * The primary AdSense script is loaded asynchronously in index.html <head>
 * for site verification and Auto Ads. This module provides safe helpers for
 * optional manual ad slots without duplicating the <head> script tag.
 */

export const ADSENSE_CLIENT_ID = "ca-pub-4412692797128393";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function initializeAdSenseLazy() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  // The AdSense script is already included in <head> in index.html.
  // Only inject as a fallback if it was stripped in a custom environment.
  const existingScript = document.querySelector('script[src*="adsbygoogle.js"]');
  if (existingScript) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
  script.crossOrigin = "anonymous";
  script.setAttribute("data-toolsy-ads", "fallback");
  document.head.appendChild(script);
}

export function pushAdSenseSlot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
    return true;
  } catch {
    return false;
  }
}
