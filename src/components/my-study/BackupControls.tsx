"use client";

import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { clearStudyData, exportStudyData, importStudyData } from "@/lib/my-study/store";

/** Download / restore / clear the progress kept in this browser. */
export function BackupControls() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  function download() {
    const blob = new Blob([exportStudyData()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `simplycpa-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Backup downloaded. Keep the file somewhere safe, or open it on another device with Restore.");
  }

  async function restore(file: File) {
    const added = importStudyData(await file.text());
    setMessage(
      added === null
        ? "That file isn't a SimplyCPA backup."
        : `Backup restored and combined with this browser's progress${added > 0 ? ` (${added} answers added)` : ""}.`,
    );
  }

  return (
    <section aria-labelledby="backup" className="mt-14 rounded-xl border border-ink-950/10 bg-paper-100/60 p-5">
      <h2 id="backup" className="font-display text-lg font-medium text-ink-950">Your data stays in this browser</h2>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-400">
        There&apos;s no account. Your progress is saved on this device only, and clearing your browser data deletes it.
        Download a backup now and then, and restore it to carry on from another device or browser.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={download}>
          <Download className="size-4" /> Download backup
        </Button>
        <Button size="sm" variant="outline" onClick={() => fileRef.current?.click()}>
          <Upload className="size-4" /> Restore from backup
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) restore(f);
            e.target.value = "";
          }}
        />
        {confirmClear ? (
          <span className="flex items-center gap-2 text-sm">
            <span className="text-ink-800">Delete all progress in this browser?</span>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                clearStudyData();
                setConfirmClear(false);
                setMessage("Progress cleared from this browser.");
              }}
            >
              Yes, delete
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setConfirmClear(false)}>
              Cancel
            </Button>
          </span>
        ) : (
          <Button size="sm" variant="ghost" onClick={() => setConfirmClear(true)}>
            Clear progress
          </Button>
        )}
      </div>
      {message && (
        <p className="mt-3 text-sm text-ink-800" role="status">
          {message}
        </p>
      )}
    </section>
  );
}
