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
            "mb-2.5 flex items-center gap-2.5",
            isCentered && "justify-center"
          )}
        >
          <span
            className="inline-block h-[2px] w-7 bg-[#A8B99A]"
            aria-hidden="true"
          />
          <span
            className={cn(
              "font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em]",
              isDark ? "text-[#A8B99A]" : "text-[#244B35]"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={cn(
          "heading-section",
          isDark ? "text-white" : "text-[#244B35]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-base leading-relaxed md:text-[1.05rem]",
            isDark
              ? "text-white/80"
              : tone === "approach"
                ? "text-[#343A32]"
                : "text-[#737B70]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
