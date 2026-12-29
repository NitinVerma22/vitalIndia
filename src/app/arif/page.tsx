import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Info, Users } from "lucide-react";
import { DonateCtaSection } from "@/components/common/DonateCtaSection";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/common/MotionWrapper";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { APPROACH_PILLARS, VERIFIED_IMAGES } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Family Mission | Vital India Trust",
  description:
    "Discover the family-led commitment shaping Vital India Trust's community-driven work across education, healthcare, awareness, and economic opportunity.",
  path: "/arif/",
  image: VERIFIED_IMAGES.layingFoundation.url,
});

const SHARED_VALUES = [
  {
    title: "Shared Responsibility",
    description:
      "A conviction across generations that communities flourish when access to learning, essential care, and opportunity is treated as a shared commitment.",
  },
  {
    title: "Dignity First",
    description:
      "Listening to households without imposing top-down solutions, ensuring support strengthens self-reliance and respects local voices.",
  },
  {
    title: "Practical Continuity",
    description:
      "Building enduring community spaces, parent dialogues, and preventive outreach rather than one-off gestures.",
  },
];

const MISSION_TIMELINE = [
  {
    phase: "Foundation & Community Roots",
    detail:
      "Establishing local partnerships across villages and laying physical foundations for community centres alongside residents and educators.",
  },
  {
    phase: "Village Development Programme",
    detail:
      "Documented outreach reaching 28 villages and operating through community centres supporting children’s education, girls’ schooling, and guardian awareness.",
  },
  {
    phase: "Emergency & Pandemic Response",
    detail:
      "Mobilizing large-scale meal relief (approximately 2.17 million meals over two months during COVID-19) alongside seasonal winter and clean-water assistance.",
  },
  {
    phase: "Ongoing Community Collaboration",
    detail:
      "Bringing together leadership, advisory professionals, local coordinators, and village educators around shared social development goals.",
  },
];

export default function FamilyMissionPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Family Mission" },
        ]}
        eyebrow="OUR ROOTS & COMMITMENT"
        title="A Family Mission to Serve Communities"
        description="Vital India’s work is shaped by a family-led commitment to social development and community participation—bringing people together around access to education, healthcare, and economic opportunity."
        image={VERIFIED_IMAGES.layingFoundation}
        tone="primary"
      />

      {/* Core Narrative */}
      <section className="border-b border-theme-border bg-theme-surface py-16 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <MotionReveal className="lg:col-span-7">
              <SectionHeading
                eyebrow="PURPOSE & PEOPLE"
                title="Turning Commitment Into Practical Action"
              />
              <p className="mt-5 text-base leading-relaxed text-theme-text md:text-[1.0625rem]">
                Vital India’s work is shaped by a family-led commitment to social
                development and community participation. The mission brings together people
                who believe that access to education, healthcare and economic opportunity
                can strengthen families and communities. Through local initiatives and
                partnerships, the team works to turn this commitment into practical action.
              </p>
              <p className="mt-4 text-base leading-relaxed text-theme-muted">
                From community learning centres in Neoriya Baank and Bisainda–Biswan to
                door-to-door parent counselling and health camps, this mission comes to
                life through sustained collaboration between family leadership, experienced
                advisors, and dedicated educators working inside local villages.
              </p>

              <div className="mt-7 flex items-start gap-3 rounded-md border border-theme-border bg-theme-bg p-4 text-xs leading-relaxed text-theme-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-theme-heading">
                    Editorial Integrity Notice:
                  </strong>{" "}
                  Approved founder biographies, family chronology, and personal histories will
                  be added to this page upon official organizational confirmation. No
                  unverified family relationships or personal credentials have been inferred.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-5">
              <div className="space-y-4">
                <figure className="card-interactive group overflow-hidden rounded-md border border-theme-border bg-theme-bg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={VERIFIED_IMAGES.teacherReview.url}
                      alt={VERIFIED_IMAGES.teacherReview.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="border-t border-theme-border bg-theme-surface px-4 py-3 text-xs text-theme-muted">
                    Educators and coordinators translating shared mission principles into
                    daily community centre support.
                  </figcaption>
                </figure>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    href="/about/"
                    className="card-interactive group flex items-center justify-between rounded-md border border-theme-border bg-theme-bg p-4 text-sm font-semibold text-theme-heading transition-colors hover:border-brand-primary hover:bg-theme-soft"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4 text-accent-icon" aria-hidden="true" />
                      Meet the Team
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/causes/"
                    className="card-interactive group flex items-center justify-between rounded-md border border-theme-border bg-theme-bg p-4 text-sm font-semibold text-theme-heading transition-colors hover:border-brand-primary hover:bg-theme-soft"
                  >
                    <span className="inline-flex items-center gap-2">
                      <HeartHandshake className="h-4 w-4 text-accent-icon" aria-hidden="true" />
                      View Causes
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Guiding Values */}
      <section className="border-b border-theme-border bg-theme-soft py-16 md:py-20">
        <div className="container-editorial">
          <MotionReveal>
            <SectionHeading
              eyebrow="GUIDING VALUES"
              title="Principles Behind the Mission"
              description="How a family-driven commitment connects with local realities on the ground."
            />
          </MotionReveal>

          <MotionStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SHARED_VALUES.map((val, idx) => (
              <MotionItem key={val.title} className="h-full">
                <div className="card-interactive h-full rounded-md border border-theme-border bg-theme-surface p-6 hover:border-brand-primary/45">
                  <div className="font-[family-name:var(--font-poppins)] text-xs font-bold tracking-[0.12em] text-accent-icon">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-lg font-semibold text-theme-heading">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-theme-muted">
                    {val.description}
                  </p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Community Work Timeline */}
      <section className="bg-theme-bg py-16 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="COMMUNITY WORK EVOLUTION"
                title="How Community Initiatives Have Grown"
                description="Key phases documented in Vital India Trust’s source history—connecting community centres, awareness outreach, and emergency relief."
              />

              <div className="mt-8 rounded-md border border-[var(--border-approach)] bg-theme-approach p-6">
                <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-approach-num)]">
                  Operating Ethos
                </span>
                <ul className="mt-4 space-y-3">
                  {APPROACH_PILLARS.map((pillar) => (
                    <li key={pillar.number} className="text-sm text-[var(--text-approach-body)]">
                      <span className="font-semibold text-[var(--text-approach-num)]">
                        {pillar.number}.
                      </span>{" "}
                      {pillar.title}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>

            <div className="lg:col-span-7">
              <MotionStagger>
                <ol className="space-y-5 border-l-2 border-brand-secondary pl-5 sm:pl-6">
                  {MISSION_TIMELINE.map((step, index) => (
                    <MotionItem key={step.phase}>
                      <li className="relative">
                        <span
                          className="absolute -left-[27px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-primary bg-theme-surface sm:-left-[31px]"
                          aria-hidden="true"
                        />
                        <div className="card-interactive rounded-md border border-theme-border bg-theme-surface p-5">
                          <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-link-accent">
                            Stage 0{index + 1}
                          </span>
                          <h3 className="mt-1 font-[family-name:var(--font-poppins)] text-base font-semibold text-theme-heading">
                            {step.phase}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-theme-muted">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    </MotionItem>
                  ))}
                </ol>
              </MotionStagger>
            </div>
          </div>
        </div>
      </section>

      <DonateCtaSection
        heading="Join Hands With Our Mission"
        description="Whether through programme support, community collaboration, or enquiries, help expand opportunity where it matters most."
      />
    </>
  );
}
