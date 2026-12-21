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
    <div tabIndex={0} role="region" aria-label={label} className={cn("relative max-w-full min-w-0 overflow-x-auto", className)}>
      {children}
    </div>
  );
}
