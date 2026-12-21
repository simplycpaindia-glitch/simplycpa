import { cn } from "@/lib/utils";

/** Horizontally scrollable table region that keyboard users can focus and arrow through. */
export function TableScroll({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="mb-2 text-xs text-ink-400 sm:hidden">Swipe sideways to see every column.</p>
      <div tabIndex={0} role="region" aria-label={label} className="relative max-w-full min-w-0 overflow-x-auto">
        {children}
      </div>
    </div>
  );
}
