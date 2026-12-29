import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageTemplate } from "@/components/causes/CategoryPageTemplate";
import { getProgrammeBySlug, PROGRAMMES } from "@/data/programmes";
import { buildPageMetadata } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROGRAMMES.map((programme) => ({
    slug: programme.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);
  if (!programme) {
    return buildPageMetadata({
      title: "Programme Not Found | Vital India Trust",
      description: "The requested programme category could not be found.",
      path: `/category/${slug}/`,
    });
  }

  return buildPageMetadata({
    title: programme.seoTitle,
    description: programme.seoDescription,
    path: `/category/${programme.slug}/`,
    image: programme.heroImage.url,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);

  if (!programme) {
    notFound();
  }

  return <CategoryPageTemplate programme={programme} />;
}
