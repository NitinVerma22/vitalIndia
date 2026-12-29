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
    <section className="border-t border-theme-border bg-[var(--bg-donate-cta)] py-14 transition-colors md:py-20">
      <div className="container-editorial">
        <MotionReveal>
          <div className="rounded-md border border-[var(--donate-border)] bg-[var(--bg-donate-card)] px-5 py-9 sm:px-10 md:px-14 md:py-14">
            <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center lg:gap-8">
              <div className="max-w-2xl">
                <div className="mb-2.5 flex items-center gap-2.5">
                  <span
                    className="inline-block h-[2px] w-6 bg-accent-rule"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[var(--donate-eyebrow)]">
                    {eyebrow}
                  </span>
                </div>
                <h2 className="heading-section text-[var(--text-donate-heading)]">
                  {heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-donate-body)]">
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
