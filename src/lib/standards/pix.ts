import { validatePIXKey, normalizePIXKey } from '@/lib/validators/pix';

export type PIXData = {
  pixKey: string;
  merchantName: string;    // max 25 chars
  merchantCity: string;    // max 15 chars
  amount?: number;         // in BRL, optional
  transactionId?: string;  // max 25 chars, alphanumeric
  description?: string;    // max 72 chars
};

// ── EMV TLV helpers ───────────────────────────────────────────────────────────

/** Builds a single EMV TLV element: {id}{length_2digits}{value} */
function buildTLV(id: string, value: string): string {
  const length = String(value.length).padStart(2, '0');
  return `${id}${length}${value}`;
}

// ── CRC16-CCITT (polynomial 0x1021, init 0xFFFF) ─────────────────────────────

function crc16CCITT(data: string): string {
  let crc = 0xffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

// ── Text normalisation ────────────────────────────────────────────────────────

/** Plain-ASCII uppercase: "São Paulo" → "SAO PAULO". Non-ASCII leftovers are dropped. */
export function toPixAscii(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, '')
    .toUpperCase()
    .trim();
}

const PIX_GUI = 'br.gov.bcb.pix';

/** Length of the tag 26 value for a given key and optional infoAdicional (max 99). */
export function pixMerchantAccountLength(key: string, description?: string): number {
  const desc = description?.trim() ?? '';
  return 4 + PIX_GUI.length + 4 + key.length + (desc ? 4 + desc.length : 0);
}

// ── Payload generator ─────────────────────────────────────────────────────────

/**
 * Generates a static PIX QR Code payload following the BCB "Manual de Padrões
 * para Iniciação do Pix".
 *
 * Field reference:
 *   ID 00 – Payload Format Indicator ("01")
 *   (ID 01 omitted — "12" is reserved for single-use dynamic codes; ours are static)
 *   ID 26 – Merchant Account Information
 *     ID 00 – GUI "br.gov.bcb.pix"
 *     ID 01 – PIX key (normalised)
 *     ID 02 – infoAdicional (optional; tag 26 total ≤ 99 chars)
 *   ID 52 – Merchant Category Code ("0000")
 *   ID 53 – Transaction Currency ("986" = BRL)
 *   ID 54 – Transaction Amount (optional)
 *   ID 58 – Country Code ("BR")
 *   ID 59 – Merchant Name (ASCII uppercase, max 25)
 *   ID 60 – Merchant City (ASCII uppercase, max 15)
 *   ID 62 – Additional Data: 05 = txid (A–Z a–z 0–9, max 25) or "***"
 *   ID 63 – CRC16-CCITT-FALSE (poly 0x1021, init 0xFFFF)
 */
export function generatePIXPayload(data: PIXData): string {
  const pixKey = normalizePIXKey(data.pixKey);
  const merchantName = toPixAscii(data.merchantName).slice(0, 25);
  const merchantCity = toPixAscii(data.merchantCity).slice(0, 15);
  const hasAmount = data.amount !== undefined && data.amount > 0;

  // ID 26 – Merchant Account Information (description trimmed to the 99-char budget)
  let mchAcct = buildTLV('00', PIX_GUI);
  mchAcct += buildTLV('01', pixKey);
  const descBudget = 99 - mchAcct.length - 4;
  const description = (data.description?.trim() ?? '').slice(0, Math.max(0, Math.min(72, descBudget)));
  if (description) {
    mchAcct += buildTLV('02', description);
  }

  // ID 62 – txid (only A–Z a–z 0–9), "***" if none
  const txid = (data.transactionId ?? '').replace(/[^A-Za-z0-9]/g, '').slice(0, 25) || '***';
  const addlData = buildTLV('05', txid);

  const parts: string[] = [
    buildTLV('00', '01'),                      // Payload Format Indicator
    buildTLV('26', mchAcct),                   // Merchant Account Information
    buildTLV('52', '0000'),                    // Merchant Category Code
    buildTLV('53', '986'),                     // Transaction Currency (BRL)
  ];

  if (hasAmount) {
    parts.push(buildTLV('54', data.amount!.toFixed(2)));
  }

  parts.push(
    buildTLV('58', 'BR'),                      // Country Code
    buildTLV('59', merchantName),              // Merchant Name
    buildTLV('60', merchantCity),              // Merchant City
    buildTLV('62', addlData),                  // Additional Data Field
  );

  // CRC placeholder: "6304" triggers the checksum computation
  const payloadBeforeCRC = parts.join('') + '6304';
  const crc = crc16CCITT(payloadBeforeCRC);

  return payloadBeforeCRC + crc;
}

// ── Validator ─────────────────────────────────────────────────────────────────

export function validatePIXData(data: PIXData): Record<string, string> {
  const errors: Record<string, string> = {};

  // pixKey
  if (!data.pixKey.trim()) {
    errors.pixKey = 'PIX key is required';
  } else {
    const result = validatePIXKey(data.pixKey);
    if (!result.valid) {
      errors.pixKey = result.error ?? 'Invalid PIX key';
    }
  }

  // merchantName
  if (!data.merchantName.trim()) {
    errors.merchantName = 'Recipient name is required';
  } else if (!toPixAscii(data.merchantName)) {
    errors.merchantName = 'Name must contain Latin letters';
  } else if (toPixAscii(data.merchantName).length > 25) {
    errors.merchantName = 'Name must not exceed 25 characters';
  }

  // merchantCity
  if (!data.merchantCity.trim()) {
    errors.merchantCity = 'City is required';
  } else if (!toPixAscii(data.merchantCity)) {
    errors.merchantCity = 'City must contain Latin letters';
  } else if (toPixAscii(data.merchantCity).length > 15) {
    errors.merchantCity = 'City must not exceed 15 characters';
  }

  // amount (optional)
  if (data.amount !== undefined && data.amount !== null && String(data.amount) !== '') {
    if (data.amount <= 0) {
      errors.amount = 'Amount must be greater than 0';
    } else if (data.amount > 999_999.99) {
      errors.amount = 'Amount exceeds maximum (R$ 999,999.99)';
    }
  }

  // description (optional) — shares the 99-char tag 26 budget with the key
  if (data.description && data.description.trim().length > 72) {
    errors.description = 'Description must not exceed 72 characters';
  } else if (data.description?.trim() && data.pixKey.trim() && !errors.pixKey) {
    const total = pixMerchantAccountLength(normalizePIXKey(data.pixKey), data.description);
    if (total > 99) {
      const max = data.description.trim().length - (total - 99);
      errors.description = max > 0
        ? `Description too long for this key — max ${max} characters`
        : 'This key leaves no room for a description';
    }
  }

  // transactionId (optional, alphanumeric + spaces)
  if (data.transactionId) {
    if (data.transactionId.length > 25) {
      errors.transactionId = 'Transaction ID must not exceed 25 characters';
    } else if (!/^[a-zA-Z0-9]+$/.test(data.transactionId)) {
      errors.transactionId = 'Transaction ID may only contain A–Z, a–z and 0–9 (no spaces)';
    }
  }

  return errors;
}
