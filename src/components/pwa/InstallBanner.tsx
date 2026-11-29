"use client";

import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Share } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { InstallDialog, type InstallLabels } from "./InstallDialog";
import { promptInstall, rememberDismissal, useInstallMode, wasDismissedRecently } from "./install-store";

/**
 * Pages where the suggestion stays away: it must never cover a way to get help (Home's SOS card,
 * SOS Relief, Safe Referral's call buttons) or interrupt the Stress Check.
 */
const QUIET_PATHS = /^\/(en|ar)(\/(sos|stress-check|referral)(\/.*)?)?$/;
/** Wait a moment so the suggestion never competes with the page as it opens. */
const SHOW_AFTER_MS = 4000;

/**
 * A small, dismissible install suggestion. Shown only where installing is possible (the browser
 * offered it, or iPhone/iPad), never inside the installed app, never on the pages listed above,
 * and not again for 30 days once dismissed. The footer button stays available regardless.
 */
export function InstallBanner({ labels }: { labels: InstallLabels }) {
  const mode = useInstallMode();
  const pathname = usePathname();
  const titleId = useId();
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const t = labels.banner;

  const eligible = (mode === "prompt" || mode === "ios") && !QUIET_PATHS.test(pathname);

  useEffect(() => {
    if (!eligible || ready) return;
    const timer = window.setTimeout(() => setReady(!wasDismissedRecently()), SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [eligible, ready]);

  const dismiss = () => {
    rememberDismissal();
    setHidden(true);
  };

  const install = async () => {
    if (mode === "ios") {
      setDialogOpen(true);
      return;
    }
    const accepted = await promptInstall();
    // Declining the browser's own dialog counts as "not now".
    if (!accepted) rememberDismissal();
    setHidden(true);
  };

  const visible = eligible && ready && !hidden;

  return (
    <>
      {visible && (
        <aside
          aria-labelledby={titleId}
          className="print-hidden fixed inset-x-3 bottom-[calc(6rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md animate-fade-up rounded-3xl border border-sage/30 bg-white/95 p-4 shadow-lift backdrop-blur-md lg:inset-x-auto lg:end-6 lg:bottom-6 lg:w-96"
        >
          <div className="flex items-start gap-3">
            <LogoMark className="size-11 shrink-0" />
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="font-semibold text-teal">
                {t.title}
              </h2>
              <p className="mt-0.5 text-sm leading-relaxed text-teal/80">{t.text}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={install}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-teal px-4 text-sm font-semibold text-cream shadow-soft transition-colors hover:bg-teal-deep active:scale-[0.98]"
                >
                  {mode === "ios" ? <Share aria-hidden="true" className="size-4" /> : <Download aria-hidden="true" className="size-4" />}
                  {mode === "ios" ? t.howTo : t.install}
                </button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold text-teal/80 transition-colors hover:bg-mint hover:text-teal"
                >
                  {t.dismiss}
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}
      <InstallDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          // Having read the iPhone steps, the visitor does not need the suggestion again.
          dismiss();
        }}
        labels={labels}
      />
    </>
  );
}
