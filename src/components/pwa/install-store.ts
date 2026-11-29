import { useSyncExternalStore } from "react";

/**
 * Shared install state for the install banner and the footer "Install the app" button.
 *
 * - "prompt": the browser offered installation (beforeinstallprompt: Chrome, Edge, Samsung
 *   Internet on Android and desktop). Our button opens the browser's own install dialog.
 * - "ios": iPhone/iPad, where installing is done by hand with Share › Add to Home Screen.
 * - "installed": running as the installed app, or installed during this visit.
 * - "manual": anything else (e.g. Firefox, or Chrome before it offers installation): we show
 *   general instructions only.
 * - "unknown": server render and first client render, before the browser has been checked.
 */
export type InstallMode = "unknown" | "prompt" | "ios" | "installed" | "manual";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/** localStorage key: when the visitor last dismissed the install suggestion (ms timestamp). */
const DISMISS_KEY = "mindease:install-dismissed";
/** A dismissed suggestion stays hidden this long. The footer button always stays available. */
const DISMISS_FOR_MS = 30 * 24 * 60 * 60 * 1000;

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let installedThisVisit = false;
let mode: InstallMode = "unknown";
const listeners = new Set<() => void>();

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.matchMedia("(display-mode: minimal-ui)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIos() {
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac; touch support gives it away.
  return /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
}

function computeMode(): InstallMode {
  if (installedThisVisit || isStandalone()) return "installed";
  if (deferredPrompt) return "prompt";
  if (isIos()) return "ios";
  return "manual";
}

function update() {
  const next = computeMode();
  if (next === mode) return;
  mode = next;
  listeners.forEach((listener) => listener());
}

/** Global set by the inline capture script in the locale layout (see INSTALL_CAPTURE_SCRIPT). */
type CaptureWindow = Window & { __mindeaseInstallPrompt?: BeforeInstallPromptEvent };

if (typeof window !== "undefined") {
  // The browser may offer installation before this module loads; the inline script kept it.
  deferredPrompt = (window as CaptureWindow).__mindeaseInstallPrompt ?? null;
  window.addEventListener("beforeinstallprompt", (event) => {
    // Keep the browser's own mini-infobar away; MindEase shows a calmer suggestion instead.
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    update();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    delete (window as CaptureWindow).__mindeaseInstallPrompt;
    installedThisVisit = true;
    update();
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  update();
  const standalone = window.matchMedia("(display-mode: standalone)");
  standalone.addEventListener("change", update);
  return () => {
    listeners.delete(listener);
    standalone.removeEventListener("change", update);
  };
}

export function useInstallMode(): InstallMode {
  return useSyncExternalStore(
    subscribe,
    () => mode,
    () => "unknown",
  );
}

/** Opens the browser's install dialog. Resolves to true if the visitor installed. */
export async function promptInstall(): Promise<boolean> {
  const event = deferredPrompt;
  if (!event) return false;
  // A prompt event can only be used once.
  deferredPrompt = null;
  delete (window as CaptureWindow).__mindeaseInstallPrompt;
  await event.prompt();
  const { outcome } = await event.userChoice;
  if (outcome === "accepted") installedThisVisit = true;
  update();
  return outcome === "accepted";
}

export function wasDismissedRecently(): boolean {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < DISMISS_FOR_MS;
  } catch {
    // Storage blocked: never nag, so treat it as dismissed.
    return true;
  }
}

export function rememberDismissal() {
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
  } catch {
    // Storage blocked: the suggestion simply hides for this page view.
  }
}
