import { validateSwissIBAN, validateSwissQRReference, isQRIBAN } from '@/lib/validators/swiss-qr';

/**
 * Structured address (AdrTp "S"). Since 22 November 2025 the combined address
 * type "K" is no longer permitted (SIX Implementation Guidelines QR-bill v2.3).
 */
export type SwissAddress = {
  name: string;            // max 70, required
  street?: string;         // max 70
  buildingNumber?: string; // max 16
  postalCode: string;      // max 16, required
  town: string;            // max 35, required
  country: string;         // ISO 3166-1 alpha-2, required
};

export type SwissQRData = {
  iban: string;
  creditor: SwissAddress;
  amount?: number;          // optional, 0.01–999,999,999.99
  currency: 'CHF' | 'EUR';
  /** Ultimate debtor (payer). Omitted / all empty → the debtor block stays empty. */
  debtor?: Partial<SwissAddress>;
  referenceType: 'QRR' | 'SCOR' | 'NON';
  reference?: string;       // QRR: 27 digits · SCOR: ISO 11649 RF reference · NON: empty
  message?: string;         // unstructured message, max 140
};

export const SWISS_QR_MAX_LENGTH = 997;

/**
 * Keeps text to printable characters on a single line. Umlauts and accents are
 * kept (v2.3 extended character set); line breaks and control characters are
 * replaced so they can't break the line-based structure.
 */
export function cleanSwissText(text: string | undefined, max: number): string {
  return (text ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
    .trim()
    .slice(0, max);
}

function addressLines(a: SwissAddress): string[] {
  return [
    'S',
    cleanSwissText(a.name, 70),
    cleanSwissText(a.street, 70),
    cleanSwissText(a.buildingNumber, 16),
    cleanSwissText(a.postalCode, 16),
    cleanSwissText(a.town, 35),
    a.country.trim().toUpperCase(),
  ];
}

const EMPTY_ADDRESS = ['', '', '', '', '', '', ''];

/** True if the user entered any payer field (country alone doesn't count). */
export function hasDebtor(d?: Partial<SwissAddress>): boolean {
  if (!d) return false;
  return [d.name, d.street, d.buildingNumber, d.postalCode, d.town].some((v) => !!v?.trim());
}

/**
 * Generates a Swiss QR-bill payload (SPC, version 0200, coding type 1).
 * Elements are separated by LF; the last element ("EPD") has no trailing separator.
 */
export function generateSwissQRPayload(data: SwissQRData): string {
  const iban = data.iban.replace(/\s+/g, '').toUpperCase();
  const amountStr =
    data.amount !== undefined && data.amount > 0 ? data.amount.toFixed(2) : '';

  const lines = [
    'SPC',                                   // QRType
    '0200',                                  // Version
    '1',                                     // Coding type (UTF-8)
    iban,                                    // Creditor account
    ...addressLines(data.creditor),          // Creditor (AdrTp S + 6 fields)
    ...EMPTY_ADDRESS,                        // Ultimate creditor (reserved, empty)
    amountStr,                               // Amount or empty
    data.currency,                           // CHF | EUR
    ...(hasDebtor(data.debtor)               // Ultimate debtor (S block or empty)
      ? addressLines({
          name: data.debtor!.name ?? '',
          street: data.debtor!.street,
          buildingNumber: data.debtor!.buildingNumber,
          postalCode: data.debtor!.postalCode ?? '',
          town: data.debtor!.town ?? '',
          country: data.debtor!.country ?? '',
        })
      : EMPTY_ADDRESS),
    data.referenceType,                      // QRR | SCOR | NON
    data.referenceType === 'NON' ? '' : (data.reference ?? '').replace(/\s+/g, '').toUpperCase(),
    cleanSwissText(data.message, 140),       // Unstructured message
    'EPD',                                   // Trailer
  ];

  return lines.join('\n');
}

// ── Validation ────────────────────────────────────────────────────────────────

function validateAddress(
  a: Partial<SwissAddress>,
  prefix: 'creditor' | 'debtor',
  errors: Record<string, string>,
) {
  const req = (key: keyof SwissAddress, label: string, max: number) => {
    const v = (a[key] ?? '').trim();
    if (!v) errors[`${prefix}.${key}`] = `${label} is required`;
    else if (v.length > max) errors[`${prefix}.${key}`] = `${label} must not exceed ${max} characters`;
  };
  const opt = (key: keyof SwissAddress, label: string, max: number) => {
    const v = (a[key] ?? '').trim();
    if (v.length > max) errors[`${prefix}.${key}`] = `${label} must not exceed ${max} characters`;
  };
  req('name', 'Name', 70);
  opt('street', 'Street', 70);
  opt('buildingNumber', 'Building number', 16);
  req('postalCode', 'Postal code', 16);
  req('town', 'Town', 35);
  const country = (a.country ?? '').trim();
  if (!/^[A-Za-z]{2}$/.test(country)) errors[`${prefix}.country`] = 'Country must be a 2-letter code';
}

export function validateSwissQRData(data: SwissQRData): Record<string, string> {
  const errors: Record<string, string> = {};

  // IBAN
  if (!data.iban.trim()) {
    errors.iban = 'IBAN is required';
  } else {
    const result = validateSwissIBAN(data.iban);
    if (!result.valid) errors.iban = result.error ?? 'Invalid Swiss IBAN';
  }

  // Addresses
  validateAddress(data.creditor, 'creditor', errors);
  if (hasDebtor(data.debtor)) validateAddress(data.debtor!, 'debtor', errors);

  // Amount (optional)
  if (data.amount !== undefined && data.amount !== null && !Number.isNaN(data.amount)) {
    if (data.amount <= 0) {
      errors.amount = 'Amount must be greater than 0';
    } else if (data.amount > 999_999_999.99) {
      errors.amount = 'Amount must not exceed 999,999,999.99';
    } else if (Math.abs(Math.round(data.amount * 100) - data.amount * 100) > 1e-6) {
      errors.amount = 'Amount can have at most 2 decimal places';
    }
  }

  // Reference vs. IBAN type
  const qrIban = !errors.iban && isQRIBAN(data.iban);
  if (data.referenceType === 'QRR' && !errors.iban && !qrIban) {
    errors.referenceType = 'A QR reference (QRR) requires a QR-IBAN (institution ID 30000–31999)';
  }
  if (data.referenceType !== 'QRR' && qrIban) {
    errors.referenceType = 'A QR-IBAN can only be used with a QR reference (QRR)';
  }
  if (data.referenceType !== 'NON') {
    if (!data.reference?.trim()) {
      errors.reference = 'Reference is required for the selected reference type';
    } else {
      const result = validateSwissQRReference(data.reference);
      if (!result.valid) errors.reference = result.error ?? 'Invalid reference';
      else if (result.type !== data.referenceType) {
        errors.reference = `Reference format does not match type ${data.referenceType}`;
      }
    }
  }

  // Message
  if (data.message && data.message.trim().length > 140) {
    errors.message = 'Message must not exceed 140 characters';
  }

  // Total length
  if (!Object.keys(errors).length && generateSwissQRPayload(data).length > SWISS_QR_MAX_LENGTH) {
    errors.message = `The QR content exceeds ${SWISS_QR_MAX_LENGTH} characters — shorten the message or addresses`;
  }

  return errors;
}
