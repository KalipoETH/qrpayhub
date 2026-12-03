'use client';

import { useMemo } from 'react';
import { useLocale } from 'next-intl';
import {
  parseQRIS,
  convertToDynamic,
  checkQRISAmount,
  QRIS_CRITERIA_LABELS,
  QRIS_ERROR_MESSAGES,
  type QRISCriteria,
} from '@/lib/standards/qris';
import EMVAmountConverter, { type ConverterConfig } from './EMVAmountConverter';

const COPY = {
  en: {
    step1: '1. Your static QRIS',
    pasteLabel: 'Paste the QRIS payload',
    pastePlaceholder: '000201010211…6304XXXX',
    upload: 'Upload or take a photo of your QRIS sticker',
    name: 'Merchant name',
    city: 'City',
    nmid: 'NMID',
    category: 'Merchant category',
    acquirer: 'Acquirer',
    alreadyDynamic: 'This QRIS already has an amount — you can replace it.',
    step3: '3. Amount (IDR)',
    amountHelp: 'Whole rupiah only, no decimals.',
    amountInvalid: 'Enter a whole number greater than 0.',
    highWarning: 'Above Rp 10,000,000 — many payer apps and accounts have transaction limits.',
    step4: '4. Your QRIS with amount',
    placeholder: 'Paste or upload your static QRIS, then enter an amount.',
  },
  de: {
    step1: '1. Dein statischer QRIS',
    pasteLabel: 'QRIS-Payload einfügen',
    pastePlaceholder: '000201010211…6304XXXX',
    upload: 'Foto deines QRIS-Stickers hochladen oder aufnehmen',
    name: 'Händlername',
    city: 'Stadt',
    nmid: 'NMID',
    category: 'Händlerkategorie',
    acquirer: 'Acquirer',
    alreadyDynamic: 'Dieser QRIS enthält bereits einen Betrag — du kannst ihn ersetzen.',
    step3: '3. Betrag (IDR)',
    amountHelp: 'Nur ganze Rupiah, keine Nachkommastellen.',
    amountInvalid: 'Gib eine ganze Zahl größer als 0 ein.',
    highWarning: 'Über Rp 10.000.000 — viele Zahler-Apps und Konten haben Transaktionslimits.',
    step4: '4. Dein QRIS mit Betrag',
    placeholder: 'Füge deinen statischen QRIS ein oder lade ihn hoch und gib dann einen Betrag ein.',
  },
};

function formatIDR(n: number): string {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

export default function QRISGenerator() {
  const locale = useLocale() === 'de' ? 'de' : 'en';

  const config = useMemo<ConverterConfig>(() => {
    const c = COPY[locale];
    return {
      id: 'qris',
      copy: c,
      parse: (payload) => {
        const r = parseQRIS(payload);
        if (!r.ok) return { ok: false, error: QRIS_ERROR_MESSAGES[r.error][locale] };
        const info = r.info;
        const criteriaLabel = info.criteria && info.criteria in QRIS_CRITERIA_LABELS
          ? `${info.criteria} — ${QRIS_CRITERIA_LABELS[info.criteria as QRISCriteria][locale]}`
          : info.criteria;
        return {
          ok: true,
          amount: info.amount,
          isDynamic: info.isDynamic,
          rows: [
            { label: c.name, value: info.merchantName },
            { label: c.city, value: info.merchantCity },
            { label: c.nmid, value: info.nmid, mono: true },
            { label: c.category, value: criteriaLabel },
            ...info.acquirers.map((a) => ({ label: `${c.acquirer} (${a.tag})`, value: a.guid, mono: true })),
          ],
        };
      },
      checkAmount: checkQRISAmount,
      convert: (payload, amount) => {
        const r = convertToDynamic(payload, amount);
        return r.ok ? r.payload : null;
      },
      currencySymbol: 'Rp',
      formatAmount: formatIDR,
      amountStep: '1',
      amountPlaceholder: '25000',
    };
  }, [locale]);

  return <EMVAmountConverter config={config} locale={locale} />;
}
