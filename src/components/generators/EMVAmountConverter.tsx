'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import QRCode from 'qrcode';
import { decodeQRFromFile } from '@/lib/qr-decode';
import type { AmountCheck } from '@/lib/emv-convert';

/**
 * Shared UI for the static → dynamic amount converters (QRIS, QR Ph, DuitNow):
 * paste or photograph an existing static code (decoded on-device), check the
 * parsed details, enter an amount, get a new QR + PNG + copy.
 */

export type ConverterCopy = {
  step1: string;
  pasteLabel: string;
  pastePlaceholder: string;
  upload: string;
  step3: string;
  amountHelp: string;
  amountInvalid: string;
  highWarning?: string;
  step4: string;
  placeholder: string;
  alreadyDynamic: string;
};

export type InfoRowData = { label: string; value?: string; mono?: boolean };

export type ConverterParse =
  | { ok: true; rows: InfoRowData[]; amount?: string; isDynamic: boolean }
  | { ok: false; error: string };

export type ConverterConfig = {
  id: string;
  copy: ConverterCopy;
  parse: (payload: string) => ConverterParse;
  checkAmount: (amount: number) => AmountCheck;
  convert: (payload: string, amount: number) => string | null;
  /** Symbol shown inside the amount input, e.g. "Rp", "₱", "RM". */
  currencySymbol: string;
  formatAmount: (n: number) => string;
  amountStep: '1' | '0.01';
  amountPlaceholder: string;
};

const SHARED = {
  en: {
    or: 'or',
    privacy: '🔒 The image is processed on your device and never uploaded.',
    decoding: 'Reading the QR code…',
    noQr: "We couldn't find a QR code in that image. Try a sharper, closer photo — or paste the payload.",
    step2: '2. Check it is your code',
    current: 'Current amount',
    none: 'none (static)',
    amountTooLong: 'That amount is too large.',
    download: 'Download PNG',
    copy: 'Copy payload',
    copied: 'Copied!',
    testFirst: 'Test with a small amount first.',
  },
  de: {
    or: 'oder',
    privacy: '🔒 Das Bild wird auf deinem Gerät verarbeitet und nie hochgeladen.',
    decoding: 'QR-Code wird gelesen…',
    noQr: 'In diesem Bild wurde kein QR-Code gefunden. Versuch ein schärferes, näheres Foto — oder füge den Payload ein.',
    step2: '2. Prüfen, ob es dein Code ist',
    current: 'Aktueller Betrag',
    none: 'keiner (statisch)',
    amountTooLong: 'Dieser Betrag ist zu groß.',
    download: 'PNG herunterladen',
    copy: 'Payload kopieren',
    copied: 'Kopiert!',
    testFirst: 'Teste zuerst mit einem kleinen Betrag.',
  },
};

export default function EMVAmountConverter({ config, locale }: { config: ConverterConfig; locale: 'en' | 'de' }) {
  const c = config.copy;
  const s = SHARED[locale];

  const [payloadInput, setPayloadInput] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [decoding, setDecoding] = useState(false);
  const [decodeError, setDecodeError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qrReady, setQrReady] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // ── Derived state ──────────────────────────────────────────────────────────

  const parsed = payloadInput.trim() ? config.parse(payloadInput) : null;
  const info = parsed?.ok ? parsed : null;

  const amount = amountInput.trim() ? Number(amountInput) : NaN;
  const amountCheck = amountInput.trim() ? config.checkAmount(amount) : null;

  const outPayload = info && amountCheck?.ok ? config.convert(payloadInput, amount) : null;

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
      a.download = `${config.id}-${amountInput.trim() || 'amount'}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  }, [qrReady, amountInput, config.id]);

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

  const payloadId = `${config.id}-payload`;
  const amountId = `${config.id}-amount`;

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* ── Left: steps 1–3 ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">

        {/* Step 1 */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-800">{c.step1}</h2>
          <label className="block text-sm font-medium text-slate-700" htmlFor={payloadId}>{c.pasteLabel}</label>
          <textarea
            id={payloadId}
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
          {parsed && !parsed.ok && <p className="text-xs text-red-500">✕ {parsed.error}</p>}

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex-1 h-px bg-slate-100" />{s.or}<span className="flex-1 h-px bg-slate-100" />
          </div>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={decoding}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-60"
          >
            📷 {decoding ? s.decoding : c.upload}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <p className="text-xs text-slate-500">{s.privacy}</p>
          {decodeError && <p className="text-xs text-red-500">✕ {s.noQr}</p>}
        </section>

        {/* Step 2 */}
        {info && (
          <section className="space-y-3 border-t border-slate-100 pt-5">
            <h2 className="text-sm font-semibold text-slate-800">{s.step2}</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {info.rows.map((r) => <InfoRow key={r.label} {...r} />)}
              <InfoRow label={s.current} value={info.amount ? config.formatAmount(Number(info.amount)) : s.none} />
            </dl>
            {info.isDynamic && <p className="text-xs text-amber-600">ℹ️ {c.alreadyDynamic}</p>}
          </section>
        )}

        {/* Step 3 */}
        {info && (
          <section className="space-y-2 border-t border-slate-100 pt-5">
            <label className="block text-sm font-semibold text-slate-800" htmlFor={amountId}>{c.step3}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium select-none">{config.currencySymbol}</span>
              <input
                id={amountId}
                type="number"
                inputMode={config.amountStep === '1' ? 'numeric' : 'decimal'}
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder={config.amountPlaceholder}
                min={config.amountStep}
                step={config.amountStep}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  amountCheck && !amountCheck.ok ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              />
            </div>
            {amountCheck?.ok && <p className="text-xs text-slate-500 font-medium">{config.formatAmount(amount)}</p>}
            <p className="text-xs text-slate-400">{c.amountHelp}</p>
            {amountCheck && !amountCheck.ok && (
              <p className="text-xs text-red-500">✕ {amountCheck.error === 'too_long' ? s.amountTooLong : c.amountInvalid}</p>
            )}
            {amountCheck?.ok && amountCheck.warning === 'high' && c.highWarning && (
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
                  <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">{config.formatAmount(amount)}</span>
                  <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">CRC16: {outPayload.slice(-4)}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <button
                    onClick={handleDownload}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
                  >
                    ⬇ {s.download}
                  </button>
                  <button
                    onClick={handleCopy}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                      copied ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {copied ? `✓ ${s.copied}` : `⧉ ${s.copy}`}
                  </button>
                </div>
                <pre className="w-full bg-slate-50 text-slate-700 text-[11px] rounded-xl p-3 whitespace-pre-wrap break-all">{outPayload}</pre>
                <p className="text-xs text-amber-700 text-center">⚠️ {s.testFirst}</p>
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

function InfoRow({ label, value, mono = false }: InfoRowData) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className={`text-slate-800 truncate ${mono ? 'font-mono text-xs' : 'font-medium'}`}>{value || '—'}</dd>
    </div>
  );
}
