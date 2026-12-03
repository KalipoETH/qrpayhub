import {
  parseEMV,
  subValue,
  checkEMVAmount,
  convertEMVToDynamic,
  type EMVProfile,
  type AmountCheck,
} from '@/lib/emv-convert';

/**
 * DuitNow QR static → dynamic amount converter.
 *
 * We do NOT build DuitNow QR codes from scratch: a working code carries the
 * acquirer ID and a QR ID that only the merchant's bank / e-wallet issues.
 * The user brings their own static DuitNow QR and we set tag 01 = "12", set or
 * replace tag 54 (MYR, 2 decimals) and recompute the CRC. Everything else is
 * copied byte for byte.
 *
 * DuitNow QR layout reminders (PayNet):
 *   00  payload format indicator "02" (not "01")
 *   26  00 = AID "A0000006150001", 01 = acquirer ID, 02 = QR ID
 *   53  "458" (MYR) · 58 "MY" · 59 name · 60 city
 */

export const DUITNOW_AID = 'A0000006150001';

export const DUITNOW_PROFILE: EMVProfile = {
  name: 'DuitNow',
  countryCode: 'MY',
  currency: '458',
  tag00: '02',
  identifiers: [{ tags: [26, 51], guid: DUITNOW_AID }],
  amountFormat: 'decimal2',
  dynamicPOI: '11',
};

/** Known acquirer IDs. */
export const DUITNOW_ACQUIRERS: Record<string, string> = {
  '588734': 'Maybank',
  '501664': 'Affin Bank',
};

export type DuitNowInfo = {
  templateTag: string;
  acquirerId?: string;
  acquirerName?: string;
  qrId?: string;
  merchantName?: string;
  merchantCity?: string;
  amount?: string;
  isDynamic: boolean;
};

export type DuitNowParseResult =
  | { ok: true; info: DuitNowInfo }
  | { ok: false; error: 'empty' | 'damaged' | 'wrong_standard' };

export function parseDuitNow(payload: string): DuitNowParseResult {
  const parsed = parseEMV(payload, DUITNOW_PROFILE);
  if (!parsed.ok) return parsed;
  const { get, matches } = parsed;
  const m = matches[0];
  const acquirerId = subValue(m.sub, '01');
  const poi = get('01')?.value;
  const amount = get('54')?.value;
  return {
    ok: true,
    info: {
      templateTag: m.tag,
      acquirerId,
      acquirerName: acquirerId ? DUITNOW_ACQUIRERS[acquirerId] : undefined,
      qrId: subValue(m.sub, '02'),
      merchantName: get('59')?.value,
      merchantCity: get('60')?.value,
      amount,
      isDynamic: poi === '12' && amount !== undefined,
    },
  };
}

export function checkDuitNowAmount(amount: number): AmountCheck {
  return checkEMVAmount(amount, DUITNOW_PROFILE);
}

export function convertDuitNowToDynamic(payload: string, amount: number) {
  return convertEMVToDynamic(payload, amount, DUITNOW_PROFILE);
}
