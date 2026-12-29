import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProgrammeCategory } from "@/types";
import { cn } from "@/lib/utils";

interface ProgrammeCardProps {
  programme: ProgrammeCategory;
  featured?: boolean;
}

export function ProgrammeCard({ programme, featured = false }: ProgrammeCardProps) {
  const image = programme.cardImage;

  return (
    <article
      className={cn(
        "card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-theme-border bg-theme-surface hover:border-brand-primary/50",
        featured && "md:grid md:grid-cols-12 lg:flex lg:flex-col xl:grid xl:grid-cols-12"
      )}
    >
      <Link
        href={`/category/${programme.slug}/`}
        className={cn(
          "relative block overflow-hidden bg-theme-soft",
          featured
            ? "aspect-[4/3] md:col-span-6 md:aspect-auto md:min-h-[260px] lg:aspect-[4/3] lg:min-h-0 xl:col-span-6 xl:aspect-auto xl:min-h-[280px]"
            : "aspect-[4/3] w-full"
        )}
      >
        <Image
          src={image.url}
          alt={image.alt}
          fill
          sizes={
            featured
              ? "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          }
          className={cn(
            "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]",
            image.focusTop ? "object-top" : "object-center"
          )}
        />
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-5 sm:p-6",
          featured && "md:col-span-6 md:p-7 lg:p-6 xl:col-span-6 xl:p-7"
        )}
      >
        <div>
          <div className="mb-2.5 flex items-center gap-2">
            <span className="inline-block h-1.5 w-4 rounded-full bg-brand-secondary transition-all duration-300 group-hover:w-6" aria-hidden="true" />
            <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.13em] text-theme-muted">
              {programme.eyebrow}
            </span>
          </div>
          <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-theme-heading sm:text-xl">
            <Link
              href={`/category/${programme.slug}/`}
              className="transition-colors hover:text-link-accent"
            >
              {programme.title}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-theme-muted">
            {programme.tagline}
          </p>
        </div>

        <div className="mt-5 border-t border-theme-border pt-4">
          <Link
            href={`/category/${programme.slug}/`}
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors group-hover:text-link-accent"
          >
            Explore Programme
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
