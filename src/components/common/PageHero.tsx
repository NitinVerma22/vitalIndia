import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/common/Breadcrumbs";
import type { ImageAsset } from "@/types";

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  image?: ImageAsset;
  tone?: "primary" | "soft" | "surface";
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  image,
  tone = "primary",
}: PageHeroProps) {
  const bgClass =
    tone === "soft"
      ? "bg-[#E6EBD9]"
      : tone === "surface"
        ? "bg-white"
        : "bg-[#F7F4E9]";

  return (
    <section className={`border-b border-[#E4E5DA] ${bgClass} py-8 sm:py-10 md:py-12`}>
      <div className="container-editorial">
        <Breadcrumbs items={breadcrumbs} />
        <div
          className={
            image
              ? "grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10"
              : "max-w-3xl"
          }
        >
          <div className={image ? "lg:col-span-7" : undefined}>
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-7 bg-[#A8B99A]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#244B35]">
                {eyebrow}
              </span>
            </div>
            <h1 className="heading-page text-[#244B35]">{title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#343A32] md:text-[1.05rem]">
              {description}
            </p>
          </div>

          {image && (
            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-md border border-[#E4E5DA] bg-white">
                {/* Uniform 16:10 hero frame across every page for consistent height */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6EBD9]">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className={`object-cover ${
                      image.focusTop ? "object-top" : "object-center"
                    }`}
                  />
                </div>
                {image.caption && (
                  <figcaption className="border-t border-[#E4E5DA] bg-white px-4 py-2.5 text-xs text-[#737B70]">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
