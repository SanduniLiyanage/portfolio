"use client";

import { useEffect } from "react";

/** Registers the service worker in production builds, so the site keeps working offline. */
export function OfflineSupport() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Without it the site still works; it just needs the network.
    });
  }, []);
  return null;
}
