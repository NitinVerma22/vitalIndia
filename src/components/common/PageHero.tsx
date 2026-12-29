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
      ? "bg-theme-soft"
      : tone === "surface"
        ? "bg-theme-surface"
        : "bg-theme-bg";

  return (
    <section className={`border-b border-theme-border ${bgClass} py-12 md:py-16`}>
      <div className="container-editorial">
        <Breadcrumbs items={breadcrumbs} />
        <div
          className={
            image
              ? "grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              : "max-w-3xl"
          }
        >
          <div className={image ? "lg:col-span-7" : undefined}>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-7 bg-accent-rule" aria-hidden="true" />
              <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-theme-heading">
                {eyebrow}
              </span>
            </div>
            <h1 className="heading-page text-theme-heading">{title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-theme-text md:text-[1.0625rem]">
              {description}
            </p>
          </div>

          {image && (
            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-md border border-theme-border bg-theme-surface">
                <div
                  className={
                    image.orientation === "portrait"
                      ? "relative aspect-[4/5] w-full"
                      : "relative aspect-[16/10] w-full"
                  }
                >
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
                  <figcaption className="border-t border-theme-border bg-theme-surface px-4 py-2.5 text-xs text-theme-muted">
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
