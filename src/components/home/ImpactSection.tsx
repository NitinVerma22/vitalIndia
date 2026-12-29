import { Info } from "lucide-react";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { VERIFIED_MILESTONES } from "@/data/site";

export function ImpactSection() {
  return (
    <section className="border-b border-theme-border bg-theme-impact py-16 md:py-24">
      <div className="container-editorial">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="DOCUMENTED REACH & MILESTONES"
              title="Grounded in Community Records"
              description="Impact figures reported in Vital India Trust source records—distinguishing historical emergency pandemic relief from ongoing village programmes."
            />
            <p className="max-w-sm text-xs leading-relaxed text-theme-muted">
              Consistent with our commitment to factual accuracy, each milestone below reflects
              documented source records rather than projected estimates.
            </p>
          </div>
        </MotionReveal>

        <MotionStagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_MILESTONES.map((milestone) => (
            <MotionItem key={milestone.id} className="h-full">
              <div className="card-interactive flex h-full flex-col justify-between rounded-md border border-theme-border bg-theme-bg p-6 hover:border-brand-primary/45">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-[3px] px-2.5 py-0.5 font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.1em] ${
                        milestone.isHistorical
                          ? "bg-brand-primary text-white"
                          : "bg-theme-soft text-theme-heading"
                      }`}
                    >
                      {milestone.isHistorical ? "Historical Relief" : "Programme Milestone"}
                    </span>
                  </div>

                  <div className="mt-4 font-[family-name:var(--font-poppins)] text-3xl font-bold tracking-tight text-theme-heading md:text-4xl">
                    {milestone.value}
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-poppins)] text-base font-semibold text-theme-text">
                    {milestone.label}
                  </div>
                  <div className="mt-1 text-xs font-medium text-link-accent">
                    {milestone.scope}
                  </div>
                </div>

                <p className="mt-4 border-t border-theme-border pt-3.5 text-xs leading-relaxed text-theme-muted">
                  {milestone.description}
                </p>
              </div>
            </MotionItem>
          ))}
        </MotionStagger>

        <MotionReveal delay={0.1}>
          <div className="mt-7 flex items-start gap-3 rounded-md border border-theme-border bg-theme-soft/55 px-4 py-3.5 text-xs leading-relaxed text-theme-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-theme-heading">Transparency Note:</strong>{" "}
              The ~2.17 million meals figure documents emergency pandemic relief delivered over two
              months during COVID-19 and is presented as historical impact rather than an annual
              recurring metric. Dates, definitions, and current-year scope remain subject to periodic
              review with the Vital India team.
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
