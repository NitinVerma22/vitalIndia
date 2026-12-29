import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Info, Mail, MapPin, Phone } from "lucide-react";
import { MotionReveal } from "@/components/common/MotionWrapper";
import { PageHero } from "@/components/common/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Vital India Trust",
  description:
    "Send an enquiry about Vital India Trust's programmes, volunteering, community centres, or partnerships.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        eyebrow="CONTACT US"
        title="Let’s Start a Conversation"
        description="Have a question about our work, programmes, volunteering or supporting Vital India Trust? Send us a message using the form below. Our team will review your enquiry and get back to you."
        tone="primary"
      />

      <section className="bg-theme-surface py-14 md:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Contact Information & Map Placeholder */}
            <MotionReveal className="space-y-6 lg:col-span-5">
              <div className="rounded-md border border-theme-border bg-theme-bg p-6 sm:p-7">
                <span className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-link-accent">
                  Official Contact Details
                </span>
                <h2 className="mt-2 font-[family-name:var(--font-poppins)] text-xl font-semibold text-theme-heading">
                  Connect With Vital India Trust
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-theme-muted">
                  In keeping with our factual accuracy standards, direct address, telephone,
                  and public email details will be published once confirmed by Vital India
                  Trust. Please use the enquiry form for all messages.
                </p>

                <ul className="mt-6 space-y-4 border-t border-theme-border pt-5">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-icon" aria-hidden="true" />
                    <div>
                      <div className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-wide text-theme-heading">
                        {SITE_CONFIG.contactPlaceholders.addressLabel}
                      </div>
                      <p className="mt-0.5 text-sm text-theme-muted">
                        {SITE_CONFIG.contactPlaceholders.addressValue}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-icon" aria-hidden="true" />
                    <div>
                      <div className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-wide text-theme-heading">
                        {SITE_CONFIG.contactPlaceholders.emailLabel}
                      </div>
                      <p className="mt-0.5 text-sm text-theme-muted">
                        {SITE_CONFIG.contactPlaceholders.emailValue}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-icon" aria-hidden="true" />
                    <div>
                      <div className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-wide text-theme-heading">
                        {SITE_CONFIG.contactPlaceholders.phoneLabel}
                      </div>
                      <p className="mt-0.5 text-sm text-theme-muted">
                        {SITE_CONFIG.contactPlaceholders.phoneValue}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-icon" aria-hidden="true" />
                    <div>
                      <div className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-wide text-theme-heading">
                        {SITE_CONFIG.contactPlaceholders.hoursLabel}
                      </div>
                      <p className="mt-0.5 text-sm text-theme-muted">
                        {SITE_CONFIG.contactPlaceholders.hoursValue}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map Placeholder (verified address unavailable) */}
              <div
                aria-label="Office location map placeholder"
                className="flex flex-col items-start justify-between rounded-md border border-dashed border-brand-primary/35 bg-theme-soft/60 p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-theme-heading">
                  <MapPin className="h-4 w-4 text-accent-icon" aria-hidden="true" />
                  Map Placeholder
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-theme-muted">
                  An interactive location map is reserved here pending official confirmation
                  of Vital India Trust’s verified public office coordinates and address.
                </p>
              </div>

              {/* Donation Enquiry Cross-Link */}
              <div className="card-interactive rounded-md border border-[var(--donate-border)] bg-[var(--bg-donate-card)] p-6">
                <h3 className="font-[family-name:var(--font-poppins)] text-base font-semibold text-[var(--text-donate-heading)]">
                  Interested in Supporting a Specific Programme?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-donate-body)]">
                  Explore our dedicated Donation page to review transparency commitments or
                  submit a programme-specific support enquiry.
                </p>
                <Link
                  href="/donate/"
                  className="btn-donate-section group mt-4 inline-flex items-center gap-1.5 rounded-[4px] px-4 py-2 font-[family-name:var(--font-poppins)] text-xs font-semibold"
                >
                  Visit Donation Page
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </MotionReveal>

            {/* Contact Form */}
            <MotionReveal delay={0.08} className="lg:col-span-7">
              <ContactForm />

              <div className="mt-5 flex items-start gap-3 rounded-md border border-theme-border bg-theme-bg p-4 text-xs leading-relaxed text-theme-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-theme-heading">
                    Technical Integration Documentation:
                  </strong>{" "}
                  Submissions post securely to{" "}
                  <code className="rounded bg-theme-surface px-1.5 py-0.5 text-theme-heading">
                    /api/contact/
                  </code>{" "}
                  for Zod server-side validation and email transport routing once production
                  SMTP or transactional mail provider credentials are configured.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
