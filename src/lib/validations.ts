import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(180, "Subject must be 180 characters or fewer."),
  message: z
    .string()
    .trim()
    .max(3000, "Message must be 3,000 characters or fewer.")
    .optional()
    .or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Please confirm consent for us to review and reply to your enquiry.",
    }),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const donationEnquirySchema = z.object({
  programmeArea: z.enum([
    "general-support",
    "education",
    "healthcare",
    "awareness-programme",
    "livelihoods",
    "disaster-preparedness-and-response",
    "clean-water-and-essentials",
  ]),
  supportFrequency: z.enum(["one-time", "monthly", "institutional-csr"]),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(2000, "Notes must be 2,000 characters or fewer.")
    .optional()
    .or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Please acknowledge the privacy and payment verification notice before submitting.",
    }),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type DonationEnquiryValues = z.infer<typeof donationEnquirySchema>;
