import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import CoDiGenerator from '@/components/generators/CoDiGenerator';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'SPEI / CLABE Transfer QR Generator (Mexico) – Free | QRPayHub';
const TITLE_DE = 'SPEI-/CLABE-Überweisungs-QR-Generator (Mexiko) – Kostenlos | QRPayHub';
const DESC_EN =
  'Free tool that puts Mexican bank transfer details (CLABE, beneficiary, amount, concept, reference) into a QR code. The payer scans to read them and makes a SPEI transfer manually. Not an official CoDi code.';
const DESC_DE =
  'Kostenloses Tool, das mexikanische Überweisungsdaten (CLABE, Begünstigter, Betrag, Verwendungszweck, Referenz) in einen QR-Code schreibt. Der Zahler liest sie per Scan und überweist manuell per SPEI. Kein offizieller CoDi-Code.';

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SPEI / CLABE Transfer QR (Mexico) – QRPayHub',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  description:
    'Free tool that encodes Mexican bank transfer details (CLABE, name, amount, concept, reference) as readable text in a QR code. Not an official CoDi code; payment is made manually via SPEI. All data stays in your browser.',
  url: 'https://www.qrpayhub.com/en/codi/generator',
  featureList: ['CLABE check-digit validation', 'Bank detection from CLABE', 'Download as PNG', 'Copy details to clipboard', 'Free to use'],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to create a SPEI / CLABE transfer-details QR code',
  description: 'Put Mexican bank transfer details into a QR code in 3 steps',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Enter transfer details', text: 'Enter the CLABE (or mobile number), beneficiary name, amount in MXN, concept and numeric reference' },
    { '@type': 'HowToStep', position: 2, name: 'Generate QR code', text: 'The QR code is generated instantly in your browser – no data is sent to any server' },
    { '@type': 'HowToStep', position: 3, name: 'Share it', text: 'Download the QR as PNG or copy the details. The payer scans it to read the details and makes a SPEI transfer manually in their banking app' },
  ],
  tool: { '@type': 'HowToTool', name: 'QRPayHub Generator' },
  totalTime: 'PT1M',
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title,
    description,
    keywords: ['spei qr', 'clabe qr generator', 'mexico bank transfer qr', 'clabe qr code', 'spei transfer details'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/codi/generator'),
    openGraph: buildOpenGraph(locale, '/codi/generator', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

export default function CoDiGeneratorPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="schema-software-codi" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <Script id="schema-howto-codi" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <PageContent locale={locale} />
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
          { label: 'SPEI / CLABE', href: '/codi' },
          { label: 'Generator' },
        ]}
      />

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden"
          style={{ backgroundColor: '#006847' }}
        >
          <span className="fi fi-mx" style={{ width: '2.5rem', height: '1.875rem', display: 'inline-block', backgroundSize: 'cover', borderRadius: '3px' }} />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {de ? 'SPEI-/CLABE-Überweisungs-QR (Mexiko)' : 'SPEI / CLABE Transfer QR (Mexico)'}
          </h1>
          <p className="mt-1 text-slate-500">
            {de
              ? 'Schreibt mexikanische Überweisungsdaten in einen QR-Code. Der Zahler scannt ihn, liest die Daten und überweist dann manuell per SPEI in seiner Banking-App.'
              : 'Puts Mexican bank transfer details into a QR code. The payer scans it, reads the details, then makes the SPEI transfer manually in their banking app.'}
          </p>
        </div>
      </div>

      {/* ── Not-CoDi notice ──────────────────────────────────────────────── */}
      <div className="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-sm text-amber-900 leading-relaxed">
        <strong>{de ? 'Kein offizieller CoDi-Code.' : 'Not an official CoDi code.'}</strong>{' '}
        {de
          ? 'Offizielle CoDi-Zahlungsanforderungen werden serverseitig über das System der Banxico erstellt und können von keinem Browser-Tool erzeugt werden. Dieser QR enthält die Überweisungsdaten als lesbaren Text — Banking-Apps lösen damit keine Zahlung automatisch aus.'
          : "Official CoDi payment requests are created server-side through Banxico's system and can't be produced by a browser tool. This QR contains the transfer details as readable text — banking apps will not trigger a payment from it automatically."}{' '}
        <Link href="/guides/mexico/codi-explained" className="font-semibold underline">
          {de ? 'Was ist CoDi? →' : 'What is CoDi? →'}
        </Link>
      </div>

      {/* ── Generator ────────────────────────────────────────────────────── */}
      <CoDiGenerator />

      {/* ── Info Box ─────────────────────────────────────────────────────── */}
      <div className="rounded-2xl p-5 space-y-2" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
        <h3 className="text-sm font-semibold" style={{ color: '#14532D' }}>
          {de ? 'So funktioniert dieser QR' : 'How this QR works'}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: '#166534' }}>
          {de ? (
            <>
              Der QR-Code enthält einfachen Text mit Begünstigtem, <strong>CLABE</strong> (bzw.
              Handynummer), erkannter Bank, Betrag in MXN, Verwendungszweck und Referenz. Jede
              Kamera-App zeigt diese Daten an. Der Zahler überträgt sie in seine Banking-App und führt
              eine normale Überweisung über <strong>SPEI</strong> aus, Mexikos Echtzeit-System für
              Überweisungen zwischen Banken.
            </>
          ) : (
            <>
              The QR code contains plain text with the beneficiary, <strong>CLABE</strong> (or mobile
              number), detected bank, amount in MXN, concept and reference. Any camera app shows these
              details. The payer copies them into their banking app and makes a normal transfer via{' '}
              <strong>SPEI</strong>, Mexico&apos;s real-time interbank transfer system.
            </>
          )}
        </p>
        <p className="text-sm leading-relaxed" style={{ color: '#166534' }}>
          {de
            ? 'Die CLABE ist Mexikos standardisierte 18-stellige Kontonummer; wir prüfen ihre Prüfziffer und erkennen die Bank am Bankcode. Überweisungen an eine Handynummer funktionieren nur, wenn die Bank des Zahlers das unterstützt.'
            : "The CLABE is Mexico's standard 18-digit account number; we check its check digit and detect the bank from the bank code. Transfers to a mobile number only work if the payer's bank supports them."}
        </p>
      </div>

    </div>
  );
}
