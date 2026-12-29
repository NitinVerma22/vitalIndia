import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/common/PageHero";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Vital India Trust",
  description:
    "Read how Vital India Trust handles enquiry form submissions, personal information, safeguarding standards, and privacy preferences.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        eyebrow="GOVERNANCE & PRIVACY"
        title="Privacy Policy"
        description="How Vital India Trust collects, handles, and protects information shared through website enquiries."
        tone="primary"
      />

      <section className="bg-white py-10 sm:py-12 md:py-14">
        <div className="container-editorial max-w-3xl space-y-6 text-base leading-relaxed text-[#343A32]">
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              1. Scope & Purpose
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              This Privacy Policy applies to visitors using the Vital India Trust website (
              <span className="text-[#244B35]">https://vitalindia.co/</span>). We are
              committed to handling personal details respectfully, transparently, and solely
              for the purposes you request.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              2. Information You Provide
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              When you submit a message via the Contact form or submit a Donation Support
              Enquiry, we collect only the fields you voluntarily submit (such as your name,
              email address, optional telephone number, subject, and message) together with
              your explicit consent confirmation.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              3. How Information Is Used
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-[#737B70]">
              <li>To respond to questions about programmes, volunteering, or partnerships</li>
              <li>To follow up on donation support enquiries with verified official instructions</li>
              <li>To prevent automated spam or abusive submissions</li>
            </ul>
            <p className="mt-2.5 text-sm text-[#737B70]">
              We do not sell, rent, or trade supporter or visitor personal information.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              4. Online Payment Credentials
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              Online payment gateway checkout is currently marked as pending activation.
              This website does not collect or store credit card numbers, bank account
              passwords, or UPI PINs.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              5. Community Stories & Safeguarding
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              Stories and photographs published on this site are drawn from documented
              community activities. Names, personal circumstances, and image permissions are
              reviewed under Vital India Trust’s safeguarding and consent guidelines.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              6. Contact & Data Requests
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              Official privacy officer contact details are pending final confirmation. In
              the interim, any request to update or remove submitted enquiry details may be
              sent via our{" "}
              <Link href="/contact/" className="font-semibold text-[#244B35] hover:underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
