import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LEGAL_LINKS, QUICK_LINKS } from "@/data/navigation";
import { PROGRAMMES } from "@/data/programmes";
import { SITE_CONFIG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#A8B99A]/25 bg-[#244B35] text-white">
      <div className="container-editorial py-10 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Organization Brand & Summary */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white/95 p-1">
                <Image
                  src={SITE_CONFIG.iconMark.url}
                  alt={SITE_CONFIG.iconMark.alt}
                  width={38}
                  height={38}
                  className="h-9 w-9 object-contain"
                />
              </span>
              <div>
                <div className="font-[family-name:var(--font-poppins)] text-lg font-bold tracking-tight text-white">
                  {SITE_CONFIG.name}
                </div>
                <div className="text-xs font-medium text-[#A8B99A]">
                  Community-Driven NGO Initiative
                </div>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {SITE_CONFIG.footerDescription}
            </p>
            <p className="mt-3 border-l-2 border-[#A8B99A] pl-3 text-xs italic text-[#C9D4BF]">
              “{SITE_CONFIG.tagline}”
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B99A]">
              Quick Links
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/85 transition-colors hover:text-[#A8B99A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div className="lg:col-span-3">
            <h2 className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B99A]">
              Our Programmes
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              {PROGRAMMES.map((programme) => (
                <li key={programme.slug}>
                  <Link
                    href={`/category/${programme.slug}/`}
                    className="text-white/85 transition-colors hover:text-[#A8B99A]"
                  >
                    {programme.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Verification Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B99A]">
              Contact Information
            </h2>
            <ul className="mt-3.5 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A8B99A]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-white">
                    {SITE_CONFIG.contactPlaceholders.addressLabel}
                  </span>
                  <span className="text-xs text-[#C9D4BF]">
                    {SITE_CONFIG.contactPlaceholders.addressValue}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A8B99A]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-white">
                    {SITE_CONFIG.contactPlaceholders.emailLabel}
                  </span>
                  <span className="text-xs text-[#C9D4BF]">
                    {SITE_CONFIG.contactPlaceholders.emailValue}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A8B99A]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-white">
                    {SITE_CONFIG.contactPlaceholders.phoneLabel}
                  </span>
                  <span className="text-xs text-[#C9D4BF]">
                    {SITE_CONFIG.contactPlaceholders.phoneValue}
                  </span>
                </div>
              </li>
            </ul>

            <div className="mt-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#A8B99A]/35 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#A8B99A] hover:bg-[#A8B99A] hover:text-[#244B35]"
              >
                Send an Enquiry
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-9 flex flex-col gap-3 border-t border-[#A8B99A]/25 pt-6 text-xs text-[#C9D4BF] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Official social channels will be listed once verified.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
