'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocale } from 'next-intl';
import QRCode from 'qrcode';
import {
  parseQRIS,
  convertToDynamic,
  checkQRISAmount,
  QRIS_CRITERIA_LABELS,
  QRIS_ERROR_MESSAGES,
  type QRISCriteria,
} from '@/lib/standards/qris';
import { decodeQRFromFile } from '@/lib/qr-decode';

// ── Copy ──────────────────────────────────────────────────────────────────────

const COPY = {
  en: {
    step1: '1. Your static QRIS',
    pasteLabel: 'Paste the QRIS payload',
    pastePlaceholder: '000201010211…6304XXXX',
    or: 'or',
    upload: 'Upload or take a photo of your QRIS sticker',
    privacy: '🔒 The image is processed on your device and never uploaded.',
    decoding: 'Reading the QR code…',
    noQr: "We couldn't find a QR code in that image. Try a sharper, closer photo — or paste the payload.",
    step2: '2. Check it is your code',
    name: 'Merchant name',
    city: 'City',
    nmid: 'NMID',
    category: 'Merchant category',
    acquirer: 'Acquirer',
    current: 'Current amount',
    none: 'none (static)',
    alreadyDynamic: 'This QRIS already has an amount — you can replace it.',
    step3: '3. Amount (IDR)',
    amountHelp: 'Whole rupiah only, no decimals.',
    amountInvalid: 'Enter a whole number greater than 0.',
    amountTooLong: 'That amount is too large.',
    highWarning: 'Above Rp 10,000,000 — many payer apps and accounts have transaction limits.',
    step4: '4. Your QRIS with amount',
    placeholder: 'Paste or upload your static QRIS, then enter an amount.',
    download: 'Download PNG',
    copy: 'Copy payload',
    copied: 'Copied!',
    testFirst: 'Test with a small amount first.',
  },
  de: {
    step1: '1. Dein statischer QRIS',
    pasteLabel: 'QRIS-Payload einfügen',
    pastePlaceholder: '000201010211…6304XXXX',
    or: 'oder',
    upload: 'Foto deines QRIS-Stickers hochladen oder aufnehmen',
    privacy: '🔒 Das Bild wird auf deinem Gerät verarbeitet und nie hochgeladen.',
    decoding: 'QR-Code wird gelesen…',
    noQr: 'In diesem Bild wurde kein QR-Code gefunden. Versuch ein schärferes, näheres Foto — oder füge den Payload ein.',
    step2: '2. Prüfen, ob es dein Code ist',
    name: 'Händlername',
    city: 'Stadt',
    nmid: 'NMID',
    category: 'Händlerkategorie',
    acquirer: 'Acquirer',
    current: 'Aktueller Betrag',
    none: 'keiner (statisch)',
    alreadyDynamic: 'Dieser QRIS enthält bereits einen Betrag — du kannst ihn ersetzen.',
    step3: '3. Betrag (IDR)',
    amountHelp: 'Nur ganze Rupiah, keine Nachkommastellen.',
    amountInvalid: 'Gib eine ganze Zahl größer als 0 ein.',
    amountTooLong: 'Dieser Betrag ist zu groß.',
    highWarning: 'Über Rp 10.000.000 — viele Zahler-Apps und Konten haben Transaktionslimits.',
    step4: '4. Dein QRIS mit Betrag',
    placeholder: 'Füge deinen statischen QRIS ein oder lade ihn hoch und gib dann einen Betrag ein.',
    download: 'PNG herunterladen',
    copy: 'Payload kopieren',
    copied: 'Kopiert!',
    testFirst: 'Teste zuerst mit einem kleinen Betrag.',
  },
};

function formatIDR(n: number): string {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function QRISGenerator() {
  const locale = useLocale() === 'de' ? 'de' : 'en';
  const c = COPY[locale];

  const [payloadInput, setPayloadInput] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [decoding, setDecoding] = useState(false);
  const [decodeError, setDecodeError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qrReady, setQrReady] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // ── Derived state ──────────────────────────────────────────────────────────

  const parsed = payloadInput.trim() ? parseQRIS(payloadInput) : null;
  const info = parsed?.ok ? parsed.info : null;

  const amount = amountInput.trim() ? Number(amountInput) : NaN;
  const amountCheck = amountInput.trim() ? checkQRISAmount(amount) : null;

  const result = info && amountCheck?.ok ? convertToDynamic(payloadInput, amount) : null;
  const outPayload = result?.ok ? result.payload : null;

  const criteriaLabel = info?.criteria && info.criteria in QRIS_CRITERIA_LABELS
    ? `${info.criteria} — ${QRIS_CRITERIA_LABELS[info.criteria as QRISCriteria][locale]}`
    : info?.criteria;

  // ── QR rendering ───────────────────────────────────────────────────────────

  useEffect(() => {
    if (!canvasRef.current || !outPayload) {
      setQrReady(false);
      return;
    }
    QRCode.toCanvas(canvasRef.current, outPayload, {
      width: 256,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#0F172A', light: '#FFFFFF' },
    })
      .then(() => setQrReady(true))
      .catch(() => setQrReady(false));
  }, [outPayload]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleFile = useCallback(async (file: File | undefined) => {
    if (!file) return;
    setDecodeError(false);
    setDecoding(true);
    try {
      const text = await decodeQRFromFile(file);
      if (text) setPayloadInput(text.trim());
      else setDecodeError(true);
    } catch {
      setDecodeError(true);
    } finally {
      setDecoding(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }, []);

  const handleDownload = useCallback(() => {
    if (!canvasRef.current || !qrReady) return;
    canvasRef.current.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `qris-${amountInput.trim() || 'amount'}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  }, [qrReady, amountInput]);

  const handleCopy = useCallback(async () => {
    if (!outPayload) return;
    try {
      await navigator.clipboard.writeText(outPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available — silent fail
    }
  }, [outPayload]);

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* ── Left: steps 1–3 ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">

        {/* Step 1 */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-800">{c.step1}</h2>
          <label className="block text-sm font-medium text-slate-700" htmlFor="qris-payload">{c.pasteLabel}</label>
          <textarea
            id="qris-payload"
            value={payloadInput}
            onChange={(e) => { setPayloadInput(e.target.value); setDecodeError(false); }}
            placeholder={c.pastePlaceholder}
            rows={4}
            spellCheck={false}
            autoComplete="off"
            className={`w-full px-4 py-2.5 rounded-xl border text-xs font-mono break-all transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 ${
              parsed && !parsed.ok ? 'border-red-300 bg-red-50' : info ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-white'
            }`}
          />
          {parsed && !parsed.ok && (
            <p className="text-xs text-red-500">✕ {QRIS_ERROR_MESSAGES[parsed.error][locale]}</p>
          )}

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex-1 h-px bg-slate-100" />{c.or}<span className="flex-1 h-px bg-slate-100" />
          </div>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={decoding}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-60"
          >
            📷 {decoding ? c.decoding : c.upload}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <p className="text-xs text-slate-500">{c.privacy}</p>
          {decodeError && <p className="text-xs text-red-500">✕ {c.noQr}</p>}
        </section>

        {/* Step 2 */}
        {info && (
          <section className="space-y-3 border-t border-slate-100 pt-5">
            <h2 className="text-sm font-semibold text-slate-800">{c.step2}</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <InfoRow label={c.name} value={info.merchantName} />
              <InfoRow label={c.city} value={info.merchantCity} />
              <InfoRow label={c.nmid} value={info.nmid} mono />
              <InfoRow label={c.category} value={criteriaLabel} />
              {info.acquirers.map((a) => (
                <InfoRow key={a.tag} label={`${c.acquirer} (${a.tag})`} value={a.guid} mono />
              ))}
              <InfoRow label={c.current} value={info.amount ? formatIDR(Number(info.amount)) : c.none} />
            </dl>
            {info.isDynamic && <p className="text-xs text-amber-600">ℹ️ {c.alreadyDynamic}</p>}
          </section>
        )}

        {/* Step 3 */}
        {info && (
          <section className="space-y-2 border-t border-slate-100 pt-5">
            <label className="block text-sm font-semibold text-slate-800" htmlFor="qris-amount">{c.step3}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium select-none">Rp</span>
              <input
                id="qris-amount"
                type="number"
                inputMode="numeric"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="25000"
                min="1"
                step="1"
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  amountCheck && !amountCheck.ok ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              />
            </div>
            {amountCheck?.ok && <p className="text-xs text-slate-500 font-medium">{formatIDR(amount)}</p>}
            <p className="text-xs text-slate-400">{c.amountHelp}</p>
            {amountCheck && !amountCheck.ok && (
              <p className="text-xs text-red-500">✕ {amountCheck.error === 'too_long' ? c.amountTooLong : c.amountInvalid}</p>
            )}
            {amountCheck?.ok && amountCheck.warning === 'high' && (
              <p className="text-xs text-amber-600">⚠️ {c.highWarning}</p>
            )}
          </section>
        )}
      </div>

      {/* ── Right: step 4 ───────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col items-center justify-center gap-5">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider self-start">{c.step4}</h2>

        {outPayload ? (
          <>
            <div className={`transition-opacity duration-300 ${qrReady ? 'opacity-100' : 'opacity-0'}`}>
              <canvas ref={canvasRef} className="rounded-xl border border-slate-100 shadow-sm" />
            </div>
            {!qrReady && <div className="w-64 h-64 rounded-xl bg-slate-100 animate-pulse" />}
            {qrReady && (
              <>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">{formatIDR(amount)}</span>
                  <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">CRC16: {outPayload.slice(-4)}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <button
                    onClick={handleDownload}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
                  >
                    ⬇ {c.download}
                  </button>
                  <button
                    onClick={handleCopy}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                      copied ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {copied ? `✓ ${c.copied}` : `⧉ ${c.copy}`}
                  </button>
                </div>
                <pre className="w-full bg-slate-50 text-slate-700 text-[11px] rounded-xl p-3 whitespace-pre-wrap break-all">{outPayload}</pre>
                <p className="text-xs text-amber-700 text-center">⚠️ {c.testFirst}</p>
              </>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
            <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center text-3xl">🧾</div>
            <p className="text-sm text-slate-400 max-w-[240px]">{c.placeholder}</p>
          </div>
        )}

        {!outPayload && <canvas ref={canvasRef} className="hidden" />}
      </div>
    </div>
  );
}

function InfoRow({ label, value, mono = false }: { label: string; value?: string; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className={`text-slate-800 truncate ${mono ? 'font-mono text-xs' : 'font-medium'}`}>{value || '—'}</dd>
    </div>
  );
}
