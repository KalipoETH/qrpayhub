'use client';

import { useMemo } from 'react';
import { useLocale } from 'next-intl';
import { parseDuitNow, convertDuitNowToDynamic, checkDuitNowAmount } from '@/lib/standards/duitnow';
import EMVAmountConverter, { type ConverterConfig } from './EMVAmountConverter';

const COPY = {
  en: {
    step1: '1. Your static DuitNow QR',
    pasteLabel: 'Paste the DuitNow QR payload',
    pastePlaceholder: '000202010211…6304XXXX',
    upload: 'Upload or take a photo of your DuitNow QR',
    alreadyDynamic: 'This DuitNow QR already has an amount — you can replace it.',
    step3: '3. Amount (MYR)',
    amountHelp: 'Ringgit with up to 2 decimals, e.g. 25 or 25.50.',
    amountInvalid: 'Enter an amount greater than 0 with at most 2 decimals.',
    step4: '4. Your DuitNow QR with amount',
    placeholder: 'Paste or upload your static DuitNow QR, then enter an amount.',
    name: 'Merchant name',
    city: 'City',
    acquirer: 'Acquirer',
    acquirerId: 'Acquirer ID',
    qrId: 'QR ID',
    unknownBank: 'unknown',
    empty: 'Paste a DuitNow QR payload or upload a photo of the QR code',
    damaged: 'This code looks damaged or incomplete',
    wrong: 'Not a DuitNow code',
  },
  de: {
    step1: '1. Dein statischer DuitNow QR',
    pasteLabel: 'DuitNow-QR-Payload einfügen',
    pastePlaceholder: '000202010211…6304XXXX',
    upload: 'Foto deines DuitNow QR hochladen oder aufnehmen',
    alreadyDynamic: 'Dieser DuitNow QR enthält bereits einen Betrag — du kannst ihn ersetzen.',
    step3: '3. Betrag (MYR)',
    amountHelp: 'Ringgit mit bis zu 2 Nachkommastellen, z. B. 25 oder 25.50.',
    amountInvalid: 'Gib einen Betrag größer als 0 mit höchstens 2 Nachkommastellen ein.',
    step4: '4. Dein DuitNow QR mit Betrag',
    placeholder: 'Füge deinen statischen DuitNow QR ein oder lade ihn hoch und gib dann einen Betrag ein.',
    name: 'Händlername',
    city: 'Stadt',
    acquirer: 'Acquirer',
    acquirerId: 'Acquirer-ID',
    qrId: 'QR-ID',
    unknownBank: 'unbekannt',
    empty: 'DuitNow-QR-Payload einfügen oder ein Foto des QR-Codes hochladen',
    damaged: 'Dieser Code sieht beschädigt oder unvollständig aus',
    wrong: 'Kein DuitNow-Code',
  },
};

function formatMYR(n: number): string {
  return `RM ${n.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function DuitNowGenerator() {
  const locale = useLocale() === 'de' ? 'de' : 'en';

  const config = useMemo<ConverterConfig>(() => {
    const c = COPY[locale];
    return {
      id: 'duitnow',
      copy: c,
      parse: (payload) => {
        const r = parseDuitNow(payload);
        if (!r.ok) {
          return { ok: false, error: r.error === 'empty' ? c.empty : r.error === 'damaged' ? c.damaged : c.wrong };
        }
        const i = r.info;
        return {
          ok: true,
          amount: i.amount,
          isDynamic: i.isDynamic,
          rows: [
            { label: c.name, value: i.merchantName },
            { label: c.city, value: i.merchantCity },
            { label: c.acquirer, value: i.acquirerName ?? c.unknownBank },
            { label: c.acquirerId, value: i.acquirerId, mono: true },
            { label: c.qrId, value: i.qrId, mono: true },
          ],
        };
      },
      checkAmount: checkDuitNowAmount,
      convert: (payload, amount) => {
        const r = convertDuitNowToDynamic(payload, amount);
        return r.ok ? r.payload : null;
      },
      currencySymbol: 'RM',
      formatAmount: formatMYR,
      amountStep: '0.01',
      amountPlaceholder: '25.00',
    };
  }, [locale]);

  return <EMVAmountConverter config={config} locale={locale} />;
}
