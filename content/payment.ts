/**
 * Where buyers pay. Left empty on purpose: an invented handle could belong to someone else.
 * paypal: the PayPal.me name (paypal.me/<name>). upi: the UPI ID (name@bank). upiName: the payee name UPI apps show.
 */
export const payment = { paypal: "", upi: "", upiName: "" };

export const paypalUrl = (usd: number) => (payment.paypal ? `https://paypal.me/${payment.paypal}/${usd}USD` : null);

/** Opens a UPI app on phones. `note` shows on the payment. */
export const upiUrl = (inr: number, note: string) =>
  payment.upi
    ? `upi://pay?pa=${encodeURIComponent(payment.upi)}&pn=${encodeURIComponent(payment.upiName)}&am=${inr}&cu=INR&tn=${encodeURIComponent(note)}`
    : null;
