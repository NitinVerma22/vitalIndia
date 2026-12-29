# Vital India Trust Website

Official Next.js App Router website for **Vital India Trust** (`https://vitalindia.co/`), built from the verified content and implementation documentation in `Vital_India_Trust_Website_Content_and_Implementation_Documentation.docx`.

## Tech Stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS v4 with Poppins (`next/font/google`) & Open Sans
- **Validation & Forms**: React Hook Form + Zod (`@hookform/resolvers`)
- **UI & Motion**: Lucide React icons + Framer Motion (with `prefers-reduced-motion` support)
- **Theme**: Nature-inspired Forest Green (`#244B35`), Warm Cream (`#F7F4E9`), and Sage Green (`#A8B99A` / `#E6EBD9`)
- **Images**: `next/image` serving local copies of all 20 verified organization assets under `public/images/` for fast loading

## Routes Implemented

- `/` — Homepage (Hero, Introduction, Our Causes, Our Approach, Verified Impact, Featured Stories, Gallery, Donation CTA)
- `/about/` — About Us (Introduction, Mission, Approach, Milestones, Programmes, Leadership Team, Community Team, Filterable Gallery)
- `/causes/` — Causes Overview
- `/category/healthcare/`
- `/category/education/`
- `/category/awareness-programme/`
- `/category/disaster-preparedness-and-response/`
- `/category/livelihoods/`
- `/category/donation/`
- `/arif/` — Family Mission
- `/blog/` — Stories archive with featured lead, category filters, search, and pagination
- `/blog/[slug]/` — Dynamic article detail pages (all 10 documented stories) with Article JSON-LD
- `/contact/` — Contact page with Zod-validated enquiry form (`/api/contact/`) and verified contact placeholders
- `/donate/` — Donation page with programme enquiry workflow (`/api/donation-enquiry/`), transparency checklist, and FAQs
- `/privacy-policy/` — Privacy Policy
- `/terms-and-conditions/` — Terms & Conditions
- `/sitemap.xml` & `/robots.txt`

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Pending Production Integrations & Confirmations

1. **Email Transport (`/api/contact/` & `/api/donation-enquiry/`)**:
   Configure `CONTACT_WEBHOOK_URL` and `DONATION_ENQUIRY_WEBHOOK_URL` (or connect an SMTP / transactional email provider such as Resend or Postmark inside the route handlers).
2. **Payment Gateway & Statutory Disclosures (`/donate/`)**:
   Add verified bank details, payment gateway credentials (e.g., Razorpay/Stripe), trust registration numbers, and applicable tax-exemption documentation before enabling live transactions.
3. **Official Public Contact Details (`/contact/` & Footer)**:
   Replace official address, public email, phone/WhatsApp, and verified social media URLs once confirmed by Vital India Trust.
4. **Team Headshots & Archival Dates**:
   Replace portrait placeholders on `/about/` when approved team headshots are available, and confirm event dates for blog entries marked with archive dates.
