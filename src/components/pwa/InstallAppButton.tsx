"use client";

import { useState } from "react";
import { Smartphone } from "lucide-react";
import { InstallDialog, type InstallLabels } from "./InstallDialog";
import { useInstallMode } from "./install-store";

/** Always-available entry point (in the footer) to install help, even after the banner was dismissed. */
export function InstallAppButton({ labels }: { labels: InstallLabels }) {
  const mode = useInstallMode();
  const [open, setOpen] = useState(false);

  // Inside the installed app there is nothing to install. (Stay mounted while the dialog is open,
  // so it can confirm a successful install.)
  if (mode === "installed" && !open) return null;

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 py-1 text-cream/75 transition-colors duration-200 hover:text-cream focus-visible:outline-cream"
      >
        <Smartphone aria-hidden="true" className="size-4" />
        {labels.footerButton}
      </button>
      <InstallDialog open={open} onClose={() => setOpen(false)} labels={labels} />
    </li>
  );
}
