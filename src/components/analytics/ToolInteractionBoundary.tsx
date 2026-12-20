"use client";

import { useRef } from "react";
import { trackEvent } from "@/lib/analytics/track";

/** Fires tool_interaction once, on the first click or key press inside a tool. */
export function ToolInteractionBoundary({
  toolName,
  action,
  children,
}: {
  toolName: string;
  action: string;
  children: React.ReactNode;
}) {
  const sent = useRef(false);
  const fire = () => {
    if (sent.current) return;
    sent.current = true;
    trackEvent("tool_interaction", { tool_name: toolName, action });
  };
  return (
    <div onPointerDownCapture={fire} onKeyDownCapture={fire}>
      {children}
    </div>
  );
}
