import { cn } from "@/lib/utils";

// Muted tones that sit with the site's charcoal slate / royal blue palette.
const TONES = [
  "bg-[#dbeafe] text-[#1e40af]",
  "bg-[#d1fae5] text-[#065f46]",
  "bg-[#e0e7ff] text-[#3730a3]",
  "bg-[#fee2e2] text-[#991b1b]",
  "bg-[#e0f2fe] text-[#075985]",
  "bg-[#f1f5f9] text-[#334155]",
];

function toneFor(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
}

/** Initial-letter avatar — no uploaded images, by design. */
export function Avatar({ username, size = "md" }: { username: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "h-8 w-8 text-sm", md: "h-10 w-10 text-base", lg: "h-16 w-16 text-2xl" };
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full font-semibold uppercase", sizes[size], toneFor(username))}
    >
      {username.charAt(0) || "?"}
    </span>
  );
}
