/**
 * Booking is by email: the reply carries the UPI details, so no UPI ID (it contains a phone number) is ever on the site.
 * The sales address, kept only here so it can be swapped. Set it to "" and the buttons read "Payment opens soon".
 */
export const bookingEmail: string = "ankitsah.design@outlook.com";

export function bookingUrl(subject: string, lines: string[]) {
  if (!bookingEmail) return null;
  const body = lines.map((l) => `${l}: `).join("\n");
  return `mailto:${bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const startFreeUrl = bookingUrl("Ask for access", ["Name", "What you want to review"]);
export const claimUrl = bookingUrl("Claim a lifetime seat", ["Name", "Website or portfolio"]);
export const claimStudioUrl = bookingUrl("Claim a lifetime Studio seat", ["Name", "Website or portfolio", "Team size"]);
