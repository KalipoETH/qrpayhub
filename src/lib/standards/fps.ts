import { validateFPSKey, normaliseHKMobile, type FPSKeyType } from '@/lib/validators/fps';

export type { FPSKeyType };

export type FPSData = {
  fpsKey: string;
  merchantName: string;       // max 25 chars
  merchantCity?: string;      // default "Hong Kong", max 15 chars
  amount?: number;            // HKD or CNY, max 2 decimal places
  currency: 'HKD' | 'CNY';
  /** Tag 62 sub-tag 05 (reference label), max 25 */
  referenceId?: string;
  /** Tag 62 sub-tag 01 (bill number), max 25 */
  memo?: string;
};

export const FPS_GUID = 'hk.com.hkicl';

// ── EMV TLV helpers ───────────────────────────────────────────────────────────

function buildTLV(id: string, value: string): string {
  return `${id}${String(value.length).padStart(2, '0')}${value}`;
}

// ── CRC16-CCITT-FALSE (poly 0x1021, init 0xFFFF) over UTF-8 bytes ────────────

function crc16CCITT(data: string): string {
  const bytes = new TextEncoder().encode(data);
  let crc = 0xffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i] << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

// ── Mappings ──────────────────────────────────────────────────────────────────

/** Tag 26 sub-tag that carries each proxy type (exactly one is written). */
const PROXY_SUBTAG: Record<FPSKeyType, string> = {
  fps_id: '02',
  mobile: '03',
  email:  '04',
};

const CURRENCY_CODE: Record<'HKD' | 'CNY', string> = {
  HKD: '344',
  CNY: '156',
};

export function normaliseFPSKey(key: string, type: FPSKeyType): string {
  switch (type) {
    case 'mobile':
      return normaliseHKMobile(key) ?? key.trim();
    case 'email':
      return key.trim();
    default:
      return key.trim().replace(/[\s-]/g, '');
  }
}

/** EMV amount: no trailing zeros ("100", "88.5", "12.34"). */
function formatAmount(amount: number): string {
  return amount.toFixed(2).replace(/\.?0+$/, '');
}

// ── Payload generator ─────────────────────────────────────────────────────────

/**
 * Generates an FPS QR payload (HKICL Common QR Code, EMV Merchant Presented Mode).
 *
 *   00 – Payload Format Indicator "01"
 *   01 – Point of Initiation "11". hkqr-fps keeps "11" even when an amount
 *        is set (a reusable code with a fixed amount); "12" would mark a
 *        single-use code, which a self-made code can't guarantee.
 *   26 – FPS merchant account information
 *          00 = "hk.com.hkicl"
 *          01 = participant (bank) code, 3 digits — optional, not written
 *          02 = FPS ID | 03 = mobile "+852-XXXXXXXX" | 04 = email  (exactly one)
 *   52 – MCC "0000"
 *   53 – Currency "344" HKD | "156" CNY
 *   54 – Amount (optional)
 *   58 – "HK"
 *   59 – Merchant name
 *   60 – Merchant city
 *   62 – Additional data (only if entered): 01 bill number, 05 reference label
 *   63 – CRC16-CCITT-FALSE
 */
export function generateFPSPayload(data: FPSData): string {
  const keyType = validateFPSKey(data.fpsKey).type!;
  const proxy   = normaliseFPSKey(data.fpsKey, keyType);
  const name    = data.merchantName.trim().toUpperCase().slice(0, 25);
  const city    = (data.merchantCity?.trim() || 'Hong Kong').slice(0, 15);
  const hasAmount = data.amount !== undefined && data.amount > 0;

  const mchAcct = buildTLV('00', FPS_GUID) + buildTLV(PROXY_SUBTAG[keyType], proxy);

  const bill = (data.memo ?? '').trim().slice(0, 25);
  const ref  = (data.referenceId ?? '').trim().slice(0, 25);
  const addlData = (bill ? buildTLV('01', bill) : '') + (ref ? buildTLV('05', ref) : '');

  const parts: string[] = [
    buildTLV('00', '01'),
    buildTLV('01', '11'),
    buildTLV('26', mchAcct),
    buildTLV('52', '0000'),
    buildTLV('53', CURRENCY_CODE[data.currency]),
  ];
  if (hasAmount) parts.push(buildTLV('54', formatAmount(data.amount!)));
  parts.push(buildTLV('58', 'HK'), buildTLV('59', name), buildTLV('60', city));
  if (addlData) parts.push(buildTLV('62', addlData));

  const body = parts.join('') + '6304';
  return body + crc16CCITT(body);
}

// ── Validator ─────────────────────────────────────────────────────────────────

export function validateFPSData(data: FPSData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.fpsKey.trim()) {
    errors.fpsKey = 'FPS key is required';
  } else {
    const result = validateFPSKey(data.fpsKey);
    if (!result.valid) errors.fpsKey = result.error ?? 'Invalid FPS key';
  }

  if (!data.merchantName.trim()) {
    errors.merchantName = 'Payee name is required';
  } else if (data.merchantName.trim().length > 25) {
    errors.merchantName = 'Name must not exceed 25 characters';
  }

  if (data.amount !== undefined && data.amount !== null && !Number.isNaN(data.amount)) {
    if (data.amount <= 0) {
      errors.amount = 'Amount must be greater than 0';
    } else if (data.amount > 9_999_999.99) {
      errors.amount = 'Amount exceeds maximum';
    } else if (Math.abs(Math.round(data.amount * 100) - data.amount * 100) > 1e-6) {
      errors.amount = 'Amount can have at most 2 decimal places';
    }
  }

  if (data.memo && data.memo.trim().length > 25) {
    errors.memo = 'Bill number must not exceed 25 characters';
  }
  if (data.referenceId && data.referenceId.trim().length > 25) {
    errors.referenceId = 'Reference must not exceed 25 characters';
  }

  return errors;
}
