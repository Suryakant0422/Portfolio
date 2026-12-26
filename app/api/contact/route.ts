import { validateContact } from "@/lib/contact";

/**
 * POST /api/contact — sends the contact form to your inbox via Resend.
 *
 * Required env vars (see .env.example):
 *   RESEND_API_KEY      – from https://resend.com/api-keys
 *   CONTACT_TO_EMAIL    – where messages are delivered
 *   CONTACT_FROM_EMAIL  – a sender on a domain verified in Resend
 *                         (use "onboarding@resend.dev" while testing)
 */

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill the hidden "company" field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return Response.json({ ok: true });
  }

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return Response.json(
      { error: "The contact form isn't set up yet. Please email me directly." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Portfolio message from ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(data.name)}<br/><strong>Email:</strong> ${escapeHtml(
        data.email,
      )}</p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error:", res.status, await res.text());
    return Response.json(
      { error: "Sorry, your message couldn't be sent. Please email me directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
