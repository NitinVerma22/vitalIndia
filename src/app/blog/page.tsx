import type { Metadata } from "next";
import { Info } from "lucide-react";
import { BlogArchiveClient } from "@/components/blog/BlogArchiveClient";
import { DonateCtaSection } from "@/components/common/DonateCtaSection";
import { PageHero } from "@/components/common/PageHero";
import { ARTICLES } from "@/data/articles";
import { VERIFIED_IMAGES } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Stories from Our Communities | Blog | Vital India Trust",
  description:
    "Explore updates, community centre milestones, health camps, student learning activities, and seasonal relief stories from Vital India Trust.",
  path: "/blog/",
  image: VERIFIED_IMAGES.republicDay.url,
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        eyebrow="FIELD STORIES & UPDATES"
        title="Stories from Our Communities"
        description="Explore updates, programme activities and stories from the communities we work alongside. From education and healthcare to relief and awareness initiatives, these updates share the work taking place on the ground."
        tone="primary"
      />

      <section className="bg-theme-surface py-14 md:py-20">
        <div className="container-editorial">
          <BlogArchiveClient articles={ARTICLES} />

          <div className="mt-12 flex items-start gap-3 rounded-md border border-theme-border bg-theme-bg p-4 text-xs leading-relaxed text-theme-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-icon" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-theme-heading">Date Verification Note:</strong>{" "}
              Original website archive records assign February 29, 2024 as a shared archive
              date across multiple field posts. Where the exact event date is confirmed inside
              a story (such as the 11 February 2024 Lucknow Zoo excursion), it is displayed
              explicitly; remaining entries retain archive date indicators pending field
              confirmation.
            </p>
          </div>
        </div>
      </section>

      <DonateCtaSection
        heading="Help Write the Next Community Story"
        description="Your support sustains local centres, health camps, clean water projects, and student learning activities."
      />
    </>
  );
}
