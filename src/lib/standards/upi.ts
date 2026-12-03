import { validateUPIId, validateUPIAmount } from '@/lib/validators/upi';

export type UPIData = {
  payeeVPA: string;         // UPI ID e.g. "merchant@okhdfc"
  payeeName: string;        // Payee display name
  amount?: number;          // in INR, optional
  transactionNote?: string; // max 50 chars
  merchantCode?: string;    // optional MCC
  transactionRef?: string;  // optional reference
};

/**
 * Generates a UPI deep link payload (standard across all UPI apps).
 * Spec: NPCI UPI Linking Specification v1.6
 */
export function generateUPIPayload(data: UPIData): string {
  // Built manually: every value is percent-encoded once; empty params are omitted.
  // '@' stays literal in pa (as in NPCI examples); a validated VPA has no other reserved characters.
  const parts: string[] = [`pa=${encodeURIComponent(data.payeeVPA.trim()).replace(/%40/g, '@')}`];

  if (data.payeeName.trim()) parts.push(`pn=${encodeURIComponent(data.payeeName.trim())}`);
  if (data.amount !== undefined && data.amount > 0) parts.push(`am=${data.amount.toFixed(2)}`);
  parts.push('cu=INR');
  if (data.transactionNote?.trim()) {
    parts.push(`tn=${encodeURIComponent(data.transactionNote.trim().slice(0, 50))}`);
  }
  if (data.merchantCode?.trim()) parts.push(`mc=${encodeURIComponent(data.merchantCode.trim())}`);
  if (data.transactionRef?.trim()) parts.push(`tr=${encodeURIComponent(data.transactionRef.trim())}`);

  return `upi://pay?${parts.join('&')}`;
}

/**
 * App-specific schemes (phonepe://, tez://, paytmmp://) are not publicly
 * documented as stable, so we only use the generic upi://pay intent: on Android
 * it opens the default UPI app or shows an app chooser.
 */
export function getUPIIntentLink(data: UPIData): string {
  return generateUPIPayload(data);
}

export function validateUPIData(data: UPIData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.payeeVPA.trim()) {
    errors.payeeVPA = 'UPI ID is required';
  } else {
    const result = validateUPIId(data.payeeVPA);
    if (!result.valid) {
      errors.payeeVPA = result.error ?? 'Invalid UPI ID';
    }
  }

  if (!data.payeeName.trim()) {
    errors.payeeName = 'Recipient name is required';
  } else if (data.payeeName.length > 50) {
    errors.payeeName = 'Name must not exceed 50 characters';
  }

  if (data.amount !== undefined && data.amount !== null && String(data.amount) !== '') {
    const result = validateUPIAmount(data.amount);
    if (!result.valid) {
      errors.amount = result.error ?? 'Invalid amount';
    }
  }

  if (data.transactionNote && data.transactionNote.length > 50) {
    errors.transactionNote = 'Note must not exceed 50 characters';
  }

  if (data.merchantCode?.trim() && !/^\d{4}$/.test(data.merchantCode.trim())) {
    errors.merchantCode = 'Merchant category code must be 4 digits';
  }

  if (data.transactionRef?.trim() && data.transactionRef.trim().length > 35) {
    errors.transactionRef = 'Reference must not exceed 35 characters';
  }

  return errors;
}
