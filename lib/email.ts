const LOCAL_PART_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i;
const DOMAIN_LABEL_RE = /^[a-z0-9-]+$/i;
const TLD_RE = /^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i;

/**
 * Validates an email address and returns a plain-English message naming the exact problem,
 * or null when the address is formatted properly. Shared across client forms and API routes.
 */
export function getEmailValidationError(value: unknown): string | null {
  if (typeof value !== "string") {
    return "Enter your email address (example: name@studio.com).";
  }

  const email = value.trim();
  if (!email) {
    return "Enter your email address (example: name@studio.com).";
  }
  if (/\s/.test(email)) {
    return "Remove spaces from your email address.";
  }
  if (email.length > 254) {
    return "That email address is too long (maximum 254 characters).";
  }

  const atIndex = email.indexOf("@");
  if (atIndex === -1) {
    return 'Your email is missing an "@" symbol (example: name@studio.com).';
  }
  if (email.indexOf("@", atIndex + 1) !== -1) {
    return 'Your email can only have one "@" symbol.';
  }

  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);

  if (!local) {
    return 'Enter the part before "@" (example: name@studio.com).';
  }
  if (!domain) {
    return 'Enter a domain after "@" (example: name@studio.com).';
  }
  if (local.length > 64) {
    return 'The part before "@" is too long.';
  }
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return 'Check for extra or misplaced dots before "@".';
  }
  if (!LOCAL_PART_RE.test(local)) {
    return 'Remove unsupported characters before "@" in your email.';
  }

  if (!domain.includes(".")) {
    return 'Add a domain ending after "@" (for example, .com or .in).';
  }
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) {
    return "Check for extra or misplaced dots in the email domain.";
  }

  const labels = domain.split(".");
  for (const label of labels) {
    if (!label || label.length > 63 || label.startsWith("-") || label.endsWith("-") || !DOMAIN_LABEL_RE.test(label)) {
      return 'Check the domain after "@" for typos (example: name@studio.com).';
    }
  }

  const tld = labels[labels.length - 1];
  if (!TLD_RE.test(tld)) {
    return `The email ending ".${tld}" looks incomplete—use an ending like .com or .in.`;
  }

  return null;
}

export function isValidEmail(value: unknown): value is string {
  return getEmailValidationError(value) === null;
}
