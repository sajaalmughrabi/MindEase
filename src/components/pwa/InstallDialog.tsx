"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Download, EllipsisVertical, Share, SquarePlus, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { promptInstall, useInstallMode } from "./install-store";

export type InstallLabels = Dictionary["pwa"];

interface InstallDialogProps {
  open: boolean;
  onClose: () => void;
  labels: InstallLabels;
}

/**
 * Install help, in a native modal <dialog> (focus is kept inside, Esc closes, focus returns to
 * the button that opened it). Shows the browser's install button where available, otherwise
 * step-by-step instructions for iPhone/iPad or for other browsers.
 */
export function InstallDialog({ open, onClose, labels }: InstallDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const mode = useInstallMode();
  const [busy, setBusy] = useState(false);
  const t = labels.dialog;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const install = async () => {
    setBusy(true);
    try {
      await promptInstall();
    } finally {
      setBusy(false);
    }
  };

  const steps =
    mode === "ios"
      ? { title: t.iosTitle, items: t.iosSteps, icons: [Share, SquarePlus, Check], note: t.iosNote }
      : { title: t.manualTitle, items: t.manualSteps, icons: [EllipsisVertical, Download, Check], note: t.manualNote };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      // A click on the backdrop (the dialog element itself, outside the panel) closes it.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-cream p-0 text-teal shadow-lift backdrop:bg-teal-deep/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <LogoMark className="size-11 shrink-0" />
            <h2 id={titleId} className="text-xl font-semibold ltr:tracking-tight">
              {mode === "installed" ? t.installedTitle : t.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="-me-1.5 -mt-1 grid size-10 shrink-0 place-items-center rounded-full text-teal/75 transition-colors hover:bg-mint hover:text-teal"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {mode === "installed" ? (
          <p className="mt-4 leading-relaxed text-teal/85">{t.installedText}</p>
        ) : (
          <>
            <p className="mt-4 leading-relaxed text-teal/85">{t.intro}</p>

            {mode === "prompt" ? (
              <Button onClick={install} disabled={busy} className="mt-5 w-full" icon={<Download aria-hidden="true" className="size-5" />}>
                {t.install}
              </Button>
            ) : (
              <section aria-labelledby={`${titleId}-steps`} className="mt-5 rounded-2xl border border-sage/25 bg-white/80 p-4">
                <h3 id={`${titleId}-steps`} className="font-semibold">
                  {steps.title}
                </h3>
                <ol className="mt-3 space-y-3">
                  {steps.items.map((step, i) => {
                    const Icon = steps.icons[i] ?? Check;
                    return (
                      <li key={step} className="flex items-start gap-3">
                        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-mint text-sm font-semibold text-teal-deep">
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1 pt-1 text-sm leading-relaxed">{step}</span>
                        <Icon aria-hidden="true" className="mt-1.5 size-5 shrink-0 text-sage-ink" />
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-3 text-xs leading-relaxed text-sage-ink">{steps.note}</p>
              </section>
            )}
            <p className="mt-4 text-xs leading-relaxed text-sage-ink">{t.privacy}</p>
          </>
        )}
      </div>
    </dialog>
  );
}
