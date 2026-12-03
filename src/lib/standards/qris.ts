/**
 * QRIS static → dynamic amount converter.
 *
 * We do NOT build QRIS codes from scratch: a working QRIS needs the acquirer's
 * GUID and merchant PAN (tags 26–50), which only the merchant's bank / payment
 * provider (PJSP) can issue. Instead, the merchant brings their own static QRIS
 * and we:
 *   - set tag 01 (Point of Initiation) to "12",
 *   - set or replace tag 54 (Transaction Amount, IDR integer),
 *   - recompute tag 63 (CRC16-CCITT-FALSE).
 * Every other data object is copied byte for byte.
 *
 * QRIS layout reminders (Bank Indonesia):
 *   26–50  acquirer-specific templates: 00 = acquirer GUID, 01 = merchant PAN (MPAN), …
 *   51     national QRIS entry: 00 = "ID.CO.QRIS.WWW", 02 = NMID,
 *          03 = merchant criteria UMI / UKE / UME / UBE / URE
 *   53     currency "360" (IDR) · 58 country "ID" · 59 name · 60 city · 62 additional data
 */

export const QRIS_GUID = 'ID.CO.QRIS.WWW';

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

function isTemplateId(id: string): boolean {
  const n = parseInt(id, 10);
  return (n >= 26 && n <= 51) || n === 62;
}

function subValue(template: TLV[] | null, subId: string): string | undefined {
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

// ── Parse & validate ──────────────────────────────────────────────────────────

export type QRISCriteria = 'UMI' | 'UKE' | 'UME' | 'UBE' | 'URE';

export const QRIS_CRITERIA_LABELS: Record<QRISCriteria, { en: string; de: string }> = {
  UMI: { en: 'Micro business (Usaha Mikro)',            de: 'Kleinstunternehmen (Usaha Mikro)' },
  UKE: { en: 'Small business (Usaha Kecil)',            de: 'Kleinunternehmen (Usaha Kecil)' },
  UME: { en: 'Medium business (Usaha Menengah)',        de: 'Mittleres Unternehmen (Usaha Menengah)' },
  UBE: { en: 'Large business (Usaha Besar)',            de: 'Großunternehmen (Usaha Besar)' },
  URE: { en: 'Regular / other (Usaha Reguler)',         de: 'Regulär / sonstige (Usaha Reguler)' },
};

export type QRISAcquirer = { tag: string; guid?: string; mpan?: string };

export type QRISInfo = {
  merchantName?: string;
  merchantCity?: string;
  nmid?: string;
  criteria?: string;
  acquirers: QRISAcquirer[];
  pointOfInitiation?: string;   // tag 01
  amount?: string;              // tag 54
  isDynamic: boolean;
};

export type QRISErrorCode = 'empty' | 'damaged' | 'not_qris';

export const QRIS_ERROR_MESSAGES: Record<QRISErrorCode, { en: string; de: string }> = {
  empty:    { en: 'Paste a QRIS payload or upload a photo of the QR code', de: 'QRIS-Payload einfügen oder ein Foto des QR-Codes hochladen' },
  damaged:  { en: 'This code looks damaged or incomplete',                 de: 'Dieser Code sieht beschädigt oder unvollständig aus' },
  not_qris: { en: 'Not a QRIS code',                                       de: 'Kein QRIS-Code' },
};

export type ParseResult =
  | { ok: true; info: QRISInfo; tlvs: TLV[] }
  | { ok: false; error: QRISErrorCode };

export function parseQRIS(payload: string): ParseResult {
  const input = payload.trim();
  if (!input) return { ok: false, error: 'empty' };

  // Structure: must start with 000201 and end with 63 04 XXXX
  if (!input.startsWith('000201')) return { ok: false, error: 'damaged' };
  const tlvs = parseTLV(input);
  if (!tlvs || tlvs.length < 2) return { ok: false, error: 'damaged' };
  const last = tlvs[tlvs.length - 1];
  if (last.id !== '63' || last.value.length !== 4 || tlvs.slice(0, -1).some((t) => t.id === '63')) {
    return { ok: false, error: 'damaged' };
  }

  // Nested templates must parse too
  for (const t of tlvs) {
    if (isTemplateId(t.id) && parseTLV(t.value) === null) return { ok: false, error: 'damaged' };
  }

  // CRC over everything up to and including "6304"
  const expected = crc16CCITTFalse(input.slice(0, input.length - 4));
  if (expected !== last.value.toUpperCase()) return { ok: false, error: 'damaged' };

  // Must be QRIS: country ID + a template in 26–51 carrying ID.CO.QRIS.WWW
  const get = (id: string) => tlvs.find((t) => t.id === id);
  if (get('58')?.value !== 'ID') return { ok: false, error: 'not_qris' };

  let national: TLV[] | null = null;
  const acquirers: QRISAcquirer[] = [];
  for (const t of tlvs) {
    const n = parseInt(t.id, 10);
    if (n < 26 || n > 51) continue;
    const sub = parseTLV(t.value);
    const guid = subValue(sub, '00');
    if (guid?.toUpperCase() === QRIS_GUID) {
      if (!national || t.id === '51') national = sub;
    } else if (n <= 50) {
      acquirers.push({ tag: t.id, guid, mpan: subValue(sub, '01') });
    }
  }
  if (!national) return { ok: false, error: 'not_qris' };

  const poi = get('01')?.value;
  const amount = get('54')?.value;
  return {
    ok: true,
    tlvs,
    info: {
      merchantName: get('59')?.value,
      merchantCity: get('60')?.value,
      nmid: subValue(national, '02'),
      criteria: subValue(national, '03'),
      acquirers,
      pointOfInitiation: poi,
      amount,
      isDynamic: poi === '12' && amount !== undefined,
    },
  };
}

// ── Amount validation ─────────────────────────────────────────────────────────

export const QRIS_SOFT_LIMIT = 10_000_000;

export type AmountCheck =
  | { ok: true; warning?: 'high' }
  | { ok: false; error: 'invalid' | 'too_long' };

export function checkQRISAmount(amount: number): AmountCheck {
  if (!Number.isFinite(amount) || !Number.isInteger(amount) || amount <= 0) {
    return { ok: false, error: 'invalid' };
  }
  if (String(amount).length > 13) return { ok: false, error: 'too_long' };
  return amount > QRIS_SOFT_LIMIT ? { ok: true, warning: 'high' } : { ok: true };
}

// ── Convert ───────────────────────────────────────────────────────────────────

function tlv(id: string, value: string): TLV {
  const raw = `${id}${String(value.length).padStart(2, '0')}${value}`;
  return { id, value, raw };
}

export type ConvertResult =
  | { ok: true; payload: string; info: QRISInfo }
  | { ok: false; error: QRISErrorCode | 'invalid_amount' };

/**
 * Inserts / replaces the amount in an existing QRIS and recomputes the CRC.
 * Only tags 01, 54 and 63 change; everything else is copied verbatim.
 */
export function convertToDynamic(payload: string, amount: number): ConvertResult {
  const parsed = parseQRIS(payload);
  if (!parsed.ok) return parsed;
  if (!checkQRISAmount(amount).ok) return { ok: false, error: 'invalid_amount' };

  const items = parsed.tlvs.slice(0, -1); // drop old 63

  // Tag 01 = "12" (insert right after 00 if absent)
  const poiIndex = items.findIndex((t) => t.id === '01');
  if (poiIndex >= 0) items[poiIndex] = tlv('01', '12');
  else items.splice(items.findIndex((t) => t.id === '00') + 1, 0, tlv('01', '12'));

  // Tag 54 = amount (replace, or insert before the first tag with a higher id)
  const amountTLV = tlv('54', String(amount));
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
  const reparsed = parseQRIS(out);
  return reparsed.ok
    ? { ok: true, payload: out, info: reparsed.info }
    : { ok: false, error: reparsed.error };
}
