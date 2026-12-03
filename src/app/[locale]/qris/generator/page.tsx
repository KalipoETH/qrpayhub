import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import QRISGenerator from '@/components/generators/QRISGenerator';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'QRIS Amount Converter (Static → Dynamic) | QRPayHub';
const TITLE_DE = 'QRIS-Betrag einfügen (statisch → dynamisch) | QRPayHub';
const DESC_EN =
  'Add a fixed amount to your existing static QRIS. Paste the payload or upload a photo of your QRIS sticker — processed in your browser, nothing uploaded.';
const DESC_DE =
  'Füge deinem vorhandenen statischen QRIS einen festen Betrag hinzu. Payload einfügen oder Foto des QRIS-Stickers hochladen — Verarbeitung im Browser, nichts wird hochgeladen.';

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'QRIS Amount Converter – QRPayHub',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  description: 'Adds a fixed amount to an existing static QRIS and recalculates the checksum. Runs in the browser; images and payloads are never uploaded.',
  url: 'https://www.qrpayhub.com/en/qris/generator',
  featureList: ['Paste or scan an existing static QRIS', 'Shows merchant name, city, NMID and category', 'Inserts a fixed IDR amount', 'Download as PNG', 'Copy payload'],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to add an amount to a static QRIS',
  description: 'Turn your static QRIS into one with a fixed amount in 4 steps',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Add your static QRIS', text: 'Paste the QRIS payload or upload a photo of your QRIS sticker. The image is processed on your device.' },
    { '@type': 'HowToStep', position: 2, name: 'Check the merchant details', text: 'Confirm the merchant name, city, NMID and category belong to you.' },
    { '@type': 'HowToStep', position: 3, name: 'Enter the amount', text: 'Enter a whole-rupiah amount.' },
    { '@type': 'HowToStep', position: 4, name: 'Download or copy', text: 'Download the new QR as PNG or copy the payload. Test with a small amount first.' },
  ],
  tool: { '@type': 'HowToTool', name: 'QRPayHub QRIS Amount Converter' },
  totalTime: 'PT1M',
};

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title,
    description,
    keywords: ['qris amount', 'qris dinamis', 'static to dynamic qris', 'qris nominal', 'add amount to qris', 'qris converter'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/qris/generator'),
    openGraph: buildOpenGraph(locale, '/qris/generator', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

export default function QRISGeneratorPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  return (
    <>
      <Script id="schema-software-qris" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <Script id="schema-howto-qris" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <PageContent locale={params.locale === 'de' ? 'de' : 'en'} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const de = locale === 'de';
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* ── Breadcrumb ───────────────────────────────────────────────────── */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'QRIS', href: '/qris' },
          { label: de ? 'Betrag einfügen' : 'Amount Converter' },
        ]}
      />

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden"
          style={{ backgroundColor: '#E53E3E' }}
        >
          <span
            className="fi fi-id"
            style={{ width: '2.5rem', height: '1.875rem', display: 'inline-block', backgroundSize: 'cover', borderRadius: '3px' }}
          />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {de ? 'QRIS-Betrag einfügen (statisch → dynamisch)' : 'QRIS Amount Converter (Static → Dynamic)'}
          </h1>
          <p className="mt-1 text-slate-500">
            {de
              ? 'Füge deinem vorhandenen statischen QRIS einen festen Betrag hinzu — der Kunde muss nichts mehr eintippen.'
              : 'Add a fixed amount to the static QRIS you already have — your customer no longer has to type it in.'}
          </p>
        </div>
      </div>

      {/* ── Honest box ───────────────────────────────────────────────────── */}
      <div className="rounded-2xl p-5 bg-amber-50 border border-amber-200 text-sm text-amber-800 space-y-1">
        <p className="font-semibold">
          {de ? 'Wir erstellen keine QRIS-Codes von Grund auf.' : "We don't create QRIS codes from scratch."}
        </p>
        <p>
          {de
            ? 'Ein funktionierender QRIS wird von deiner Bank oder deinem Zahlungsanbieter ausgestellt. Dieses Tool fügt dem QRIS, den du bereits hast, einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
            : 'A working QRIS is issued by your bank or payment provider. This tool adds a fixed amount to the QRIS you already have. Test with a small amount first.'}
        </p>
      </div>

      {/* ── Converter ────────────────────────────────────────────────────── */}
      <QRISGenerator />

      {/* ── Info Box ─────────────────────────────────────────────────────── */}
      <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-red-900 mb-2">
          {de ? 'Was genau geändert wird' : 'What exactly changes'}
        </h3>
        <p className="text-sm text-red-700 leading-relaxed">
          {de ? (
            <>
              Nur drei Felder: Point of Initiation (Tag 01) wird auf{' '}
              <code className="font-mono text-xs bg-red-100 px-1 rounded">12</code> gesetzt, der Betrag (Tag 54) als ganze
              Rupiah eingefügt oder ersetzt, und die CRC16-Prüfsumme (Tag 63) neu berechnet. Alles andere — die Acquirer-Daten in
              den Tags 26–50, der nationale QRIS-Eintrag in Tag 51 (<code className="font-mono text-xs bg-red-100 px-1 rounded">ID.CO.QRIS.WWW</code>,
              NMID, Kategorie), Name und Stadt — bleibt Byte für Byte gleich. Codes, die beschädigt sind oder kein QRIS sind, werden abgelehnt.
            </>
          ) : (
            <>
              Only three fields: Point of Initiation (tag 01) is set to{' '}
              <code className="font-mono text-xs bg-red-100 px-1 rounded">12</code>, the amount (tag 54) is inserted or replaced as
              whole rupiah, and the CRC16 checksum (tag 63) is recalculated. Everything else — the acquirer data in tags 26–50, the
              national QRIS entry in tag 51 (<code className="font-mono text-xs bg-red-100 px-1 rounded">ID.CO.QRIS.WWW</code>, NMID,
              category), name and city — stays byte for byte the same. Codes that are damaged or aren&apos;t QRIS are rejected.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
