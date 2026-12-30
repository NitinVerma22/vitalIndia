import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroVideoPlayer } from "@/components/home/HeroVideoPlayer";

export function HeroSection() {
  return (
    <section
      aria-label="Hero showcase"
      className="relative flex w-full flex-col border-b border-[#E4E5DA] bg-[#244B35] aspect-[9/16] min-h-[calc(100svh-64px)] md:aspect-video md:min-h-[calc(100svh-80px)]"
    >
      {/* Full-bleed responsive background video (9:16 mobile, 16:9 desktop) */}
      <HeroVideoPlayer />

      {/* mt-auto (mobile) and md:my-auto (desktop) prevent upward flex overflow behind sticky header */}
      <div className="container-editorial relative z-10 mt-auto pb-7 pt-14 sm:pb-10 sm:pt-16 md:my-auto md:py-14">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#A8B99A]/45 bg-[#244B35]/85 px-3 py-1 backdrop-blur-xs sm:mb-3.5 sm:px-3.5 sm:py-1.5">
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#A8B99A]"
              aria-hidden="true"
            />
            <span className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.13em] text-[#F7F4E9] sm:text-[11px]">
              A COMMUNITY-DRIVEN MISSION
            </span>
          </div>

          <h1 className="heading-hero text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            Building Stronger Communities. Creating Opportunities for Every Life.
          </h1>

          <p className="mt-2.5 max-w-xl text-[13.5px] leading-snug text-[#F7F4E9] drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)] sm:mt-4 sm:text-[1.0625rem] sm:leading-relaxed">
            Vital India Trust works alongside underserved communities to expand access to
            education, healthcare and economic opportunities. Through community programmes,
            local partnerships and practical support, we aim to help individuals and
            families build a more secure and dignified future.
          </p>

          <div className="mt-4 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/causes/"
              className="btn-donate-section group inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-5 py-2.5 font-[family-name:var(--font-poppins)] text-xs font-semibold sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
            >
              Explore Our Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/donate/"
              className="btn-donate-section-alt inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#244B35]/50 px-5 py-2.5 font-[family-name:var(--font-poppins)] text-xs font-semibold backdrop-blur-xs sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
            >
              Support Our Mission
            </Link>
          </div>

          <p className="mt-3.5 border-t border-[#A8B99A]/35 pt-2.5 text-[11px] font-medium tracking-wide text-[#E6EBD9] sm:mt-5 sm:pt-3.5 sm:text-xs">
            “Donate And Help Us to Uplift the Underprivileged in India” — Vital India Trust
          </p>
        </div>
      </div>
    </section>
  );
}
