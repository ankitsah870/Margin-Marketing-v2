import { NextResponse } from "next/server";
import { bookingUrl } from "@/content/payment";
import { clientIp, isHuman, isRateLimited, parseJsonObject } from "@/lib/guard";
import { hasAlertChannel, sendFounderAlert } from "@/lib/notify";
import { getEmailValidationError } from "@/lib/email";

const TOPICS = {
  access: "Free access (1 project)",
  lifetime: "Founding lifetime seat (₹3,999 / $49)",
  studio: "Studio forever seat (₹11,999 / $149)",
  general: "General question",
} as const;

type Topic = keyof typeof TOPICS;

export async function POST(req: Request) {
  const body = await parseJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields; silently accept.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.replace(/\s+/g, " ").trim() : "";
  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ field: "name", error: "Enter your name (2–120 characters) so we know who to reply to." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const emailError = getEmailValidationError(email);
  if (emailError) {
    return NextResponse.json({ field: "email", error: emailError }, { status: 400 });
  }

  const rawTopic = typeof body.topic === "string" ? body.topic : "general";
  const topic: Topic = rawTopic in TOPICS ? (rawTopic as Topic) : "general";

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (message.length < 8 || message.length > 2000) {
    return NextResponse.json({ field: "message", error: "Write a brief note (at least 8 characters) about what you want to review." }, { status: 400 });
  }

  const ip = clientIp(req);
  if (isRateLimited(`contact:${ip}`)) {
    return NextResponse.json(
      { error: "Too many messages from this connection. Wait a few minutes and try again." },
      { status: 429 },
    );
  }

  if (!(await isHuman(body.token, ip))) {
    return NextResponse.json(
      { error: "We couldn’t confirm you’re a person. Reload the page and try again." },
      { status: 400 },
    );
  }

  const subject = `[Margin] ${TOPICS[topic]} — ${name}`;
  const text = `Topic: ${TOPICS[topic]}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

  if (!hasAlertChannel()) {
    const fallbackMailto = bookingUrl(subject, [`Name: ${name}`, `Reply email: ${email}`, "", message]);
    console.info(`[contact-fallback] ${subject} (${email})`);
    return NextResponse.json(
      {
        fallback: true,
        fallbackMailto,
        error: "We couldn't send this automatically right now—click below to open it in your email app or copy our address.",
      },
      { status: 503 },
    );
  }

  const sent = await sendFounderAlert({
    subject,
    heading: "New contact request",
    fields: [
      { label: "Topic", value: TOPICS[topic] },
      { label: "Name", value: name },
      { label: "Email", value: email, href: `mailto:${email}` },
    ],
    bodyText: message,
    text,
    replyTo: email,
    ctaLabel: `Reply to ${name}`,
  });
  if (!sent.ok && sent.rejectedEmail) {
    return NextResponse.json(
      {
        field: "email",
        error: "That email address couldn’t be accepted—check it for typos (example: name@studio.com).",
      },
      { status: 400 },
    );
  }
  if (!sent.ok) {
    const fallbackMailto = bookingUrl(subject, [`Name: ${name}`, `Reply email: ${email}`, "", message]);
    return NextResponse.json(
      {
        fallback: true,
        fallbackMailto,
        error: "We couldn't reach our mail server right now—use the email option below so your note isn't lost.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
