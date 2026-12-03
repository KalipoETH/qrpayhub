import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = "DuitNow QR Explained – Malaysia's National QR Standard 2026";
const TITLE_DE = 'DuitNow QR erklärt – Malaysias nationaler QR-Standard 2026';
const DESC_EN =
  "DuitNow QR is Malaysia's unified QR payment standard by PayNet. Learn how it works technically, how it differs from single-app QR, and how to add a fixed amount to your code.";
const DESC_DE =
  'DuitNow QR ist Malaysias einheitlicher QR-Zahlungsstandard von PayNet. So funktioniert er technisch, so unterscheidet er sich von Single-App-QR-Codes – und so fügst du deinem Code einen festen Betrag hinzu.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['duitnow qr', 'duitnow qr explained', 'malaysia qr standard', 'duitnow emv', 'paynet qr', 'duitnow qr format'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia/duitnow-qr-explained'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia/duitnow-qr-explained', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const STATS = (locale: 'en' | 'de') => [
  { value: 'PayNet',   label: locale === 'de' ? 'Betreiber' : 'Operator' },
  { value: 'RPP',      label: locale === 'de' ? 'Echtzeit-Abwicklung' : 'Real-time settlement' },
  { value: '1',        label: locale === 'de' ? 'QR für alle Apps' : 'QR for every app' },
  { value: 'EMV MPM',  label: locale === 'de' ? 'Technische Basis' : 'Technical basis' },
  { value: '458',      label: locale === 'de' ? 'Währungscode (MYR)' : 'Currency code (MYR)' },
  { value: 'CRC16',    label: locale === 'de' ? 'Sicherheitsprüfsumme' : 'Security checksum' },
];

// Layout per PayNet's DuitNow QR examples.
const EMV_TAGS = [
  { tag: '00',    content: '02',               desc: { en: 'Payload Format Indicator — DuitNow uses 02 (payloads start with 000202)', de: 'Payload-Format-Indikator — DuitNow verwendet 02 (Payload beginnt mit 000202)' } },
  { tag: '01',    content: '11 / 12',          desc: { en: 'Static (11) or dynamic (12); PayNet\'s examples keep 11 with an amount', de: 'Statisch (11) oder dynamisch (12); PayNets Beispiele behalten 11 mit Betrag' } },
  { tag: '26',    content: '…',                desc: { en: 'DuitNow template',                               de: 'DuitNow-Template' } },
  { tag: '26.00', content: 'A0000006150001',   desc: { en: 'AID (PayNet)',                                   de: 'AID (PayNet)' } },
  { tag: '26.01', content: '501664',           desc: { en: 'Acquirer ID (e.g. 588734 Maybank, 501664 Affin Bank)', de: 'Acquirer-ID (z. B. 588734 Maybank, 501664 Affin Bank)' } },
  { tag: '26.02', content: '123456789',        desc: { en: 'QR ID, issued by the bank or e-wallet',          de: 'QR-ID, von der Bank bzw. dem E-Wallet vergeben' } },
  { tag: '52',    content: '9999',             desc: { en: 'Merchant Category Code',                         de: 'Händlerkategoriecode' } },
  { tag: '53',    content: '458',              desc: { en: 'Currency (MYR)',                                 de: 'Währung (MYR)' } },
  { tag: '54',    content: '25.00',            desc: { en: 'Amount, 2 decimals (optional)',                  de: 'Betrag, 2 Nachkommastellen (optional)' } },
  { tag: '58',    content: 'MY',               desc: { en: 'Country Code',                                   de: 'Ländercode' } },
  { tag: '59',    content: 'QRCSDNBHD',        desc: { en: 'Merchant Name',                                  de: 'Händlername' } },
  { tag: '60',    content: 'BANGI',            desc: { en: 'Merchant City',                                  de: 'Händlerstadt' } },
  { tag: '62',    content: '…',                desc: { en: 'Additional data (optional, set by the issuer)',  de: 'Zusatzdaten (optional, vom Aussteller festgelegt)' } },
  { tag: '63',    content: 'XXXX',             desc: { en: 'CRC16 Checksum',                                 de: 'CRC16-Prüfsumme' } },
];

// PayNet's official example 1, with the amount changed to RM 25.00 by our
// amount converter (tag 01 stays 11 as in PayNet's examples, tag 54 → 25.00,
// CRC recomputed and verified).
const EXAMPLE_PAYLOAD = `000202
010211
2641
  0014A0000006150001
  0106501664
  0209123456789
52049999
5303458
540525.00
5802MY
5909QRCSDNBHD
6005BANGI
6304B486`;

const STATIC_VS_DYNAMIC = (locale: 'en' | 'de') => [
  { feature: locale === 'de' ? 'Tag 01' : 'Tag 01',           staticVal: '11',                                                  dynamicVal: locale === 'de' ? '11 oder 12 (PayNet-Beispiele: 11)' : '11 or 12 (PayNet examples: 11)' },
  { feature: locale === 'de' ? 'Betrag' : 'Amount',           staticVal: locale === 'de' ? 'Zahler gibt ihn ein' : 'Payer enters it', dynamicVal: locale === 'de' ? 'Im QR enthalten (Tag 54)' : 'Embedded (tag 54)' },
  { feature: locale === 'de' ? 'Wiederverwendbar' : 'Reusable', staticVal: '✅',                                                dynamicVal: locale === 'de' ? 'Meist pro Zahlung' : 'Usually per payment' },
  { feature: locale === 'de' ? 'Typischer Einsatz' : 'Typical use', staticVal: locale === 'de' ? 'Aufkleber an der Kasse, Stände' : 'Counter stickers, stalls', dynamicVal: locale === 'de' ? 'Kassensysteme, Rechnungen, E-Commerce' : 'POS terminals, invoices, e-commerce' },
];

const COMPARISON = (locale: 'en' | 'de') => [
  { feature: 'Apps',                                  duitnow: locale === 'de' ? 'Alle DuitNow-Apps' : 'All DuitNow apps', single: locale === 'de' ? 'Eine App' : 'One app' },
  { feature: 'Label',                                 duitnow: locale === 'de' ? 'Ein nationales' : 'One national',        single: locale === 'de' ? 'Pro Anbieter' : 'Per provider' },
  { feature: locale === 'de' ? 'Händleraufwand' : 'Merchant effort', duitnow: locale === 'de' ? 'Ein Code' : 'One code', single: locale === 'de' ? 'Ein Code pro Wallet' : 'One code per wallet' },
  { feature: locale === 'de' ? 'Land' : 'Country',    duitnow: 'Malaysia',                                                single: locale === 'de' ? 'Unterschiedlich' : 'Varies' },
];

const GENERATE_STEPS_EN = [
  'Get your static DuitNow QR from your bank or e-wallet app (a screenshot or photo works)',
  'Open the QRPayHub DuitNow QR Amount Converter and paste the payload or upload the image',
  'Check that the merchant name, acquirer and QR ID are yours',
  'Enter the amount in ringgit',
  'Download the new QR as PNG or copy the payload',
  '✅ Test with a small amount first',
];
const GENERATE_STEPS_DE = [
  'Statischen DuitNow QR aus deiner Bank- oder E-Wallet-App holen (Screenshot oder Foto genügt)',
  'QRPayHub-Betragskonverter für DuitNow QR öffnen und Payload einfügen oder Bild hochladen',
  'Prüfen, ob Händlername, Acquirer und QR-ID zu dir gehören',
  'Betrag in Ringgit eingeben',
  'Neuen QR als PNG herunterladen oder Payload kopieren',
  '✅ Zuerst mit einem kleinen Betrag testen',
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/malaysia/duitnow-qr-explained' },
};

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to add a fixed amount to a DuitNow QR code',
  description: 'Add a fixed amount to the static DuitNow QR your bank or e-wallet issued, with the free QRPayHub amount converter.',
  step: GENERATE_STEPS_EN.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function DuitNowQrExplainedPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-duitnow-qr-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-duitnow-qr-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div
            className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: '#CC0001' }}
          >
            {i + 1}
          </div>
          <p className="text-sm text-slate-700 pt-1">{text}</p>
        </li>
      ))}
    </ol>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const stats = STATS(locale);
  const svd = STATIC_VS_DYNAMIC(locale);
  const comparison = COMPARISON(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Malaysia', href: '/guides/malaysia' },
          { label: locale === 'de' ? 'DuitNow QR erklärt' : 'DuitNow QR Explained' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'DuitNow QR erklärt' : 'DuitNow QR Explained'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Ein QR-Code für jede malaysische Bank und E-Wallet'
            : 'One QR code, every Malaysian bank and e-wallet'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Stats */}
        <section className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-white border border-slate-100 rounded-2xl p-5 text-center shadow-sm">
              <div className="text-2xl font-bold" style={{ color: '#CC0001' }}>{value}</div>
              <div className="text-xs text-slate-500 mt-1">{label}</div>
            </div>
          ))}
        </section>

        {/* What is DuitNow QR */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Was ist DuitNow QR?' : 'What is DuitNow QR?'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {locale === 'de' ? (
              <>
                <p>
                  <strong>DuitNow QR</strong> ist Malaysias nationaler, interoperabler QR-Standard. Er
                  wird von <strong>PayNet (Payments Network Malaysia)</strong> betrieben und wurde nach
                  den DuitNow-Überweisungen eingeführt. Technisch basiert er auf dem{' '}
                  <strong>EMVCo Merchant-Presented QR</strong> — demselben internationalen Standard wie
                  PayNow, PromptPay, QRIS oder PIX.
                </p>
                <p>
                  Der Kern der Idee: <strong>Ein QR-Code funktioniert mit allen DuitNow-fähigen Banken
                  und E-Wallets</strong> — Maybank, CIMB, Touch &apos;n Go, GrabPay, Boost und viele
                  mehr. Vorher klebten an malaysischen Kassen oft fünf oder sechs verschiedene
                  App-spezifische QR-Aufkleber nebeneinander. Kunden mussten den passenden finden,
                  Händler mehrere Verträge pflegen.
                </p>
                <p>
                  Mit DuitNow QR reicht <strong>ein einziges, national einheitliches Label</strong>.
                  Gleichzeitig ist DuitNow QR mit dem <strong>ASEAN-Netzwerk für grenzüberschreitende
                  QR-Zahlungen</strong> verbunden — so können Besucher aus Singapur, Thailand und
                  Indonesien bei teilnehmenden Händlern mit ihrer heimischen App bezahlen.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>DuitNow QR</strong> is Malaysia&apos;s national interoperable QR standard. It
                  is operated by <strong>PayNet (Payments Network Malaysia)</strong> and was rolled out
                  after DuitNow transfers. Technically it is based on <strong>EMVCo Merchant-Presented
                  QR</strong> — the same international standard used by PayNow, PromptPay, QRIS and PIX.
                </p>
                <p>
                  The core idea: <strong>one QR code works with every DuitNow-enabled bank and
                  e-wallet</strong> — Maybank, CIMB, Touch &apos;n Go, GrabPay, Boost and many more.
                  Before, Malaysian counters were often plastered with five or six app-specific QR
                  stickers side by side. Customers had to find the right one, and merchants had to
                  manage several contracts.
                </p>
                <p>
                  With DuitNow QR, <strong>one single national label</strong> is enough. DuitNow QR is
                  also connected to the <strong>ASEAN cross-border QR network</strong> — which is how
                  visitors from Singapore, Thailand and Indonesia can pay at participating merchants
                  with their home apps.
                </p>
              </>
            )}
          </div>
        </section>

        {/* How it works */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Wie DuitNow QR funktioniert' : 'How DuitNow QR Works'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {locale === 'de' ? (
              <>
                <p>
                  Der Händler zeigt <strong>einen</strong> DuitNow-QR-Code — als Aufkleber, Aufsteller
                  oder auf dem Display des Kassensystems. Der Kunde scannt ihn mit einer beliebigen
                  DuitNow-fähigen App. Die App liest aus dem Code, wohin das Geld gehen soll (Acquirer-ID
                  und QR-ID, die die Bank des Händlers vergeben hat), zeigt den Händlernamen zur Kontrolle an
                  und fragt nach Bestätigung.
                </p>
                <p>
                  Es gibt zwei Varianten: Ein <strong>statischer QR</strong> enthält keinen Betrag — der
                  Kunde tippt ihn selbst ein. Ein <strong>dynamischer QR</strong> enthält den Betrag
                  bereits, typischerweise vom Kassensystem für jede Zahlung neu erzeugt.
                </p>
                <p>
                  Abgewickelt wird die Zahlung in Echtzeit über PayNets{' '}
                  <strong>RPP (Real-time Retail Payments Platform)</strong>. Der Händler bekommt das
                  Geld innerhalb von Sekunden gutgeschrieben, egal welche Bank oder Wallet der Kunde
                  nutzt.
                </p>
              </>
            ) : (
              <>
                <p>
                  The merchant displays <strong>one</strong> DuitNow QR code — as a sticker, standee or
                  on the POS screen. The customer scans it with any DuitNow-enabled app. The app reads
                  where the money should go (the acquirer ID and QR ID issued by the merchant&apos;s bank),
                  shows the merchant name for confirmation and asks the customer to approve.
                </p>
                <p>
                  There are two variants: a <strong>static QR</strong> contains no amount — the customer
                  types it in. A <strong>dynamic QR</strong> already contains the amount, typically
                  generated fresh by the POS system for each payment.
                </p>
                <p>
                  The payment settles in real time through PayNet&apos;s <strong>RPP (Real-time Retail
                  Payments Platform)</strong>. The merchant is credited within seconds, no matter which
                  bank or wallet the customer uses.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Payload technical */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Der DuitNow-QR-Payload — technisch' : 'The DuitNow QR Payload — Technical'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'So ist ein DuitNow-QR-Payload aufgebaut (nach den Beispielen von PayNet). Der Payload besteht aus TLV-Datenobjekten (Tag-Length-Value). Acquirer-ID und QR-ID vergibt die Bank bzw. das E-Wallet — deshalb lässt sich ein funktionierender Code nicht aus einer Telefonnummer bauen:'
              : "This is how a DuitNow QR payload is structured (following PayNet's examples). The payload is made up of TLV (Tag-Length-Value) data objects. The acquirer ID and QR ID are issued by the bank or e-wallet — which is why a working code can't be built from a phone number:"}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {['Tag', locale === 'de' ? 'Inhalt' : 'Content', locale === 'de' ? 'Beschreibung' : 'Description'].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EMV_TAGS.map((row) => (
                  <tr key={row.tag} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-blue-700">{row.tag}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">{row.content}</td>
                    <td className="px-4 py-3 text-slate-600">{locale === 'de' ? row.desc.de : row.desc.en}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Example payload */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Beispiel-Payload' : 'Example Payload'}
          </h2>
          <p className="text-slate-600 text-[15px]">
            {locale === 'de'
              ? 'Offizielles PayNet-Beispiel (Test-Händler), mit unserem Betragskonverter auf RM 25,00 gesetzt (formatiert zur besseren Lesbarkeit):'
              : "PayNet's official example (test merchant), set to RM 25.00 with our amount converter (formatted for readability):"}
          </p>
          <pre className="bg-slate-900 text-red-300 rounded-2xl p-5 text-xs overflow-x-auto leading-relaxed font-mono">
            {EXAMPLE_PAYLOAD}
          </pre>
          <p className="text-xs text-slate-400">
            {locale === 'de'
              ? '* Die letzten 4 Zeichen (B486) sind die CRC16-Prüfsumme über den gesamten vorherigen Payload. Im echten QR-Code steht alles in einer Zeile ohne Leerzeichen.'
              : '* The last 4 characters (B486) are the CRC16 checksum over the entire preceding payload. In the real QR code everything is on one line without spaces.'}
          </p>
        </section>

        {/* Static vs dynamic */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Statischer vs. dynamischer DuitNow QR' : 'Static vs Dynamic DuitNow QR'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {['', locale === 'de' ? 'Statisch' : 'Static', locale === 'de' ? 'Dynamisch' : 'Dynamic'].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {svd.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">{row.feature}</td>
                    <td className="px-4 py-3 text-slate-600">{row.staticVal}</td>
                    <td className="px-4 py-3 text-slate-600">{row.dynamicVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* DuitNow vs single-app */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'DuitNow QR vs. Single-App-QR' : 'DuitNow QR vs Single-App QR'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {['', 'DuitNow QR', locale === 'de' ? 'Single-App-QR' : 'Single-app QR'].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparison.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">{row.feature}</td>
                    <td className="px-4 py-3 text-slate-600">{row.duitnow}</td>
                    <td className="px-4 py-3 text-slate-600">{row.single}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            {locale === 'de' ? (
              <>Vergleiche auch Singapurs Multi-Scheme-Ansatz: <Link href="/guides/singapore/sgqr-explained" className="text-blue-700 hover:underline">SGQR erklärt</Link></>
            ) : (
              <>Compare Singapore&apos;s multi-scheme approach: <Link href="/guides/singapore/sgqr-explained" className="text-blue-700 hover:underline">SGQR explained</Link></>
            )}
          </p>
        </section>

        {/* Generate */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Einen festen Betrag zu deinem DuitNow QR hinzufügen' : 'How to Add a Fixed Amount to Your DuitNow QR'}
          </h2>
          <StepList steps={locale === 'de' ? GENERATE_STEPS_DE : GENERATE_STEPS_EN} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Wir erstellen keine DuitNow-QR-Codes von Grund auf' : "We don't create DuitNow QR codes from scratch"}
          </p>
          <p className="text-sm text-slate-600">
            {locale === 'de'
              ? 'Deine Bank oder dein E-Wallet stellt sie aus. Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
              : 'Your bank or e-wallet issues them. Our tool adds a fixed amount to the code you already have. Test with a small amount first.'}
          </p>
          <Link
            href="/duitnow/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#CC0001' }}
          >
            {locale === 'de' ? 'Betrag zu deinem DuitNow QR hinzufügen →' : 'Add an amount to your DuitNow QR →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{locale === 'de' ? 'Mehr zu Malaysia' : 'Related in Malaysia'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={locale === 'de' ? 'Wie man DuitNow benutzt' : 'How to Use DuitNow'}
              url="/guides/malaysia/how-to-use-duitnow"
              description={locale === 'de' ? 'Schritt-für-Schritt-Anleitung' : 'Step-by-step instructions'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📷"
              name={locale === 'de' ? 'DuitNow QR scannen' : 'Scan DuitNow QR'}
              url="/guides/malaysia/scan-duitnow-qr"
              description={locale === 'de' ? "Mit Touch 'n Go, Maybank oder deiner App" : "With Touch 'n Go, Maybank or your app"}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇲🇾"
              name="Malaysia Hub"
              url="/guides/malaysia"
              description={locale === 'de' ? 'Alles über Bezahlen in Malaysia' : 'Everything about paying in Malaysia'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
