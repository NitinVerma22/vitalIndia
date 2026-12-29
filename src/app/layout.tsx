import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import { AppMotionProvider } from "@/components/common/MotionWrapper";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SITE_CONFIG } from "@/data/site";
import { buildOrganizationSchema } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Vital India Trust | Education, Healthcare & Community Development",
    template: "%s",
  },
  description:
    "Vital India Trust works to uplift underserved communities through education, healthcare, livelihoods, awareness and disaster response. Discover our work and support lasting change.",
  icons: {
    icon: SITE_CONFIG.iconMark.url,
    apple: SITE_CONFIG.iconMark.url,
  },
  openGraph: {
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = buildOrganizationSchema();

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F7F4E9] text-[#343A32]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-[4px] focus:bg-[#244B35] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        <AppMotionProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </AppMotionProvider>
      </body>
    </html>
  );
}
