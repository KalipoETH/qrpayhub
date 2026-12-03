import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import QRPhGenerator from '@/components/generators/QRPhGenerator';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'QR Ph Amount Converter (Static → Dynamic) | QRPayHub';
const TITLE_DE = 'QR-Ph-Betrag einfügen (statisch → dynamisch) | QRPayHub';
const DESC_EN =
  'Add a fixed amount to your existing static QR Ph — e.g. your GCash or Maya personal QR. Paste the payload or upload a photo — processed in your browser, nothing uploaded.';
const DESC_DE =
  'Füge deinem vorhandenen statischen QR Ph einen festen Betrag hinzu — z. B. deinem persönlichen GCash- oder Maya-QR. Payload einfügen oder Foto hochladen — Verarbeitung im Browser, nichts wird hochgeladen.';

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'QR Ph Amount Converter – QRPayHub',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  description: 'Adds a fixed amount to an existing static QR Ph code and recalculates the checksum. Runs in the browser; images and payloads are never uploaded.',
  url: 'https://www.qrpayhub.com/en/qr-ph/generator',
  featureList: ['Paste or scan an existing static QR Ph', 'Shows P2P/P2M type, bank or e-wallet (BIC), name and city', 'Inserts a fixed PHP amount', 'Download as PNG', 'Copy payload'],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to add an amount to a static QR Ph code',
  description: 'Turn your static QR Ph into one with a fixed amount in 4 steps',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Add your static QR Ph', text: 'Paste the QR Ph payload or upload a photo or screenshot of your code (in GCash or Maya: "Receive" / "My QR"). The image is processed on your device.' },
    { '@type': 'HowToStep', position: 2, name: 'Check the details', text: 'Confirm the bank or e-wallet, account name and city belong to you.' },
    { '@type': 'HowToStep', position: 3, name: 'Enter the amount', text: 'Enter the amount in pesos, with up to 2 decimals.' },
    { '@type': 'HowToStep', position: 4, name: 'Download or copy', text: 'Download the new QR as PNG or copy the payload. Test with a small amount first.' },
  ],
  tool: { '@type': 'HowToTool', name: 'QRPayHub QR Ph Amount Converter' },
  totalTime: 'PT1M',
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title,
    description,
    keywords: ['qr ph amount', 'gcash qr with amount', 'maya qr amount', 'static to dynamic qr ph', 'qr ph converter', 'instapay qr amount'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/qr-ph/generator'),
    openGraph: buildOpenGraph(locale, '/qr-ph/generator', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

export default function QRPhGeneratorPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return (
    <>
      <Script id="schema-software-qr-ph" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <Script id="schema-howto-qr-ph" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <PageContent locale={params.locale === 'de' ? 'de' : 'en'} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const de = locale === 'de';
  const code = 'font-mono text-xs bg-blue-100 px-1 rounded';
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* ── Breadcrumb ───────────────────────────────────────────────────── */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'QR Ph', href: '/qr-ph' },
          { label: de ? 'Betrag einfügen' : 'Amount Converter' },
        ]}
      />

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden"
          style={{ backgroundColor: '#0038A8' }}
        >
          <span className="fi fi-ph" style={{ width: '2.5rem', height: '1.875rem', display: 'inline-block', backgroundSize: 'cover', borderRadius: '3px' }} />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {de ? 'QR-Ph-Betrag einfügen (statisch → dynamisch)' : 'QR Ph Amount Converter (Static → Dynamic)'}
          </h1>
          <p className="mt-1 text-slate-500">
            {de
              ? 'Füge deinem vorhandenen statischen QR Ph einen festen Betrag hinzu — der Zahlende muss nichts mehr eintippen.'
              : 'Add a fixed amount to the static QR Ph you already have — the payer no longer has to type it in.'}
          </p>
        </div>
      </div>

      {/* ── Honest box ───────────────────────────────────────────────────── */}
      <div className="rounded-2xl p-5 bg-amber-50 border border-amber-200 text-sm text-amber-800 space-y-1">
        <p className="font-semibold">
          {de ? 'Wir erstellen keine QR-Ph-Codes von Grund auf.' : "We don't create QR Ph codes from scratch."}
        </p>
        <p>
          {de
            ? 'Deine Bank oder dein E-Wallet stellt sie aus. Dieses Tool fügt dem Code, den du bereits hast, einen festen Betrag hinzu. In GCash oder Maya kannst du deinen persönlichen QR unter „Receive“ / „My QR“ herunterladen. Teste zuerst mit einem kleinen Betrag.'
            : 'Your bank or e-wallet issues them. This adds a fixed amount to the code you already have. In GCash or Maya you can download your personal QR under "Receive" / "My QR". Test with a small amount first.'}
        </p>
      </div>

      {/* ── Converter ────────────────────────────────────────────────────── */}
      <QRPhGenerator />

      {/* ── Info Box ─────────────────────────────────────────────────────── */}
      <div className="rounded-2xl p-5" style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
        <h3 className="text-sm font-semibold mb-2" style={{ color: '#1E3A5F' }}>
          {de ? 'Was genau geändert wird' : 'What exactly changes'}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: '#1D4ED8' }}>
          {de ? (
            <>
              Nur drei Felder: Point of Initiation (Tag 01) wird auf <code className={code}>12</code> gesetzt, der Betrag
              (Tag 54) mit zwei Nachkommastellen eingefügt oder ersetzt (z. B. <code className={code}>150.00</code>), und die
              CRC16-Prüfsumme (Tag 63) neu berechnet. Alles andere — das P2P-Template in Tag 27
              (<code className={code}>com.p2pqrpay</code>) bzw. das Händler-Template in Tag 28
              (<code className={code}>ph.ppmi.p2m</code>) mit dem BIC der ausgebenden Bank, Name und Stadt — bleibt Byte für
              Byte gleich. Codes, die beschädigt sind oder kein QR Ph sind, werden abgelehnt.
            </>
          ) : (
            <>
              Only three fields: Point of Initiation (tag 01) is set to <code className={code}>12</code>, the amount (tag 54)
              is inserted or replaced with two decimals (e.g. <code className={code}>150.00</code>), and the CRC16 checksum
              (tag 63) is recalculated. Everything else — the P2P template in tag 27 (<code className={code}>com.p2pqrpay</code>)
              or the merchant template in tag 28 (<code className={code}>ph.ppmi.p2m</code>) with the issuing bank&apos;s BIC,
              the name and city — stays byte for byte the same. Codes that are damaged or aren&apos;t QR Ph are rejected.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
