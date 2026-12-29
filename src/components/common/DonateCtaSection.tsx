import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/common/MotionWrapper";

interface DonateCtaSectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export function DonateCtaSection({
  eyebrow = "SUPPORT COMMUNITY-LED CHANGE",
  heading = "Together, We Can Make a Difference.",
  description = "Your support can help strengthen community-led initiatives across education, healthcare, awareness, livelihoods, and disaster relief.",
}: DonateCtaSectionProps) {
  return (
    <section className="border-t border-[#E4E5DA] bg-[#244B35] py-10 md:py-12">
      <div className="container-editorial">
        <MotionReveal>
          <div className="rounded-md border border-[#A8B99A]/35 bg-[#244B35] px-5 py-7 sm:px-9 md:px-12 md:py-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">
              <div className="max-w-2xl">
                <div className="mb-2 flex items-center gap-2.5">
                  <span
                    className="inline-block h-[2px] w-6 bg-[#A8B99A]"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B99A]">
                    {eyebrow}
                  </span>
                </div>
                <h2 className="heading-section text-white">{heading}</h2>
                <p className="mt-2.5 text-base leading-relaxed text-white/85">
                  {description}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href="/donate/"
                  className="btn-donate-section group inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold sm:w-auto"
                >
                  Donate Now
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/contact/"
                  className="btn-donate-section-alt inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-transparent px-6 py-3.5 font-[family-name:var(--font-poppins)] text-sm font-semibold sm:w-auto"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
