"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";

const noop = () => () => {};
const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

/**
 * Reads the notes aloud with the browser's own voice (Web Speech API): free, nothing
 * leaves the device. Hidden where the browser has no speech support.
 */
export function ListenButton({ targetId }: { targetId: string }) {
  const supported = useSyncExternalStore(noop, canSpeak, () => false);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  useEffect(() => () => {
    if (canSpeak()) window.speechSynthesis.cancel();
  }, []);

  if (!supported) return null;

  function start() {
    const el = document.getElementById(targetId);
    if (!el) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    // Speak block by block: long single utterances get cut off in some browsers.
    const blocks = Array.from(el.querySelectorAll("h2, h3, h4, p, li, td"))
      .map((n) => n.textContent?.replace(/\s+/g, " ").trim() ?? "")
      .filter(Boolean);
    const voice = synth.getVoices().find((v) => v.lang === "en-US") ?? synth.getVoices().find((v) => v.lang.startsWith("en"));
    blocks.forEach((text, i) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      if (voice) u.voice = voice;
      if (i === blocks.length - 1) u.onend = () => setState("idle");
      synth.speak(u);
    });
    setState("playing");
  }

  const btn = "flex h-8 items-center gap-1.5 rounded-md border border-ink-950/15 px-2.5 text-sm font-medium text-ink-800 hover:border-ink-950/40";
  if (state === "idle") {
    return (
      <button type="button" className={btn} onClick={start}>
        <Volume2 className="size-4" aria-hidden /> Listen
      </button>
    );
  }
  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Read aloud">
      <button
        type="button"
        className={btn}
        onClick={() => {
          if (state === "playing") {
            window.speechSynthesis.pause();
            setState("paused");
          } else {
            window.speechSynthesis.resume();
            setState("playing");
          }
        }}
      >
        {state === "playing" ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        {state === "playing" ? "Pause" : "Resume"}
      </button>
      <button
        type="button"
        aria-label="Stop reading"
        className={btn}
        onClick={() => {
          window.speechSynthesis.cancel();
          setState("idle");
        }}
      >
        <Square className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
