import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroVideoPlayer } from "@/components/home/HeroVideoPlayer";

export function HeroSection() {
  return (
    <section
      aria-label="Hero showcase"
      className="relative flex w-full flex-col justify-end overflow-hidden border-b border-[#E4E5DA] bg-[#244B35] aspect-[9/16] min-h-[calc(100svh-64px)] md:aspect-video md:min-h-[calc(100svh-80px)] md:justify-center"
    >
      {/* Full-bleed responsive background video (9:16 mobile, 16:9 desktop) */}
      <HeroVideoPlayer />

      {/* Editorial Foreground Content */}
      <div className="container-editorial relative z-10 pb-14 pt-24 sm:pb-16 md:py-16">
        <div className="max-w-2xl">
          <div className="mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-[#A8B99A]/45 bg-[#244B35]/80 px-3.5 py-1.5 backdrop-blur-xs">
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#A8B99A]"
              aria-hidden="true"
            />
            <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F4E9]">
              A COMMUNITY-DRIVEN MISSION
            </span>
          </div>

          <h1 className="heading-hero text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
            Building Stronger Communities. Creating Opportunities for Every Life.
          </h1>

          <p className="mt-3.5 max-w-xl text-[14.5px] leading-relaxed text-[#F7F4E9]/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)] sm:mt-4 sm:text-[1.0625rem]">
            Vital India Trust works alongside underserved communities to expand access to
            education, healthcare and economic opportunities. Through community programmes,
            local partnerships and practical support, we aim to help individuals and
            families build a more secure and dignified future.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/causes/"
              className="btn-donate-section group inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold sm:w-auto"
            >
              Explore Our Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/donate/"
              className="btn-donate-section-alt inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#244B35]/40 px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold backdrop-blur-xs sm:w-auto"
            >
              Support Our Mission
            </Link>
          </div>

          <p className="mt-5 border-t border-[#A8B99A]/35 pt-3.5 text-xs font-medium tracking-wide text-[#E6EBD9]">
            “Donate And Help Us to Uplift the Underprivileged in India” — Vital India Trust
          </p>
        </div>
      </div>
    </section>
  );
}
