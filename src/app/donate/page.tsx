import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { MotionReveal } from "@/components/common/MotionWrapper";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DonateFaqAccordion } from "@/components/donate/DonateFaqAccordion";
import { DonationEnquiryForm } from "@/components/forms/DonationEnquiryForm";
import { PROGRAMMES } from "@/data/programmes";
import { VERIFIED_IMAGES } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Donate Now | Support Vital India Trust",
  description:
    "Support Vital India Trust's community-led initiatives across education, healthcare, awareness, livelihoods, and disaster response.",
  path: "/donate/",
  image: VERIFIED_IMAGES.foodDistributionFamily.url,
});

const TRANSPARENCY_CHECKLIST = [
  "Verified legal entity details and official registration records",
  "Applicable statutory/tax-exemption documentation (e.g., PAN, 80G, 12A, or FCRA where applicable—never claimed without verification)",
  "Verified bank account details and secure payment gateway credentials",
  "Official donor acknowledgement, receipt issuance, and refund/privacy policy terms",
  "Clear programme fund-use reporting connected to active community needs",
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Donate" },
        ]}
        eyebrow="SUPPORT OUR WORK"
        title="Donate Now"
        description="Your support can help Vital India Trust continue community-focused work across education, healthcare, livelihoods, awareness and disaster response. Every contribution can help sustain practical initiatives that respond to real community needs."
        image={VERIFIED_IMAGES.foodDistributionFamily}
        tone="primary"
      />

      {/* Support Options & Enquiry Form */}
      <section className="border-b border-theme-border bg-theme-surface py-14 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Why Support Us & Programme Overview */}
            <MotionReveal className="space-y-8 lg:col-span-5">
              <div>
                <SectionHeading
                  eyebrow="HELP STRENGTHEN COMMUNITIES"
                  title="Support Work That Creates Opportunity"
                />
                <p className="mt-4 text-base leading-relaxed text-theme-text">
                  Choose to support Vital India’s ongoing community programmes. If you
                  would like to know about a specific project or the use of contributions,
                  please contact our team for current information.
                </p>
              </div>

              <div className="rounded-md border border-theme-border bg-theme-bg p-5 sm:p-6">
                <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold uppercase tracking-[0.1em] text-theme-heading">
                  Where Support Makes a Difference
                </h3>
                <ul className="mt-4 divide-y divide-theme-border">
                  {PROGRAMMES.map((prog) => (
                    <li key={prog.slug} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={`/category/${prog.slug}/`}
                        className="group flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-theme-heading transition-colors group-hover:text-link-accent">
                            {prog.title}
                          </div>
                          <p className="mt-0.5 text-xs text-theme-muted">{prog.tagline}</p>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-theme-muted transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-link-accent"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-theme-border border-l-4 border-l-brand-primary bg-theme-soft/50 p-5">
                <p className="font-[family-name:var(--font-poppins)] text-base font-semibold text-theme-heading">
                  “No act of kindness is too small. Be part of a more inclusive future.”
                </p>
              </div>
            </MotionReveal>

            {/* Donation Enquiry Interface */}
            <MotionReveal delay={0.08} className="lg:col-span-7">
              <DonationEnquiryForm />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Transparency & Governance Information */}
      <section className="border-b border-theme-border bg-theme-soft py-14 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <MotionReveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="TRUST & ACCOUNTABILITY"
                title="Transparency Before Every Transaction"
                description="Vital India Trust is committed to publishing complete, verified legal and financial governance information rather than unconfirmed claims or placeholder figures."
              />

              <div className="mt-6 flex items-start gap-3 rounded-md border border-theme-border bg-theme-surface p-5 text-sm leading-relaxed text-theme-muted">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent-icon"
                  aria-hidden="true"
                />
                <p>
                  Previously observed sample campaign figures and unconfigured payment
                  buttons have been replaced with this verified donation-enquiry workflow
                  until official bank, payment gateway, and statutory credentials are
                  confirmed.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-md border border-theme-border bg-theme-surface p-6 sm:p-8">
                <div className="flex items-center gap-2 font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.12em] text-theme-heading">
                  <FileCheck2 className="h-4 w-4 text-accent-icon" aria-hidden="true" />
                  Pre-Activation Governance Disclosures
                </div>
                <ul className="mt-5 space-y-3.5">
                  {TRANSPARENCY_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-theme-text"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-theme-bg py-14 md:py-20">
        <div className="container-editorial max-w-4xl">
          <MotionReveal>
            <SectionHeading
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Questions About Supporting Our Work"
              align="center"
            />
          </MotionReveal>
          <MotionReveal delay={0.08} className="mt-10">
            <DonateFaqAccordion />
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
