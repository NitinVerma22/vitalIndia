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
        "card-interactive group flex h-full flex-col overflow-hidden rounded-md border border-[#E4E5DA] bg-white hover:border-[#244B35]/50",
        featured && "xl:grid xl:grid-cols-12"
      )}
    >
      <Link
        href={`/category/${programme.slug}/`}
        className={cn(
          "relative block overflow-hidden bg-[#E6EBD9]",
          featured
            ? "aspect-[4/3] w-full xl:col-span-5 xl:aspect-auto xl:h-full xl:min-h-[250px]"
            : "aspect-[4/3] w-full"
        )}
      >
        <Image
          src={image.url}
          alt={image.alt}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 25vw"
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
          "flex flex-1 flex-col justify-between p-5",
          featured && "xl:col-span-7 xl:p-6"
        )}
      >
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span
              className="inline-block h-1.5 w-4 rounded-full bg-[#A8B99A] transition-all duration-300 group-hover:w-6"
              aria-hidden="true"
            />
            <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.13em] text-[#737B70]">
              {programme.eyebrow}
            </span>
          </div>
          <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#244B35] sm:text-xl">
            <Link
              href={`/category/${programme.slug}/`}
              className="transition-colors hover:text-[#1A3827]"
            >
              {programme.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
            {programme.tagline}
          </p>
        </div>

        <div className="mt-4 border-t border-[#E4E5DA] pt-3.5">
          <Link
            href={`/category/${programme.slug}/`}
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#244B35] transition-colors group-hover:text-[#1A3827]"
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
