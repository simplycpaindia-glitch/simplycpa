import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  as: As = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  return (
    <As className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </As>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** Use "h1" when this is the page's main title (each page needs exactly one h1). */
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
          {eyebrow}
        </p>
      )}
      <Heading className="font-display text-3xl font-medium tracking-tight text-ink-950 text-balance sm:text-4xl">
        {title}
      </Heading>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-400 text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
