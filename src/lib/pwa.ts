/**
 * Zwits PWA registration wrapper — the ONLY place a service worker is registered.
 *
 * The worker must never run in dev, in an iframe, or in a Lovable preview host,
 * where a cached app shell would serve stale HTML. In any refused context we
 * actively unregister a previously installed /sw.js so nobody gets stuck.
 */
import { shouldRegisterOfflineSupport } from './pwa-entry-policy';

const SW_URL = "/sw.js";

function isRefusedContext(): boolean {
  if (typeof window === "undefined") return true;
  if (!import.meta.env.PROD) return true;
  if (window.self !== window.top) return true;
  // Capacitor Android/iOS shells must never cache the app shell — the native
  // WebView loads the live site and a worker would serve stale HTML there.
  if ((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor
    ?.isNativePlatform?.()) return true;


  const host = window.location.hostname;
  if (host.startsWith("id-preview--") || host.startsWith("preview--")) return true;
  if (host === "lovableproject.com" || host.endsWith(".lovableproject.com")) return true;
  if (host === "lovableproject-dev.com" || host.endsWith(".lovableproject-dev.com")) return true;
  if (host === "beta.lovable.dev" || host.endsWith(".beta.lovable.dev")) return true;
  if (new URLSearchParams(window.location.search).has("sw")) {
    if (new URLSearchParams(window.location.search).get("sw") === "off") return true;
  }
  return false;
}

async function unregisterAppWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  const regs = await navigator.serviceWorker.getRegistrations();
  await Promise.allSettled(
    regs
      .filter((r) => (r.active?.scriptURL ?? r.installing?.scriptURL ?? "").endsWith(SW_URL))
      .map((r) => r.unregister()),
  );
}

export function registerZwitsPwa() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  if (isRefusedContext()) {
    void unregisterAppWorker();
    return;
  }
  // Existing workers remain intact. A new visitor only registers after choosing
  // an actual experience, avoiding background fonts, icons and map styles here.
  if (!shouldRegisterOfflineSupport(window.location.pathname)) return;
  void navigator.serviceWorker.register(SW_URL, { scope: "/" }).catch(() => {
    /* offline support is best-effort; the app works fine without it */
  });
}
