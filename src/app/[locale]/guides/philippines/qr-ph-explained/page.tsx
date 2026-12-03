import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = "QR Ph Explained – The Philippines' National QR Standard 2026";
const TITLE_DE = 'QR Ph erklärt – der nationale QR-Standard der Philippinen 2026';
const DESC_EN =
  "QR Ph is the Philippines' interoperable QR payment standard by the BSP, running over InstaPay. Learn how it works technically and how GCash, Maya and banks use it.";
const DESC_DE =
  'QR Ph ist der interoperable QR-Zahlungsstandard der philippinischen Zentralbank BSP und läuft über InstaPay. So funktioniert er technisch und so nutzen ihn GCash, Maya und die Banken.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['qr ph explained', 'what is qr ph', 'qr ph instapay', 'qr ph p2m', 'qr ph emv', 'national qr code standard philippines'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines/qr-ph-explained'),
    openGraph: buildOpenGraph(locale, '/guides/philippines/qr-ph-explained', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

// Synthetic merchant (P2M) code — not a real account. Static version converted
// with ₱150.00 by our amount converter (src/lib/standards/qrph.ts); CRC verified.
const EXAMPLE_PAYLOAD =
  '00020101021228470011ph.ppmi.p2m0111BNORPHMMXXX0313TEST0000000015204541153036085406150.005802PH5920SARI-SARI TEST STORE6009Cebu City63048937';

const TAGS = [
  { id: '00',    en: ['Payload Format Indicator', '01'],                                                 de: ['Payload-Format-Indikator', '01'] },
  { id: '01',    en: ['Point of Initiation', '11 = no amount (static) · 12 = amount included'],          de: ['Point of Initiation', '11 = ohne Betrag (statisch) · 12 = mit Betrag'] },
  { id: '27',    en: ['Personal (P2P) template', 'Sub-tag 00 = com.p2pqrpay'],                           de: ['Privat-Template (P2P)', 'Sub-Tag 00 = com.p2pqrpay'] },
  { id: '28',    en: ['Merchant (P2M) template', 'Sub-tag 00 = ph.ppmi.p2m'],                            de: ['Händler-Template (P2M)', 'Sub-Tag 00 = ph.ppmi.p2m'] },
  { id: '27/28.01', en: ['Issuer BIC', 'e.g. GXCHPHM2XXX (GCash), PAPHPHM1XXX (Maya), BNORPHMMXXX (BDO)'], de: ['BIC des Ausstellers', 'z. B. GXCHPHM2XXX (GCash), PAPHPHM1XXX (Maya), BNORPHMMXXX (BDO)'] },
  { id: '27/28.02+', en: ['Account reference', 'Set by the issuing bank or e-wallet'],                   de: ['Kontoreferenz', 'Von der ausgebenden Bank bzw. dem E-Wallet festgelegt'] },
  { id: '52',    en: ['Merchant Category Code', 'e.g. 5411'],                                            de: ['Händlerkategorie (MCC)', 'z. B. 5411'] },
  { id: '53',    en: ['Transaction Currency', '608 (PHP)'],                                              de: ['Transaktionswährung', '608 (PHP)'] },
  { id: '54',    en: ['Transaction Amount', 'Optional, 2 decimals — e.g. 150.00'],                       de: ['Transaktionsbetrag', 'Optional, 2 Nachkommastellen — z. B. 150.00'] },
  { id: '58',    en: ['Country Code', 'PH'],                                                             de: ['Ländercode', 'PH'] },
  { id: '59',    en: ['Name', 'Merchant name; personal codes often masked, e.g. JU*N D.'],               de: ['Name', 'Händlername; bei Privat-Codes oft maskiert, z. B. JU*N D.'] },
  { id: '60',    en: ['City', 'e.g. Cebu City'],                                                         de: ['Stadt', 'z. B. Cebu City'] },
  { id: '62',    en: ['Additional Data', 'Optional, set by the issuer'],                                 de: ['Zusatzdaten', 'Optional, vom Aussteller festgelegt'] },
  { id: '63',    en: ['CRC', 'CRC16-CCITT (poly 0x1021, init 0xFFFF), 4 hex characters'],                de: ['CRC', 'CRC16-CCITT (Poly 0x1021, Init 0xFFFF), 4 Hex-Zeichen'] },
];

const STATIC_VS_DYNAMIC = [
  { en: ['Amount',        'Payer types it in',                    'Preset in the QR'],                        de: ['Betrag',        'Zahler tippt ihn ein',                   'Im QR vorgegeben'] },
  { en: ['Tag 01',        '11',                                   '12'],                                      de: ['Tag 01',        '11',                                     '12'] },
  { en: ['Typical use',   'Printed at a stall or counter',        'Shown on a till or invoice per sale'],     de: ['Typischer Einsatz', 'Ausgedruckt am Stand oder Tresen',    'Pro Verkauf an Kasse oder Rechnung'] },
  { en: ['Reusable',      'Yes, indefinitely',                    'Usually for one transaction'],             de: ['Wiederverwendbar', 'Ja, unbegrenzt',                      'Meist für eine Transaktion'] },
  { en: ['Typo risk',     'Payer can mistype the amount',         'None — amount is fixed'],                  de: ['Tippfehler-Risiko', 'Zahler kann sich vertippen',         'Keins — Betrag ist fix'] },
];

const QRPH_VS_APP = [
  { en: ['Apps',        'GCash, Maya, participating banks', 'One app only'],     de: ['Apps',        'GCash, Maya, teilnehmende Banken', 'Nur eine App'] },
  { en: ['Standard',    'BSP national (EMVCo-based)',        'Proprietary'],     de: ['Standard',    'BSP-national (EMVCo-basiert)',      'Proprietär'] },
  { en: ['Settlement',  'InstaPay, real time',               'Varies'],          de: ['Abwicklung',  'InstaPay, in Echtzeit',             'Unterschiedlich'] },
  { en: ['For merchants', 'One QR for every customer',       'One QR per app'],  de: ['Für Händler', 'Ein QR für alle Kunden',            'Ein QR pro App'] },
];

const HOW_STEPS_EN = [
  'The merchant displays one QR Ph code — printed (static) or shown on a till with the amount (dynamic).',
  'The customer opens GCash, Maya or a participating bank app and taps the scan or "Pay QR" option.',
  'The app reads the EMV fields: the issuer BIC and account reference in tag 27 or 28, name, city and — if included — the amount.',
  'The customer checks the name and amount, then confirms with MPIN or biometrics.',
  'The payment is routed over InstaPay and settles in real time; both sides get a confirmation.',
];
const HOW_STEPS_DE = [
  'Der Händler zeigt einen QR-Ph-Code — ausgedruckt (statisch) oder mit Betrag an der Kasse (dynamisch).',
  'Der Kunde öffnet GCash, Maya oder eine teilnehmende Banking-App und tippt auf Scannen bzw. „Pay QR“.',
  'Die App liest die EMV-Felder: BIC des Ausstellers und Kontoreferenz in Tag 27 oder 28, Name, Stadt und — falls enthalten — den Betrag.',
  'Der Kunde prüft Name und Betrag und bestätigt per MPIN oder Biometrie.',
  'Die Zahlung läuft über InstaPay und wird in Echtzeit abgewickelt; beide Seiten erhalten eine Bestätigung.',
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/philippines/qr-ph-explained' },
};

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How a QR Ph payment works',
  description: 'The steps of a QR Ph payment from scan to InstaPay settlement.',
  step: HOW_STEPS_EN.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function QRPhExplainedPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-qrph-explained-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-qrph-explained-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#0038A8' }}>
            {i + 1}
          </div>
          <p className="text-sm text-slate-700 pt-1">{text}</p>
        </li>
      ))}
    </ol>
  );
}

function CompareTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-left">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r[0]} className="hover:bg-slate-50">
              {r.map((cell, i) => (
                <td key={i} className={i === 0 ? 'px-4 py-3 font-semibold text-slate-700' : 'px-4 py-3 text-slate-600'}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const de = locale === 'de';
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: de ? 'Philippinen' : 'Philippines', href: '/guides/philippines' },
          { label: de ? 'QR Ph erklärt' : 'QR Ph Explained' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'QR Ph erklärt' : 'QR Ph Explained'}
        </h1>
        <p className="text-lg text-slate-500">
          {de
            ? 'Ein nationaler QR-Standard hinter GCash, Maya und den Banken'
            : 'One national QR standard behind GCash, Maya and the banks'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is QR Ph */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was ist QR Ph?' : 'What is QR Ph?'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  <strong>QR Ph</strong> ist der nationale QR-Zahlungsstandard der Philippinen. Eingeführt
                  wurde er von der Zentralbank, der <strong>Bangko Sentral ng Pilipinas (BSP)</strong>, im
                  Rahmen des National QR Code Standard von 2019.
                </p>
                <p>
                  Vorher hatte fast jede App ihren eigenen QR-Code: Ein Händler brauchte einen Aufsteller für
                  GCash, einen für Maya und noch einen für seine Bank. QR Ph räumt damit auf. Ein Code
                  funktioniert mit <strong>GCash, Maya und teilnehmenden Banken</strong>, und die Zahlung wird
                  über <strong>InstaPay</strong>, das Echtzeit-Überweisungssystem des Landes, abgewickelt.
                </p>
                <p>Es gibt zwei Varianten:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>QR Ph P2P</strong> (Person zu Person): Geld an Freunde oder Familie senden, indem man deren QR scannt.</li>
                  <li><strong>QR Ph P2M</strong> (Person zu Händler): im Laden, am Stand oder online bezahlen.</li>
                </ul>
                <p>
                  Technisch basiert QR Ph auf dem <strong>EMVCo Merchant-Presented QR</strong>-Standard —
                  derselben Grundlage wie PromptPay in Thailand, PayNow in Singapur oder DuitNow in Malaysia.
                  Der Händler zeigt den Code, der Kunde scannt ihn.
                </p>
                <p>
                  Für Reisende heißt das: Wer eine philippinische App wie GCash oder Maya nutzen kann, kann fast
                  überall dort zahlen, wo ein QR-Ph-Aufsteller steht. Ausländische Apps sind ein anderes Thema —
                  dazu unten mehr.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>QR Ph</strong> is the Philippines&apos; national QR payment standard. It was introduced
                  by the central bank, the <strong>Bangko Sentral ng Pilipinas (BSP)</strong>, under the National
                  QR Code Standard of 2019.
                </p>
                <p>
                  Before that, almost every app had its own QR code: a merchant needed one stand for GCash,
                  another for Maya and yet another for their bank. QR Ph cleans that up. One code works across{' '}
                  <strong>GCash, Maya and participating banks</strong>, and the payment is settled over{' '}
                  <strong>InstaPay</strong>, the country&apos;s real-time transfer system.
                </p>
                <p>There are two flavours:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>QR Ph P2P</strong> (person-to-person): send money to friends or family by scanning their QR.</li>
                  <li><strong>QR Ph P2M</strong> (person-to-merchant): pay in shops, at stalls or online.</li>
                </ul>
                <p>
                  Technically, QR Ph is based on the <strong>EMVCo Merchant-Presented QR</strong> standard — the
                  same foundation as PromptPay in Thailand, PayNow in Singapore and DuitNow in Malaysia. The
                  merchant shows the code; the customer scans it.
                </p>
                <p>
                  For travellers this means: if you can use a Philippine app like GCash or Maya, you can pay
                  almost anywhere a QR Ph stand is displayed. Foreign apps are a different story — more on that
                  below.
                </p>
              </>
            )}
          </div>
        </section>

        {/* How it works */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Wie QR Ph funktioniert' : 'How QR Ph Works'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Ein Code, viele Apps, eine Abwicklung: Egal, mit welcher teilnehmenden App der Kunde scannt — das Geld läuft über InstaPay und kommt in Echtzeit an.'
              : 'One code, many apps, one settlement rail: whichever participating app the customer scans with, the money moves over InstaPay and arrives in real time.'}
          </p>
          <StepList steps={de ? HOW_STEPS_DE : HOW_STEPS_EN} />
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Statische Codes enthalten keinen Betrag — der Kunde tippt ihn selbst ein. Dynamische Codes werden pro Verkauf erzeugt und enthalten den Betrag bereits. Details in der Tabelle weiter unten.'
              : 'Static codes carry no amount — the customer types it in. Dynamic codes are created per sale and already include the amount. Details in the table further down.'}
          </p>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Grenzüberschreitend ist QR Ph noch im Aufbau und weniger ausgereift als in Thailand oder Singapur. Ausländische Apps funktionieren — wenn überhaupt — nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'Cross-border, QR Ph is still developing and less mature than in Thailand or Singapore. Foreign apps work — if at all — only at participating merchants; a card is the reliable fallback.'}
          </div>
        </section>

        {/* Payload */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Der QR-Ph-Payload — technisch' : 'The QR Ph Payload — Technical'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Ein QR-Ph-Code ist ein Textstring aus EMV-TLV-Feldern: jeweils 2 Ziffern Tag-ID, 2 Ziffern Länge, dann der Wert. Ein Code enthält entweder Tag 27 (privat) oder Tag 28 (Händler).'
              : 'A QR Ph code is a text string of EMV TLV fields: 2 digits tag ID, 2 digits length, then the value. A code carries either tag 27 (personal) or tag 28 (merchant).'}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">Tag</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Feld' : 'Field'}</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Wert' : 'Value'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TAGS.map((t) => {
                  const [field, value] = de ? t.de : t.en;
                  const sub = t.id.includes('.');
                  return (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className={`px-4 py-2.5 font-mono text-xs ${sub ? 'pl-8 text-slate-500' : 'text-slate-800 font-semibold'}`}>{t.id}</td>
                      <td className="px-4 py-2.5 text-slate-700">{field}</td>
                      <td className="px-4 py-2.5 text-slate-600 font-mono text-xs">{value}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              {de ? 'Beispiel-Payload (synthetisch, gültige CRC)' : 'Example payload (synthetic, valid CRC)'}
            </p>
            <pre className="bg-slate-100 text-slate-800 text-xs rounded-xl p-4 overflow-x-auto whitespace-pre-wrap break-all">{EXAMPLE_PAYLOAD}</pre>
            <p className="text-sm text-slate-500">
              {de
                ? 'Fiktiver Händler-Code (Tag 28, BIC von BDO, Test-Kontoreferenz) für einen Sari-Sari-Laden in Cebu City, mit unserem Betragskonverter auf ₱150.00 gesetzt. Daher Tag 01 = 12 und Tag 54 = 150.00.'
                : 'A fictitious merchant code (tag 28, BDO\'s BIC, test account reference) for a sari-sari store in Cebu City, set to ₱150.00 with our amount converter. Hence tag 01 = 12 and tag 54 = 150.00.'}
            </p>
          </div>
          <div className="rounded-xl p-4 text-sm" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e3a8a' }}>
            ℹ️ {de
              ? 'Die Kontoreferenz in Tag 27/28 kann nur die ausgebende Bank bzw. das E-Wallet erzeugen — deshalb lässt sich ein funktionierender QR Ph nicht aus einer Telefonnummer bauen. Unser Tool fügt nur einem Code, den du bereits hast, einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
              : "Only the issuing bank or e-wallet can create the account reference in tag 27/28 — so a working QR Ph can't be built from a phone number. Our tool only adds a fixed amount to a code you already have. Test with a small amount first."}
          </div>
        </section>

        {/* Static vs dynamic */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Statischer vs. dynamischer QR Ph' : 'Static vs Dynamic QR Ph'}</h2>
          <CompareTable
            head={['', de ? 'Statisch' : 'Static', de ? 'Dynamisch' : 'Dynamic']}
            rows={STATIC_VS_DYNAMIC.map((r) => (de ? r.de : r.en))}
          />
          <p className="text-sm text-slate-500">
            {de
              ? 'Unser Betragskonverter macht aus einem statischen Code einen mit festem Betrag: Tag 01 wird 12, Tag 54 wird eingefügt, die Prüfsumme neu berechnet.'
              : 'Our amount converter turns a static code into one with a fixed amount: tag 01 becomes 12, tag 54 is inserted and the checksum is recalculated.'}
          </p>
        </section>

        {/* QR Ph vs app-specific */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'QR Ph vs. App-eigene QR-Codes' : 'QR Ph vs App-Specific QR'}</h2>
          <CompareTable
            head={['', 'QR Ph', de ? 'App-eigener QR' : 'App-specific QR']}
            rows={QRPH_VS_APP.map((r) => (de ? r.de : r.en))}
          />
          <p className="text-sm">
            <Link href="/guides/philippines/how-to-use-gcash" className="text-blue-700 font-medium hover:underline">
              {de ? 'So zahlst du mit GCash per QR Ph →' : 'How to pay with GCash via QR Ph →'}
            </Link>
          </p>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
            {de ? 'Einen festen Betrag zu deinem QR Ph hinzufügen' : 'Add a fixed amount to your QR Ph'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Wir erstellen keine QR-Ph-Codes von Grund auf — deine Bank oder dein E-Wallet stellt sie aus (in GCash oder Maya: „Receive“ / „My QR“). Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu, direkt im Browser.'
              : 'We don\'t create QR Ph codes from scratch — your bank or e-wallet issues them (in GCash or Maya: "Receive" / "My QR"). Our tool adds a fixed amount to the code you already have, right in your browser.'}
          </p>
          <Link
            href="/qr-ph/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#0038A8' }}
          >
            {de ? 'Betrag zu deinem QR Ph hinzufügen →' : 'Add an amount to your QR Ph →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu den Philippinen' : 'Related in the Philippines'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={de ? 'Wie man GCash benutzt' : 'How to Use GCash'}
              url="/guides/philippines/how-to-use-gcash"
              description={de ? 'Per QR Ph bezahlen, senden, ein- und auszahlen' : 'Pay by QR Ph, send, cash in and out'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📷"
              name={de ? 'QR-Ph-Code scannen' : 'Scan a QR Ph Code'}
              url="/guides/philippines/scan-qr-ph-code"
              description={de ? 'Scannen und bezahlen Schritt für Schritt' : 'Scan and pay step by step'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇵🇭"
              name={de ? 'Philippinen Hub' : 'Philippines Hub'}
              url="/guides/philippines"
              description={de ? 'Alles über Bezahlen auf den Philippinen' : 'Everything about paying in the Philippines'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
