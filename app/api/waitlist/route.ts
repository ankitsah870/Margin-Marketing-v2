import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { clientIp, isHuman, isRateLimited, parseJsonObject } from "@/lib/guard";
import { hasAlertChannel, sendFounderAlert } from "@/lib/notify";
import { getEmailValidationError, joinFounding } from "@/lib/waitlist";

export async function POST(req: Request) {
  const body = await parseJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  // Honeypot: real people never see or fill this field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true, founding: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const emailError = getEmailValidationError(email);
  if (emailError) {
    return NextResponse.json({ field: "email", error: emailError }, { status: 400 });
  }

  const ip = clientIp(req);
  if (isRateLimited(`waitlist:${ip}`)) {
    return NextResponse.json(
      { error: "Too many sign-ups from this connection. Try again in a few minutes." },
      { status: 429 },
    );
  }

  if (!(await isHuman(body.token, ip))) {
    return NextResponse.json(
      { error: "We couldn’t confirm you’re a person. Reload the page and try again." },
      { status: 400 },
    );
  }

  const source = typeof body.source === "string" ? body.source.slice(0, 40) : undefined;
  try {
    const result = await joinFounding(email, source);
    if (result) revalidateTag("founding-spots");

    if (hasAlertChannel()) {
      await sendFounderAlert({
        subject: `[Margin Waitlist] New sign-up: ${email}`,
        heading: "New waitlist sign-up",
        fields: [
          { label: "Email", value: email, href: `mailto:${email}` },
          { label: "Selection", value: source ?? "general" },
        ],
        text: `Email: ${email}\nSelection: ${source ?? "general"}`,
        replyTo: email,
        ctaLabel: "Email this subscriber",
      });
    }

    return NextResponse.json({
      ok: true,
      founding: result?.founding ?? true,
      spotsLeft: result?.spotsLeft ?? null,
    });
  } catch (err) {
    console.error("[waitlist]", err);
    return NextResponse.json(
      { error: "We couldn't save your email just now. Try again in a moment." },
      { status: 500 },
    );
  }
}
