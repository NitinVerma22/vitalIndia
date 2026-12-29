import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VERIFIED_IMAGES } from "@/data/site";

export function HeroSection() {
  const mainPhoto = VERIFIED_IMAGES.republicDay;
  const secondaryPhoto = VERIFIED_IMAGES.parentCounseling;

  return (
    <section className="border-b border-theme-border bg-theme-hero py-10 transition-colors sm:py-16 lg:py-20">
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column — visible immediately at SSR for instant LCP */}
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-theme-border bg-theme-surface px-3.5 py-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-brand-secondary" aria-hidden="true" />
              <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-theme-heading">
                A COMMUNITY-DRIVEN MISSION
              </span>
            </div>

            <h1 className="heading-hero text-theme-heading">
              Building Stronger Communities. Creating Opportunities for Every Life.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-theme-text sm:mt-5 sm:text-[1.0625rem]">
              Vital India Trust works alongside underserved communities to expand access to
              education, healthcare and economic opportunities. Through community programmes,
              local partnerships and practical support, we aim to help individuals and
              families build a more secure and dignified future.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/causes/"
                className="btn-primary-cta group inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold sm:w-auto"
              >
                Explore Our Work
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/donate/"
                className="btn-secondary-cta inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold sm:w-auto"
              >
                Support Our Mission
              </Link>
            </div>

            <p className="mt-7 border-t border-theme-border pt-5 text-xs font-medium tracking-wide text-theme-muted">
              “Donate And Help Us to Uplift the Underprivileged in India” — Vital India Trust
            </p>
          </div>

          {/* Asymmetrical Documentary Photography Composition */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Subtle organic sage offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-28 w-28 rounded-tr-xl border-r-2 border-t-2 border-brand-secondary sm:block"
              />

              <figure className="group relative overflow-hidden rounded-md border border-theme-border bg-theme-surface transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(36,75,53,0.3)]">
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={mainPhoto.url}
                    alt={mainPhoto.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 border-t border-theme-border bg-theme-surface px-4 py-3 text-xs text-theme-muted">
                  <span>{mainPhoto.caption}</span>
                  <span className="hidden shrink-0 rounded-[3px] bg-theme-soft px-2 py-0.5 font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-theme-heading sm:inline">
                    Community Education
                  </span>
                </figcaption>
              </figure>

              {/* Responsive secondary inset strip — stacks cleanly on tiny 360px screens, splits on sm+ */}
              <Link
                href="/category/awareness-programme/"
                className="card-interactive group mt-4 flex flex-col gap-3 rounded-md border border-theme-border bg-theme-surface p-3.5 hover:border-brand-primary/45 sm:grid sm:grid-cols-12 sm:items-center sm:gap-4 sm:p-4"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-theme-border sm:col-span-4 sm:aspect-[16/10]">
                  <Image
                    src={secondaryPhoto.url}
                    alt={secondaryPhoto.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 32vw, 15vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                      Grassroots Presence
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-theme-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-theme-text sm:text-[13px]">
                    Direct parent counselling, village community centres, and seasonal relief across rural households.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
