import { validateIBAN } from '@/lib/validators/iban';
import { isValidRFReference } from '@/lib/validators/rf-reference';

export type GiroCodeData = {
  iban: string;
  name: string;
  amount?: number;
  reference?: string;
  bic?: string;
};

/** SEPA countries outside the EEA: the BIC is mandatory for these IBANs (EPC069-12). */
export const NON_EEA_SEPA_COUNTRIES = ['CH', 'GB', 'GI', 'MC', 'SM', 'VA', 'AD', 'AL', 'MD', 'ME', 'MK', 'RS'];

export const GIROCODE_MAX_BYTES = 331;

const BIC_RE = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/;

export function bicRequired(iban: string): boolean {
  return NON_EEA_SEPA_COUNTRIES.includes(iban.replace(/\s+/g, '').slice(0, 2).toUpperCase());
}

export function giroCodeByteLength(payload: string): number {
  return new TextEncoder().encode(payload).length;
}

/**
 * Generates an EPC069-12 (v3.0) SEPA Credit Transfer QR payload ("GiroCode"), version 002.
 *
 *  1 Service tag      BCD
 *  2 Version          002
 *  3 Character set    1 (UTF-8)
 *  4 Identification   SCT
 *  5 BIC              optional in the EEA, mandatory for non-EEA SEPA countries
 *  6 Name             max 70
 *  7 IBAN
 *  8 Amount           "EUR" + 0.01–999999999.99, or empty
 *  9 Purpose          max 4 (not used here)
 * 10 Structured ref.  ISO 11649 RF creditor reference, max 35
 * 11 Unstructured     free text, max 140 (only if line 10 is empty)
 * 12 Info             beneficiary-to-originator info, max 70 (not used here)
 *
 * Lines are separated by LF. The last populated element is NOT followed by a
 * separator, so trailing empty elements are dropped.
 */
export function generateGiroCodePayload(data: GiroCodeData): string {
  const iban = data.iban.replace(/\s+/g, '').toUpperCase();
  const name = data.name.replace(/[\r\n]+/g, ' ').trim().slice(0, 70);
  const bic = (data.bic ?? '').replace(/\s+/g, '').toUpperCase();
  const amountStr =
    data.amount && data.amount > 0
      ? `EUR${data.amount.toFixed(2)}`
      : '';
  const reference = (data.reference ?? '').replace(/[\r\n]+/g, ' ').trim();
  const isRF = isValidRFReference(reference);

  const lines = [
    'BCD',
    '002',
    '1',
    'SCT',
    bic,
    name,
    iban,
    amountStr,
    '',                                              // purpose code
    isRF ? reference.replace(/\s+/g, '').toUpperCase() : '', // structured remittance (RF)
    isRF ? '' : reference.slice(0, 140),             // unstructured remittance
  ];

  // No separator after the last populated element
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines.join('\n');
}

export type GiroCodeErrors = Record<string, string>;

/**
 * Returns a map of field names to error messages.
 * An empty object means the data is valid.
 */
export function validateGiroCodeData(data: GiroCodeData): GiroCodeErrors {
  const errors: GiroCodeErrors = {};

  // name
  if (!data.name.trim()) {
    errors.name = 'Recipient name is required';
  } else if (data.name.length > 70) {
    errors.name = 'Name must not exceed 70 characters';
  }

  // iban
  if (!data.iban.trim()) {
    errors.iban = 'IBAN is required';
  } else {
    const result = validateIBAN(data.iban);
    if (!result.valid) {
      errors.iban = result.error ?? 'Invalid IBAN';
    }
  }

  // amount (optional)
  if (data.amount !== undefined && data.amount !== null) {
    if (data.amount <= 0) {
      errors.amount = 'Amount must be greater than 0';
    } else if (data.amount < 0.01) {
      errors.amount = 'Amount must be at least 0.01';
    } else if (data.amount > 999_999_999.99) {
      errors.amount = 'Amount exceeds the maximum allowed value';
    }
  }

  // reference (optional): RF creditor reference → structured line, else free text
  if (data.reference && data.reference.trim().length > 140) {
    errors.reference = 'Reference must not exceed 140 characters';
  } else if (data.reference?.trim().toUpperCase().startsWith('RF') && /^RF\d{2}[A-Z0-9 ]+$/i.test(data.reference.trim())
    && !isValidRFReference(data.reference)) {
    errors.reference = 'This looks like an RF creditor reference but the check digits are wrong';
  }

  // BIC: mandatory for non-EEA SEPA IBANs, optional otherwise; format 8 or 11
  const bic = (data.bic ?? '').replace(/\s+/g, '').toUpperCase();
  if (bic && !BIC_RE.test(bic)) {
    errors.bic = 'BIC must have 8 or 11 characters (e.g. DEUTDEFF or DEUTDEFF500)';
  } else if (!bic && !errors.iban && data.iban.trim() && bicRequired(data.iban)) {
    errors.bic = 'BIC is required for IBANs from SEPA countries outside the EEA (e.g. CH, GB)';
  }

  // Payload size (UTF-8 bytes)
  if (!Object.keys(errors).length) {
    const bytes = giroCodeByteLength(generateGiroCodePayload(data));
    if (bytes > GIROCODE_MAX_BYTES) {
      errors.reference = `QR content is ${bytes} bytes — the maximum is ${GIROCODE_MAX_BYTES}. Shorten name or reference.`;
    }
  }

  return errors;
}
