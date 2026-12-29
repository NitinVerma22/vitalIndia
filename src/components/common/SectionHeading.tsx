import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark" | "approach";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isApproach = tone === "approach";
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 flex items-center gap-2.5",
            isCentered && "justify-center"
          )}
        >
          <span
            className="inline-block h-[2px] w-7 bg-[var(--accent-rule)]"
            aria-hidden="true"
          />
          <span
            className={cn(
              "font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em]",
              isDark
                ? "text-brand-secondary"
                : isApproach
                  ? "text-[var(--text-approach-heading)]"
                  : "text-theme-heading"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={cn(
          "heading-section",
          isDark
            ? "text-white"
            : isApproach
              ? "text-[var(--text-approach-heading)]"
              : "text-theme-heading"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3.5 text-base leading-relaxed md:text-[1.0625rem]",
            isDark
              ? "text-white/80"
              : isApproach
                ? "text-[var(--text-approach-body)]"
                : "text-theme-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
