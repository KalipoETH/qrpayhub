/**
 * Shared static → dynamic amount converter for EMV Merchant Presented Mode QR codes.
 *
 * Used for standards where a working code can't be built from a phone number
 * because it carries issuer/acquirer data only the merchant's bank can issue
 * (QRIS, QR Ph, DuitNow). The merchant brings their own static code and we:
 *   - set tag 01 (Point of Initiation) to the profile's dynamic value (insert after
 *     tag 00 if missing; an existing "12" is left as is),
 *   - set or replace tag 54 (Transaction Amount), in ascending tag order,
 *   - recompute tag 63 (CRC16-CCITT-FALSE).
 * Every other data object is copied byte for byte.
 */

// ── Profile ───────────────────────────────────────────────────────────────────

export type EMVIdentifier = {
  /** Tag range (inclusive) in which a template with this GUID/AID may appear. */
  tags: [number, number];
  /** Value of sub-tag 00 (case-insensitive). */
  guid: string;
};

export type EMVProfile = {
  /** Display name used in error messages, e.g. "QR Ph". */
  name: string;
  /** Tag 58 */
  countryCode: string;
  /** Tag 53 (ISO 4217 numeric) */
  currency: string;
  /** Tag 00 payload format indicator ("01"; DuitNow uses "02"). */
  tag00: string;
  /** At least one template must carry one of these identifiers. */
  identifiers: EMVIdentifier[];
  /** "integer" → "25000"; "decimal2" → "150.00" */
  amountFormat: 'integer' | 'decimal2';
  /**
   * Tag 01 value written when an amount is added. "12" (dynamic) is the EMV
   * default; DuitNow keeps "11" because PayNet's own examples carry an amount
   * with 11. An input that already has "12" keeps it either way.
   */
  dynamicPOI: '11' | '12';
};

// ── TLV parsing ───────────────────────────────────────────────────────────────

export type TLV = {
  id: string;
  value: string;
  /** The exact source text of this data object (id + length + value). */
  raw: string;
};

/** Parses a flat EMV TLV string. Returns null if the structure is broken. */
export function parseTLV(input: string): TLV[] | null {
  const out: TLV[] = [];
  let i = 0;
  while (i < input.length) {
    if (i + 4 > input.length) return null;
    const id = input.slice(i, i + 2);
    const lenStr = input.slice(i + 2, i + 4);
    if (!/^\d{2}$/.test(id) || !/^\d{2}$/.test(lenStr)) return null;
    const len = parseInt(lenStr, 10);
    const end = i + 4 + len;
    if (end > input.length) return null;
    out.push({ id, value: input.slice(i + 4, end), raw: input.slice(i, end) });
    i = end;
  }
  return out;
}

/** Tags whose value is itself a TLV template. */
export function isTemplateId(id: string): boolean {
  const n = parseInt(id, 10);
  return (n >= 26 && n <= 51) || n === 62;
}

export function subValue(template: TLV[] | null | undefined, subId: string): string | undefined {
  return template?.find((t) => t.id === subId)?.value;
}

// ── CRC16-CCITT-FALSE (poly 0x1021, init 0xFFFF) over UTF-8 bytes ────────────

export function crc16CCITTFalse(data: string): string {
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

// ── Parse & verify ────────────────────────────────────────────────────────────

export type EMVErrorCode = 'empty' | 'damaged' | 'wrong_standard';

export type EMVMatch = {
  /** The template that carried the profile identifier. */
  tag: string;
  guid: string;
  sub: TLV[];
};

export type EMVParseResult =
  | { ok: true; tlvs: TLV[]; get: (id: string) => TLV | undefined; matches: EMVMatch[] }
  | { ok: false; error: EMVErrorCode };

/**
 * Checks structure (tag 00 first, 63 last, nested templates parse, CRC valid)
 * and that the code belongs to the profile (country, currency, identifier).
 */
export function parseEMV(payload: string, profile: EMVProfile): EMVParseResult {
  const input = payload.trim();
  if (!input) return { ok: false, error: 'empty' };

  const tlvs = parseTLV(input);
  if (!tlvs || tlvs.length < 2 || tlvs[0].id !== '00') return { ok: false, error: 'damaged' };
  const last = tlvs[tlvs.length - 1];
  if (last.id !== '63' || last.value.length !== 4 || tlvs.slice(0, -1).some((t) => t.id === '63')) {
    return { ok: false, error: 'damaged' };
  }
  for (const t of tlvs) {
    if (isTemplateId(t.id) && parseTLV(t.value) === null) return { ok: false, error: 'damaged' };
  }
  if (crc16CCITTFalse(input.slice(0, -4)) !== last.value.toUpperCase()) {
    return { ok: false, error: 'damaged' };
  }

  const get = (id: string) => tlvs.find((t) => t.id === id);
  if (tlvs[0].value !== profile.tag00) return { ok: false, error: 'wrong_standard' };
  if (get('58')?.value !== profile.countryCode) return { ok: false, error: 'wrong_standard' };
  const currency = get('53')?.value;
  if (currency !== undefined && currency !== profile.currency) return { ok: false, error: 'wrong_standard' };

  const matches: EMVMatch[] = [];
  for (const t of tlvs) {
    const n = parseInt(t.id, 10);
    const sub = parseTLV(t.value);
    const guid = subValue(sub, '00');
    if (!sub || !guid) continue;
    if (profile.identifiers.some((idf) => n >= idf.tags[0] && n <= idf.tags[1] && idf.guid.toUpperCase() === guid.toUpperCase())) {
      matches.push({ tag: t.id, guid, sub });
    }
  }
  if (!matches.length) return { ok: false, error: 'wrong_standard' };

  return { ok: true, tlvs, get, matches };
}

// ── Amount ────────────────────────────────────────────────────────────────────

export type AmountCheck =
  | { ok: true; warning?: 'high' }
  | { ok: false; error: 'invalid' | 'too_long' };

export function formatEMVAmount(amount: number, format: EMVProfile['amountFormat']): string {
  return format === 'integer' ? String(amount) : amount.toFixed(2);
}

/** Validates an amount for the profile. `softLimit` adds a warning above it. */
export function checkEMVAmount(amount: number, profile: EMVProfile, softLimit?: number): AmountCheck {
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'invalid' };
  if (profile.amountFormat === 'integer' && !Number.isInteger(amount)) return { ok: false, error: 'invalid' };
  if (profile.amountFormat === 'decimal2' && Math.abs(Math.round(amount * 100) - amount * 100) > 1e-6) {
    return { ok: false, error: 'invalid' };
  }
  if (formatEMVAmount(amount, profile.amountFormat).length > 13) return { ok: false, error: 'too_long' };
  return softLimit !== undefined && amount > softLimit ? { ok: true, warning: 'high' } : { ok: true };
}

// ── Convert ───────────────────────────────────────────────────────────────────

function tlv(id: string, value: string): TLV {
  return { id, value, raw: `${id}${String(value.length).padStart(2, '0')}${value}` };
}

export type EMVConvertResult =
  | { ok: true; payload: string }
  | { ok: false; error: EMVErrorCode | 'invalid_amount' };

/**
 * Inserts / replaces the amount and recomputes the CRC.
 * Only tags 01, 54 and 63 change; everything else is copied verbatim.
 */
export function convertEMVToDynamic(payload: string, amount: number, profile: EMVProfile): EMVConvertResult {
  const parsed = parseEMV(payload, profile);
  if (!parsed.ok) return parsed;
  if (!checkEMVAmount(amount, profile).ok) return { ok: false, error: 'invalid_amount' };

  const items = parsed.tlvs.slice(0, -1); // drop old 63

  const poiIndex = items.findIndex((t) => t.id === '01');
  if (poiIndex < 0) items.splice(1, 0, tlv('01', profile.dynamicPOI)); // right after tag 00
  else if (items[poiIndex].value !== '12') items[poiIndex] = tlv('01', profile.dynamicPOI);

  const amountTLV = tlv('54', formatEMVAmount(amount, profile.amountFormat));
  const amtIndex = items.findIndex((t) => t.id === '54');
  if (amtIndex >= 0) {
    items[amtIndex] = amountTLV;
  } else {
    const insertAt = items.findIndex((t) => parseInt(t.id, 10) > 54);
    if (insertAt >= 0) items.splice(insertAt, 0, amountTLV);
    else items.push(amountTLV);
  }

  const body = items.map((t) => t.raw).join('') + '6304';
  const out = body + crc16CCITTFalse(body);
  const reparsed = parseEMV(out, profile);
  return reparsed.ok ? { ok: true, payload: out } : { ok: false, error: reparsed.error };
}
