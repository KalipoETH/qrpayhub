import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import DuitNowGenerator from '@/components/generators/DuitNowGenerator';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'DuitNow QR Amount Converter (Static → Dynamic) | QRPayHub';
const TITLE_DE = 'DuitNow-QR-Betrag einfügen (statisch → dynamisch) | QRPayHub';
const DESC_EN =
  'Add a fixed amount to your existing static DuitNow QR. Paste the payload or upload a photo of your DuitNow QR — processed in your browser, nothing uploaded.';
const DESC_DE =
  'Füge deinem vorhandenen statischen DuitNow QR einen festen Betrag hinzu. Payload einfügen oder Foto hochladen — Verarbeitung im Browser, nichts wird hochgeladen.';

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'DuitNow QR Amount Converter – QRPayHub',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  description: 'Adds a fixed amount to an existing static DuitNow QR code and recalculates the checksum. Runs in the browser; images and payloads are never uploaded.',
  url: 'https://www.qrpayhub.com/en/duitnow/generator',
  featureList: ['Paste or scan an existing static DuitNow QR', 'Shows merchant name, city, acquirer ID and QR ID', 'Inserts a fixed MYR amount', 'Download as PNG', 'Copy payload'],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to add an amount to a static DuitNow QR',
  description: 'Turn your static DuitNow QR into one with a fixed amount in 4 steps',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Add your static DuitNow QR', text: 'Paste the DuitNow QR payload or upload a photo or screenshot of your code. The image is processed on your device.' },
    { '@type': 'HowToStep', position: 2, name: 'Check the details', text: 'Confirm the merchant name, city, acquirer and QR ID belong to you.' },
    { '@type': 'HowToStep', position: 3, name: 'Enter the amount', text: 'Enter the amount in ringgit, with up to 2 decimals.' },
    { '@type': 'HowToStep', position: 4, name: 'Download or copy', text: 'Download the new QR as PNG or copy the payload. Test with a small amount first.' },
  ],
  tool: { '@type': 'HowToTool', name: 'QRPayHub DuitNow QR Amount Converter' },
  totalTime: 'PT1M',
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title,
    description,
    keywords: ['duitnow qr amount', 'static to dynamic duitnow', 'duitnow qr converter', 'add amount to duitnow qr', 'duitnow qr with amount'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/duitnow/generator'),
    openGraph: buildOpenGraph(locale, '/duitnow/generator', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

export default function DuitNowGeneratorPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return (
    <>
      <Script id="schema-software-duitnow" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <Script id="schema-howto-duitnow" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <PageContent locale={params.locale === 'de' ? 'de' : 'en'} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const de = locale === 'de';
  const code = 'font-mono text-xs px-1 rounded bg-red-100';
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* ── Breadcrumb ───────────────────────────────────────────────────── */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'DuitNow', href: '/duitnow' },
          { label: de ? 'Betrag einfügen' : 'Amount Converter' },
        ]}
      />

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden"
          style={{ backgroundColor: '#CC0001' }}
        >
          <span className="fi fi-my" style={{ width: '2.5rem', height: '1.875rem', display: 'inline-block', backgroundSize: 'cover', borderRadius: '3px' }} />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {de ? 'DuitNow-QR-Betrag einfügen (statisch → dynamisch)' : 'DuitNow QR Amount Converter (Static → Dynamic)'}
          </h1>
          <p className="mt-1 text-slate-500">
            {de
              ? 'Füge deinem vorhandenen statischen DuitNow QR einen festen Betrag hinzu — der Kunde muss nichts mehr eintippen.'
              : 'Add a fixed amount to the static DuitNow QR you already have — your customer no longer has to type it in.'}
          </p>
        </div>
      </div>

      {/* ── Honest box ───────────────────────────────────────────────────── */}
      <div className="rounded-2xl p-5 bg-amber-50 border border-amber-200 text-sm text-amber-800 space-y-1">
        <p className="font-semibold">
          {de ? 'Wir erstellen keine DuitNow-QR-Codes von Grund auf.' : "We don't create DuitNow QR codes from scratch."}
        </p>
        <p>
          {de
            ? 'Deine Bank oder dein E-Wallet stellt sie aus. Dieses Tool fügt dem Code, den du bereits hast, einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
            : 'Your bank or e-wallet issues them. This adds a fixed amount to the code you already have. Test with a small amount first.'}
        </p>
      </div>

      {/* ── Converter ────────────────────────────────────────────────────── */}
      <DuitNowGenerator />

      {/* ── Info Box ─────────────────────────────────────────────────────── */}
      <div className="rounded-2xl p-5 border" style={{ backgroundColor: '#fff5f5', borderColor: '#fecaca' }}>
        <h3 className="text-sm font-semibold mb-2" style={{ color: '#7f1d1d' }}>
          {de ? 'Was genau geändert wird' : 'What exactly changes'}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: '#991b1b' }}>
          {de ? (
            <>
              Nur zwei Felder: Der Betrag (Tag 54) wird mit zwei Nachkommastellen eingefügt oder ersetzt (z. B.{' '}
              <code className={code}>25.00</code>), und die CRC16-Prüfsumme (Tag 63) wird neu berechnet. Point of Initiation
              (Tag 01) bleibt <code className={code}>11</code>, wie in PayNets eigenen Beispielen mit Betrag; steht dort
              bereits <code className={code}>12</code>, bleibt es dabei. Alles andere — Tag 00 (<code className={code}>02</code> bei DuitNow),
              Tag 26 mit der AID <code className={code}>A0000006150001</code>, Acquirer-ID und QR-ID, Name und Stadt — bleibt
              Byte für Byte gleich. Codes, die beschädigt sind oder kein DuitNow QR sind, werden abgelehnt.
            </>
          ) : (
            <>
              Only two fields: the amount (tag 54) is inserted or replaced with two decimals (e.g.{' '}
              <code className={code}>25.00</code>), and the CRC16 checksum (tag 63) is recalculated. Point of Initiation
              (tag 01) stays <code className={code}>11</code>, as in PayNet&apos;s own examples that carry an amount; if your
              code already has <code className={code}>12</code>, that stays too. Everything else — tag 00 (<code className={code}>02</code> for DuitNow), tag 26 with
              the AID <code className={code}>A0000006150001</code>, the acquirer ID and QR ID, the name and city — stays byte
              for byte the same. Codes that are damaged or aren&apos;t DuitNow QR are rejected.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
