import "server-only";
import { bookingEmail } from "@/content/payment";
import { REQUEST_TIMEOUT_MS } from "./guard";

export type NotifyField = { label: string; value: string; href?: string };

export type NotifyMessage = {
  subject: string;
  text: string;
  replyTo?: string;
  heading?: string;
  fields?: NotifyField[];
  bodyText?: string;
  ctaLabel?: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function renderAlertHtml({ subject, text, replyTo, heading, fields, bodyText, ctaLabel }: NotifyMessage): string {
  const title = escapeHtml(heading ?? subject);
  const replyHref = replyTo ? `mailto:${replyTo}?subject=${encodeURIComponent(`Re: ${subject}`)}` : null;

  const fieldRows = fields?.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;border-radius:12px;margin-top:16px;">
        <tr><td style="padding:14px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${fields
              .map(
                (f, i) => `<tr>
                  <td style="padding:${i === 0 ? "0" : "8px"} 12px 0 0;font-size:13px;line-height:20px;color:#676a74;vertical-align:top;width:82px;">${escapeHtml(f.label)}</td>
                  <td style="padding:${i === 0 ? "0" : "8px"} 0 0 0;font-size:14px;line-height:20px;font-weight:500;color:#15161a;word-break:break-word;">${
                    f.href
                      ? `<a href="${escapeHtml(f.href)}" style="color:#2457f5;text-decoration:underline;">${escapeHtml(f.value)}</a>`
                      : escapeHtml(f.value)
                  }</td>
                </tr>`,
              )
              .join("")}
          </table>
        </td></tr>
      </table>`
    : "";

  const messageHtml = bodyText
    ? `<div style="margin-top:14px;padding:14px 16px;background:#f5f5f7;border-radius:12px;font-size:14px;line-height:22px;color:#15161a;">${escapeHtml(bodyText).replace(/\n/g, "<br>")}</div>`
    : !fields?.length
    ? `<p style="margin:16px 0 0;font-size:14px;line-height:22px;color:#52555f;">${escapeHtml(text).replace(/\n/g, "<br>")}</p>`
    : "";

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#ebebee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#15161a;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ebebee;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #e4e4e9;border-radius:16px;">
<tr><td style="padding:28px 28px 0;font-family:Georgia,'Times New Roman',serif;font-size:20px;font-weight:700;letter-spacing:-0.02em;color:#15161a;">margin<span style="color:#2457f5;">.</span></td></tr>
<tr><td style="padding:10px 28px 0;font-size:22px;line-height:28px;font-weight:600;letter-spacing:-0.02em;color:#15161a;">${title}</td></tr>
<tr><td style="padding:0 28px;">${fieldRows}${messageHtml}</td></tr>
${
  replyHref
    ? `<tr><td style="padding:22px 28px 0;"><a href="${escapeHtml(replyHref)}" style="display:inline-block;background:#15161a;color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:11px 22px;border-radius:9999px;">${escapeHtml(ctaLabel ?? `Reply to ${replyTo ?? ""}`)}</a></td></tr>`
    : ""
}
<tr><td style="padding:24px 28px 28px;">
  <div style="border-top:1px solid #ededf1;padding-top:16px;font-size:12px;line-height:18px;color:#80838d;">
    Sent from your Margin website form.
  </div>
</td></tr>
</table></td></tr></table>
</body></html>`;
}

/**
 * Delivers website form notifications to your inbox or webhook without extra npm dependencies.
 * Supports Brevo (BREVO_API_KEY), Web3Forms (WEB3FORMS_ACCESS_KEY), Resend (RESEND_API_KEY), or CONTACT_WEBHOOK_URL.
 */
export function hasAlertChannel(): boolean {
  return Boolean(
    process.env.BREVO_API_KEY?.trim() ||
      process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
      process.env.RESEND_API_KEY?.trim() ||
      process.env.CONTACT_WEBHOOK_URL?.trim(),
  );
}

export type AlertResult = { ok: boolean; rejectedEmail?: boolean };

export async function sendFounderAlert(msg: NotifyMessage): Promise<AlertResult> {
  const { subject, text, replyTo } = msg;
  const toEmail = process.env.NOTIFY_TO_EMAIL?.trim() || bookingEmail;
  const fromEmail = process.env.NOTIFY_FROM_EMAIL?.trim() || toEmail;
  const html = renderAlertHtml(msg);
  let delivered = false;
  let rejectedEmail = false;

  const brevoKey = process.env.BREVO_API_KEY?.trim();
  if (brevoKey && toEmail) {
    try {
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": brevoKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: { name: "Margin Website", email: fromEmail },
          to: [{ email: toEmail }],
          ...(replyTo ? { replyTo: { email: replyTo } } : {}),
          subject,
          textContent: text,
          htmlContent: html,
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (res.ok) {
        delivered = true;
      } else {
        const errText = await res.text().catch(() => "");
        if (res.status === 400 && /replyto|email/i.test(errText)) rejectedEmail = true;
        console.error("[notify-brevo]", res.status, errText);
      }
    } catch (err) {
      console.error("[notify-brevo]", err);
    }
  }

  const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!delivered && web3Key) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          from_name: "Margin Website",
          subject,
          message: text,
          ...(replyTo ? { replyto: replyTo, email: replyTo } : {}),
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (res.ok && data.success) delivered = true;
      else console.error("[notify-web3forms]", res.status, data);
    } catch (err) {
      console.error("[notify-web3forms]", err);
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    (process.env.NOTIFY_FROM_EMAIL && !/@(outlook|hotmail|live|gmail|yahoo)\./i.test(process.env.NOTIFY_FROM_EMAIL)
      ? process.env.NOTIFY_FROM_EMAIL.trim()
      : "onboarding@resend.dev");
  if (!delivered && resendKey && toEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: `Margin <${resendFrom}>`,
          to: [toEmail],
          ...(replyTo ? { reply_to: replyTo } : {}),
          subject,
          text,
          html,
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (res.ok) {
        delivered = true;
      } else {
        const errText = await res.text().catch(() => "");
        if ((res.status === 400 || res.status === 422) && /reply_to|validation_error/i.test(errText)) {
          rejectedEmail = true;
        }
        console.error("[notify-resend]", res.status, errText);
      }
    } catch (err) {
      console.error("[notify-resend]", err);
    }
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: `**${subject}**\n${text}`, text: `${subject}\n\n${text}`, subject, replyTo }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (res.ok) delivered = true;
    } catch (err) {
      console.error("[notify-webhook]", err);
    }
  }

  return delivered ? { ok: true } : { ok: false, rejectedEmail };
}
