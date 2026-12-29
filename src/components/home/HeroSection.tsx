import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VERIFIED_IMAGES } from "@/data/site";

export function HeroSection() {
  const mainPhoto = VERIFIED_IMAGES.republicDay;
  const secondaryPhoto = VERIFIED_IMAGES.parentCounseling;

  return (
    <section className="border-b border-[#E4E5DA] bg-[#F7F4E9] py-8 sm:py-12 lg:py-14">
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column — visible immediately at SSR for instant LCP */}
          <div className="lg:col-span-6">
            <div className="mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-[#E4E5DA] bg-white px-3.5 py-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#A8B99A]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#244B35]">
                A COMMUNITY-DRIVEN MISSION
              </span>
            </div>

            <h1 className="heading-hero text-[#244B35]">
              Building Stronger Communities. Creating Opportunities for Every Life.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#343A32] sm:text-[1.05rem]">
              Vital India Trust works alongside underserved communities to expand access to
              education, healthcare and economic opportunities. Through community programmes,
              local partnerships and practical support, we aim to help individuals and
              families build a more secure and dignified future.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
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

            <p className="mt-6 border-t border-[#E4E5DA] pt-4 text-xs font-medium tracking-wide text-[#737B70]">
              “Donate And Help Us to Uplift the Underprivileged in India” — Vital India Trust
            </p>
          </div>

          {/* Asymmetrical Documentary Photography Composition */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Subtle organic sage offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-2 hidden h-24 w-24 rounded-tr-xl border-r-2 border-t-2 border-[#A8B99A] sm:block"
              />

              <figure className="group relative overflow-hidden rounded-md border border-[#E4E5DA] bg-white transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(36,75,53,0.28)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6EBD9]">
                  <Image
                    src={mainPhoto.url}
                    alt={mainPhoto.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 border-t border-[#E4E5DA] bg-white px-4 py-2.5 text-xs text-[#737B70]">
                  <span>{mainPhoto.caption}</span>
                  <span className="hidden shrink-0 rounded-[3px] bg-[#E6EBD9] px-2 py-0.5 font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-wider text-[#244B35] sm:inline">
                    Community Education
                  </span>
                </figcaption>
              </figure>

              {/* Responsive secondary inset strip */}
              <Link
                href="/category/awareness-programme/"
                className="card-interactive group mt-3.5 flex flex-col gap-3 rounded-md border border-[#E4E5DA] bg-white p-3.5 hover:border-[#244B35]/45 sm:grid sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#E4E5DA] bg-[#E6EBD9] sm:col-span-4">
                  <Image
                    src={secondaryPhoto.url}
                    alt={secondaryPhoto.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 32vw, 15vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#244B35]">
                      Grassroots Presence
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#737B70] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#244B35]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#343A32] sm:text-[13px]">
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
