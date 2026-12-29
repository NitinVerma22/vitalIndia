import { NextResponse } from "next/server";
import { donationEnquirySchema } from "@/lib/validations";

/**
 * Donation Support Enquiry API Endpoint
 *
 * Online payment processing is intentionally unconfigured pending verification of
 * Vital India Trust's official payment gateway credentials, bank account details,
 * and statutory/tax-exemption documentation.
 *
 * Configure `DONATION_ENQUIRY_WEBHOOK_URL` or connect a verified email/CRM transport
 * before live deployment.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = donationEnquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Invalid enquiry details.";
      return NextResponse.json(
        { ok: false, message: firstError },
        { status: 400 }
      );
    }

    const { programmeArea, supportFrequency, name, email, phone, message, website } =
      parsed.data;

    if (website && website.length > 0) {
      return NextResponse.json({
        ok: true,
        message:
          "Thank you for your interest in supporting Vital India Trust. Our team has recorded your support enquiry.",
      });
    }

    const webhookUrl = process.env.DONATION_ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "donation_enquiry",
          submittedAt: new Date().toISOString(),
          programmeArea,
          supportFrequency,
          name,
          email,
          phone: phone || "",
          message: message || "",
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Your enquiry could not be forwarded right now. Please try again later.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveryMode: "configured",
        message:
          "Thank you for your interest in supporting Vital India Trust. Our team will share verified contribution instructions with you directly.",
      });
    }

    console.info("[Vital India Trust] Donation enquiry received (payment integration pending):", {
      submittedAt: new Date().toISOString(),
      programmeArea,
      supportFrequency,
      hasMessage: Boolean(message),
    });

    return NextResponse.json({
      ok: true,
      deliveryMode: "pending_email_transport",
      message:
        "Thank you for submitting your donation support enquiry. Live payment gateway details are pending final verification; our team will review enquiries once email routing is activated.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed request payload." },
      { status: 400 }
    );
  }
}
