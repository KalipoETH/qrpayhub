import {
  parseEMV,
  subValue,
  checkEMVAmount,
  convertEMVToDynamic,
  type EMVProfile,
  type AmountCheck,
} from '@/lib/emv-convert';

/**
 * QR Ph static → dynamic amount converter.
 *
 * We do NOT build QR Ph codes from scratch: a working code carries the issuing
 * bank's / e-wallet's data (BIC and account reference), which only that
 * institution can issue. The user brings their own static QR Ph (e.g. the
 * personal QR downloaded from GCash or Maya) and we set tag 01 = "12", set or
 * replace tag 54 (PHP, 2 decimals) and recompute the CRC. Everything else is
 * copied byte for byte.
 *
 * QR Ph layout reminders:
 *   27  P2P template:  00 = "com.p2pqrpay", 01 = issuer BIC, …
 *   28  P2M template:  00 = "ph.ppmi.p2m",  01 = acquirer BIC, …
 *   53  "608" (PHP) · 58 "PH" · 59 name (P2P names are often masked, e.g. "JU*N D.") · 60 city
 */

export const QRPH_P2P_GUID = 'com.p2pqrpay';
export const QRPH_P2M_GUID = 'ph.ppmi.p2m';

export const QRPH_PROFILE: EMVProfile = {
  name: 'QR Ph',
  countryCode: 'PH',
  currency: '608',
  tag00: '01',
  identifiers: [
    { tags: [26, 51], guid: QRPH_P2P_GUID },
    { tags: [26, 51], guid: QRPH_P2M_GUID },
  ],
  amountFormat: 'decimal2',
  dynamicPOI: '12',
};

/** InstaPay transfers are usually capped at ₱50,000 per transaction. */
export const QRPH_SOFT_LIMIT = 50_000;

/** Known issuer BICs (first 8 characters; branch code ignored). */
export const QRPH_BANKS: Record<string, string> = {
  GXCHPHM2: 'GCash',
  PAPHPHM1: 'Maya',
  BOPIPHMM: 'BPI',
  BNORPHMM: 'BDO',
  MBTCPHMM: 'Metrobank',
  UBPHPHMM: 'UnionBank',
  PNBMPHMM: 'PNB',
  CHBKPHMM: 'China Bank',
  RCBCPHMM: 'RCBC',
  SETCPHMM: 'Security Bank',
  TLBPPHMM: 'LANDBANK',
  EWBCPHMM: 'EastWest Bank',
};

export function qrphBankName(bic?: string): string | undefined {
  return bic ? QRPH_BANKS[bic.toUpperCase().slice(0, 8)] : undefined;
}

export type QRPhInfo = {
  kind: 'p2p' | 'p2m';
  templateTag: string;
  bic?: string;
  bankName?: string;
  merchantName?: string;
  merchantCity?: string;
  amount?: string;
  isDynamic: boolean;
};

export type QRPhParseResult =
  | { ok: true; info: QRPhInfo }
  | { ok: false; error: 'empty' | 'damaged' | 'wrong_standard' };

export function parseQRPh(payload: string): QRPhParseResult {
  const parsed = parseEMV(payload, QRPH_PROFILE);
  if (!parsed.ok) return parsed;
  const { get, matches } = parsed;
  const m = matches[0];
  const bic = subValue(m.sub, '01');
  const poi = get('01')?.value;
  const amount = get('54')?.value;
  return {
    ok: true,
    info: {
      kind: m.guid.toLowerCase() === QRPH_P2M_GUID ? 'p2m' : 'p2p',
      templateTag: m.tag,
      bic,
      bankName: qrphBankName(bic),
      merchantName: get('59')?.value,
      merchantCity: get('60')?.value,
      amount,
      isDynamic: poi === '12' && amount !== undefined,
    },
  };
}

export function checkQRPhAmount(amount: number): AmountCheck {
  return checkEMVAmount(amount, QRPH_PROFILE, QRPH_SOFT_LIMIT);
}

export function convertQRPhToDynamic(payload: string, amount: number) {
  return convertEMVToDynamic(payload, amount, QRPH_PROFILE);
}
