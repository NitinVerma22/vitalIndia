export type ProgrammeSlug =
  | "healthcare"
  | "education"
  | "awareness-programme"
  | "disaster-preparedness-and-response"
  | "livelihoods"
  | "donation";

export interface ImageAsset {
  url: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  orientation: "landscape" | "portrait" | "square";
  focusTop?: boolean;
}

export interface NavChild {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface ProgrammeCategory {
  slug: ProgrammeSlug;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  intro: string;
  howWorkHappens: string;
  focusAreas: FocusArea[];
  activities: string[];
  heroImage: ImageAsset;
  cardImage: ImageAsset;
  galleryImages: ImageAsset[];
  relatedSlugs: ProgrammeSlug[];
  seoTitle: string;
  seoDescription: string;
  verificationNote?: string;
}

export interface Article {
  slug: string;
  title: string;
  categorySlug: ProgrammeSlug;
  categoryLabel: string;
  secondaryCategorySlug?: ProgrammeSlug;
  secondaryCategoryLabel?: string;
  archiveDate: string;
  eventDateLabel: string;
  dateVerificationNote: string;
  location?: string;
  excerpt: string;
  paragraphs: string[];
  highlights: string[];
  image: ImageAsset;
  featured?: boolean;
  editorialNote?: string;
  seoTitle: string;
  seoDescription: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: "leadership" | "community";
  bio: string;
  bioAvailable: boolean;
  verificationNote?: string;
}

export interface Milestone {
  id: string;
  value: string;
  label: string;
  scope: string;
  description: string;
  isHistorical: boolean;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  image: ImageAsset;
}

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
}
