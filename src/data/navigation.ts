import type { NavItem } from "@/types";

export const PRIMARY_NAVIGATION: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about/",
  },
  {
    label: "Causes",
    href: "/causes/",
    children: [
      {
        label: "Healthcare",
        href: "/category/healthcare/",
        description: "Health camps, vaccinations, and urgent care access.",
      },
      {
        label: "Education",
        href: "/category/education/",
        description: "Community learning centres, girls' schooling, and literacy.",
      },
      {
        label: "Awareness Programme",
        href: "/category/awareness-programme/",
        description: "Parent counselling, guardian meetings, and scheme access.",
      },
      {
        label: "Disaster Preparedness and Response",
        href: "/category/disaster-preparedness-and-response/",
        description: "Winter relief, emergency aid, and shelter support.",
      },
      {
        label: "Livelihoods",
        href: "/category/livelihoods/",
        description: "Micro-business evaluation and pathways to economic stability.",
      },
      {
        label: "Donation",
        href: "/category/donation/",
        description: "Community infrastructure and essential direct-support drives.",
      },
    ],
  },
  {
    label: "Family Mission",
    href: "/arif/",
  },
  {
    label: "Blog",
    href: "/blog/",
  },
  {
    label: "Contact",
    href: "/contact/",
  },
];

export const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Causes Overview", href: "/causes/" },
  { label: "Family Mission", href: "/arif/" },
  { label: "Community Stories", href: "/blog/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "Donate Now", href: "/donate/" },
];

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
];
