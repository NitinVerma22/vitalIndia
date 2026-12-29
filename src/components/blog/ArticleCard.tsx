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
        "card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-[#E4E5DA] bg-white hover:border-[#244B35]/50",
        isFeatured && "lg:grid lg:grid-cols-12"
      )}
    >
      <Link
        href={`/blog/${article.slug}/`}
        className={cn(
          "relative block overflow-hidden bg-[#E6EBD9]",
          isFeatured
            ? "aspect-[16/10] w-full lg:col-span-6 lg:aspect-auto lg:min-h-[300px]"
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
          "flex flex-1 flex-col justify-between p-5",
          isFeatured && "lg:col-span-6 lg:p-7"
        )}
      >
        <div>
          <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <Link
              href={`/category/${article.categorySlug}/`}
              className="rounded-[3px] bg-[#E6EBD9] px-2.5 py-1 font-[family-name:var(--font-poppins)] font-semibold text-[#244B35] transition-colors hover:bg-[#244B35] hover:text-white"
            >
              {article.categoryLabel}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[#737B70]">
              <Calendar className="h-3.5 w-3.5 text-[#244B35]" aria-hidden="true" />
              {article.eventDateLabel}
            </span>
          </div>

          <h3
            className={cn(
              "font-[family-name:var(--font-poppins)] font-semibold leading-snug text-[#244B35]",
              isFeatured ? "text-xl sm:text-2xl" : "text-lg"
            )}
          >
            <Link
              href={`/blog/${article.slug}/`}
              className="transition-colors hover:text-[#1A3827]"
            >
              {article.title}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-4 border-t border-[#E4E5DA] pt-3.5">
          <Link
            href={`/blog/${article.slug}/`}
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#244B35] transition-colors group-hover:text-[#1A3827]"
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
