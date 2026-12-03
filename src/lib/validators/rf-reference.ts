/**
 * ISO 11649 Structured Creditor Reference ("RF reference").
 * Format: "RF" + 2 check digits + 1–21 alphanumeric characters (max 25 total).
 * Valid when (reference moved to the end, letters → 10–35) mod 97 === 1.
 */
export function isValidRFReference(input: string): boolean {
  const ref = input.replace(/\s+/g, '').toUpperCase();
  if (!/^RF\d{2}[A-Z0-9]{1,21}$/.test(ref)) return false;
  const rearranged = ref.slice(4) + ref.slice(0, 4);
  const numeric = rearranged.replace(/[A-Z]/g, (ch) => String(ch.charCodeAt(0) - 55));
  let remainder = 0;
  for (const ch of numeric) remainder = (remainder * 10 + Number(ch)) % 97;
  return remainder === 1;
}
