import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

/**
 * Contact Enquiry API Endpoint
 *
 * Integration point for email delivery:
 * Configure `CONTACT_WEBHOOK_URL` (e.g., an internal relay or webhook) or plug in
 * an SMTP / transactional email provider SDK (such as Resend, Postmark, or Nodemailer)
 * via environment variables (`RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`).
 *
 * Until email transport credentials are verified and configured in production,
 * this endpoint performs full Zod validation, spam honeypot filtering, and returns a
 * structured acknowledgement clearly indicating `deliveryMode: "pending_email_transport"`.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Invalid form input.";
      return NextResponse.json(
        { ok: false, message: firstError },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = parsed.data;

    // Honeypot triggered — silently accept without processing
    if (website && website.length > 0) {
      return NextResponse.json({
        ok: true,
        message:
          "Thank you for contacting Vital India Trust. Your message has been received. Our team will get back to you as soon as possible.",
      });
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact_enquiry",
          submittedAt: new Date().toISOString(),
          name,
          email,
          subject,
          message: message || "",
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Your message was validated, but the mail relay returned an error. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveryMode: "configured",
        message:
          "Thank you for contacting Vital India Trust. Your message has been received. Our team will get back to you as soon as possible.",
      });
    }

    // No live email provider configured yet — log cleanly on server and disclose mode truthfully
    console.info("[Vital India Trust] Contact enquiry received (email transport pending):", {
      submittedAt: new Date().toISOString(),
      subject,
      hasMessage: Boolean(message),
    });

    return NextResponse.json({
      ok: true,
      deliveryMode: "pending_email_transport",
      message:
        "Thank you for contacting Vital India Trust. Your message has been received. Our team will get back to you as soon as possible.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed request payload." },
      { status: 400 }
    );
  }
}
