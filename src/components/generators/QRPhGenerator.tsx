'use client';

import { useMemo } from 'react';
import { useLocale } from 'next-intl';
import { parseQRPh, convertQRPhToDynamic, checkQRPhAmount } from '@/lib/standards/qrph';
import EMVAmountConverter, { type ConverterConfig } from './EMVAmountConverter';

const COPY = {
  en: {
    step1: '1. Your static QR Ph',
    pasteLabel: 'Paste the QR Ph payload',
    pastePlaceholder: '000201010211…6304XXXX',
    upload: 'Upload or take a photo of your QR Ph code',
    alreadyDynamic: 'This QR Ph already has an amount — you can replace it.',
    step3: '3. Amount (PHP)',
    amountHelp: 'Pesos with up to 2 decimals, e.g. 150 or 150.50.',
    amountInvalid: 'Enter an amount greater than 0 with at most 2 decimals.',
    highWarning: 'Above ₱50,000 — InstaPay transfers are usually limited to ₱50,000 per transaction; limits vary by bank and e-wallet.',
    step4: '4. Your QR Ph with amount',
    placeholder: 'Paste or upload your static QR Ph, then enter an amount.',
    type: 'Type',
    p2p: 'Personal (P2P)',
    p2m: 'Merchant (P2M)',
    institution: 'Bank / e-wallet',
    bic: 'BIC',
    name: 'Account name',
    city: 'City',
    unknownBank: 'unknown',
    empty: 'Paste a QR Ph payload or upload a photo of the QR code',
    damaged: 'This code looks damaged or incomplete',
    wrong: 'Not a QR Ph code',
  },
  de: {
    step1: '1. Dein statischer QR Ph',
    pasteLabel: 'QR-Ph-Payload einfügen',
    pastePlaceholder: '000201010211…6304XXXX',
    upload: 'Foto deines QR-Ph-Codes hochladen oder aufnehmen',
    alreadyDynamic: 'Dieser QR Ph enthält bereits einen Betrag — du kannst ihn ersetzen.',
    step3: '3. Betrag (PHP)',
    amountHelp: 'Pesos mit bis zu 2 Nachkommastellen, z. B. 150 oder 150.50.',
    amountInvalid: 'Gib einen Betrag größer als 0 mit höchstens 2 Nachkommastellen ein.',
    highWarning: 'Über ₱50.000 — InstaPay-Überweisungen sind meist auf ₱50.000 pro Transaktion begrenzt; die Limits variieren je nach Bank und E-Wallet.',
    step4: '4. Dein QR Ph mit Betrag',
    placeholder: 'Füge deinen statischen QR Ph ein oder lade ihn hoch und gib dann einen Betrag ein.',
    type: 'Typ',
    p2p: 'Privat (P2P)',
    p2m: 'Händler (P2M)',
    institution: 'Bank / E-Wallet',
    bic: 'BIC',
    name: 'Kontoname',
    city: 'Stadt',
    unknownBank: 'unbekannt',
    empty: 'QR-Ph-Payload einfügen oder ein Foto des QR-Codes hochladen',
    damaged: 'Dieser Code sieht beschädigt oder unvollständig aus',
    wrong: 'Kein QR-Ph-Code',
  },
};

function formatPHP(n: number): string {
  return `₱${n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function QRPhGenerator() {
  const locale = useLocale() === 'de' ? 'de' : 'en';

  const config = useMemo<ConverterConfig>(() => {
    const c = COPY[locale];
    return {
      id: 'qr-ph',
      copy: c,
      parse: (payload) => {
        const r = parseQRPh(payload);
        if (!r.ok) {
          return { ok: false, error: r.error === 'empty' ? c.empty : r.error === 'damaged' ? c.damaged : c.wrong };
        }
        const i = r.info;
        return {
          ok: true,
          amount: i.amount,
          isDynamic: i.isDynamic,
          rows: [
            { label: c.type, value: `${i.kind === 'p2m' ? c.p2m : c.p2p} · tag ${i.templateTag}` },
            { label: c.institution, value: i.bankName ?? c.unknownBank },
            { label: c.bic, value: i.bic, mono: true },
            { label: c.name, value: i.merchantName },
            { label: c.city, value: i.merchantCity },
          ],
        };
      },
      checkAmount: checkQRPhAmount,
      convert: (payload, amount) => {
        const r = convertQRPhToDynamic(payload, amount);
        return r.ok ? r.payload : null;
      },
      currencySymbol: '₱',
      formatAmount: formatPHP,
      amountStep: '0.01',
      amountPlaceholder: '150.00',
    };
  }, [locale]);

  return <EMVAmountConverter config={config} locale={locale} />;
}
