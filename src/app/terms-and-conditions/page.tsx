import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/common/PageHero";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | Vital India Trust",
  description:
    "Terms of use, content accuracy guidelines, and donation notice for the Vital India Trust website.",
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
        eyebrow="WEBSITE GOVERNANCE"
        title="Terms & Conditions"
        description="Guidelines governing access to and use of the Vital India Trust website."
        tone="primary"
      />

      <section className="bg-white py-10 sm:py-12 md:py-14">
        <div className="container-editorial max-w-3xl space-y-6 text-base leading-relaxed text-[#343A32]">
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              By accessing or using this website (
              <span className="text-[#244B35]">https://vitalindia.co/</span>),
              you agree to use it for lawful, informational, and non-commercial engagement
              with Vital India Trust’s community work.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              2. Informational Accuracy & Source Scope
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              Programme descriptions, historical milestones (such as COVID-19 emergency
              meal distribution figures), and field stories reflect verified organizational
              source records. Where event dates, team designations, or contact details
              remain under review, they are explicitly noted as pending confirmation.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              3. Donations, Receipts & Refund Policy Notice
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              Online donation payment processing is currently pending integration. Formal
              donation terms, refund procedures, verified bank credentials, and any
              applicable tax-exemption disclosures will be published prior to enabling
              live online contributions.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              4. Intellectual Property & Photography
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              Logos, written materials, and documentary photographs displayed on this site
              belong to Vital India Trust or are shared with programme partners. They may
              not be reproduced, modified, or redistributed for commercial use without prior
              permission.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#244B35]">
              5. Questions Regarding These Terms
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#737B70]">
              Registered office jurisdiction details are awaiting official confirmation. For
              questions regarding these terms, please connect with us via the{" "}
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
