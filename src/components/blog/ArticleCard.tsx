import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { Article } from "@/types";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "featured";
}

export function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  const isFeatured = variant === "featured";

  return (
    <article
      className={cn(
        "card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-theme-border bg-theme-surface hover:border-brand-primary/50",
        isFeatured && "lg:grid lg:grid-cols-12"
      )}
    >
      <Link
        href={`/blog/${article.slug}/`}
        className={cn(
          "relative block overflow-hidden bg-theme-soft",
          isFeatured
            ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
            : "aspect-[16/10] w-full"
        )}
      >
        <Image
          src={article.image.url}
          alt={article.image.alt}
          fill
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          }
          className={cn(
            "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]",
            article.image.focusTop ? "object-top" : "object-center"
          )}
        />
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-5 sm:p-6",
          isFeatured && "lg:col-span-6 lg:p-8"
        )}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <Link
              href={`/category/${article.categorySlug}/`}
              className="rounded-[3px] bg-theme-soft px-2.5 py-1 font-[family-name:var(--font-poppins)] font-semibold text-theme-heading transition-colors hover:bg-brand-primary hover:text-white"
            >
              {article.categoryLabel}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-theme-muted">
              <Calendar className="h-3.5 w-3.5 text-accent-icon" aria-hidden="true" />
              {article.eventDateLabel}
            </span>
          </div>

          <h3
            className={cn(
              "font-[family-name:var(--font-poppins)] font-semibold leading-snug text-theme-heading",
              isFeatured ? "text-xl sm:text-2xl" : "text-lg"
            )}
          >
            <Link
              href={`/blog/${article.slug}/`}
              className="transition-colors hover:text-link-accent"
            >
              {article.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-theme-muted">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-5 border-t border-theme-border pt-4">
          <Link
            href={`/blog/${article.slug}/`}
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors group-hover:text-link-accent"
          >
            Read Story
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
