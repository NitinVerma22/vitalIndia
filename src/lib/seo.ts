import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import type { Article } from "@/types";

interface MetadataParams {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

function toAbsoluteUrl(urlOrPath: string): string {
  if (urlOrPath.startsWith("http://") || urlOrPath.startsWith("https://")) {
    return urlOrPath;
  }
  const normalized = urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`;
  return `${SITE_CONFIG.domain}${normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
}: MetadataParams): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.domain}${normalizedPath}`;
  const ogImage = toAbsoluteUrl(image || SITE_CONFIG.logo.url);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    logo: toAbsoluteUrl(SITE_CONFIG.logo.url),
    description: SITE_CONFIG.footerDescription,
    slogan: SITE_CONFIG.tagline,
    knowsAbout: [
      "Community Education",
      "Healthcare Access",
      "Community Awareness Programmes",
      "Livelihood Support",
      "Disaster Preparedness and Response",
    ],
  };
}

export function buildArticleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [toAbsoluteUrl(article.image.url)],
    datePublished: article.archiveDate,
    dateModified: article.archiveDate,
    articleSection: article.categoryLabel,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: `${SITE_CONFIG.domain}/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl(SITE_CONFIG.logo.url),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}/blog/${article.slug}/`,
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path}`,
    })),
  };
}
