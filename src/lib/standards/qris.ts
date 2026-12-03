import {
  parseEMV,
  parseTLV,
  subValue,
  checkEMVAmount,
  convertEMVToDynamic,
  type EMVProfile,
  type TLV,
  type AmountCheck,
} from '@/lib/emv-convert';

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

export type { TLV, AmountCheck };

export const QRIS_PROFILE: EMVProfile = {
  name: 'QRIS',
  countryCode: 'ID',
  currency: '360',
  tag00: '01',
  identifiers: [{ tags: [26, 51], guid: QRIS_GUID }],
  amountFormat: 'integer',
  dynamicPOI: '12',
};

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
  const parsed = parseEMV(payload, QRIS_PROFILE);
  if (!parsed.ok) return { ok: false, error: parsed.error === 'wrong_standard' ? 'not_qris' : parsed.error };
  const { tlvs, get, matches } = parsed;

  // National entry: prefer tag 51
  const national = (matches.find((m) => m.tag === '51') ?? matches[0]).sub;
  const acquirers: QRISAcquirer[] = [];
  for (const t of tlvs) {
    const n = parseInt(t.id, 10);
    if (n < 26 || n > 50) continue;
    const sub = parseTLV(t.value);
    const guid = subValue(sub, '00');
    if (guid?.toUpperCase() !== QRIS_GUID) acquirers.push({ tag: t.id, guid, mpan: subValue(sub, '01') });
  }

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

export function checkQRISAmount(amount: number): AmountCheck {
  return checkEMVAmount(amount, QRIS_PROFILE, QRIS_SOFT_LIMIT);
}

// ── Convert ───────────────────────────────────────────────────────────────────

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
  const out = convertEMVToDynamic(payload, amount, QRIS_PROFILE);
  if (!out.ok) {
    return { ok: false, error: out.error === 'wrong_standard' ? 'not_qris' : out.error };
  }
  const reparsed = parseQRIS(out.payload);
  return reparsed.ok ? { ok: true, payload: out.payload, info: reparsed.info } : reparsed;
}
