import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isHuman, isRateLimited, isValidEmail, joinFounding } from "@/lib/waitlist";

export async function POST(req: Request) {
  let body: { email?: unknown; company?: unknown; source?: unknown; token?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  // Honeypot: real people never see or fill this field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true, founding: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter an email address like name@studio.com." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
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

  try {
    const result = await joinFounding(email, typeof body.source === "string" ? body.source.slice(0, 40) : undefined);
    if (result) revalidateTag("founding-spots");
    // Without Supabase configured (local dev), report a founding spot so the flow can be tried.
    return NextResponse.json({
      ok: true,
      founding: result?.founding ?? true,
      spotsLeft: result?.spotsLeft ?? null,
    });
  } catch (err) {
    console.error("[founding-100]", err);
    return NextResponse.json(
      { error: "We couldn't save your email just now. Try again in a moment." },
      { status: 500 },
    );
  }
}
