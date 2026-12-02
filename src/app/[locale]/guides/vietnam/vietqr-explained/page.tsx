import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { VIETQR_BANKS } from '@/lib/validators/vietqr';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = "VietQR Explained – Vietnam's Bank Transfer QR Standard 2026";
const TITLE_DE = 'VietQR erklärt – Vietnams QR-Standard für Banküberweisungen 2026';
const DESC_EN =
  "VietQR is Vietnam's national bank-transfer QR standard by NAPAS. Learn how it works technically, the bank BIN system, the account-name rule, and how to generate one.";
const DESC_DE =
  'VietQR ist Vietnams nationaler QR-Standard für Banküberweisungen von NAPAS. So funktioniert er technisch, so ist das Bank-BIN-System aufgebaut, das gilt für den Kontonamen — und so erstellst du einen Code.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['vietqr explained', 'what is vietqr', 'vietqr napas', 'vietqr bin list', 'vietqr payload', 'vietqr tag 38', 'qribftta'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam/vietqr-explained'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam/vietqr-explained', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

// Generated with generateVietQRPayload() from src/lib/standards/vietqr.ts:
// { bankBin: '970436', accountNumber: '0011004123456', accountName: 'NGUYEN VAN A',
//   amount: 150000, description: 'Thanh toan' }
const EXAMPLE_PAYLOAD =
  '00020101021238570010A00000072701270006970436011300110041234560208QRIBFTTA52040000530370454061500005802VN5912NGUYEN VAN A6007Vietnam62140810Thanh toan63040B5E';

// The banks our generator ships (src/lib/validators/vietqr.ts)
const BANKS = Object.entries(VIETQR_BANKS).map(([bin, name]) => ({ bin, name }));

const TAGS = [
  { id: '00',          en: ['Payload Format Indicator', '01'],                                          de: ['Payload-Format-Indikator', '01'] },
  { id: '01',          en: ['Point of Initiation', '11 = no amount (static) · 12 = amount included'],     de: ['Point of Initiation', '11 = ohne Betrag (statisch) · 12 = mit Betrag'] },
  { id: '38',          en: ['Merchant Account Information (NAPAS)', 'Template — note: ID 38, not 26'],  de: ['Händlerkonto-Informationen (NAPAS)', 'Template — Achtung: ID 38, nicht 26'] },
  { id: '38.00',       en: ['AID', 'A000000727'],                                                       de: ['AID', 'A000000727'] },
  { id: '38.01',       en: ['Beneficiary organisation', 'Nested template with 00 + 01'],                de: ['Empfänger-Organisation', 'Verschachteltes Template mit 00 + 01'] },
  { id: '38.01.00',    en: ['Bank BIN', 'e.g. 970436 (Vietcombank)'],                                   de: ['Bank-BIN', 'z. B. 970436 (Vietcombank)'] },
  { id: '38.01.01',    en: ['Account number', 'e.g. 0011004123456'],                                    de: ['Kontonummer', 'z. B. 0011004123456'] },
  { id: '38.02',       en: ['Service code', 'QRIBFTTA (transfer to account)'],                          de: ['Service-Code', 'QRIBFTTA (Überweisung auf ein Konto)'] },
  { id: '52',          en: ['Merchant Category Code', '0000'],                                           de: ['Händlerkategorie (MCC)', '0000'] },
  { id: '53',          en: ['Transaction Currency', '704 (VND)'],                                        de: ['Transaktionswährung', '704 (VND)'] },
  { id: '54',          en: ['Transaction Amount', 'Optional, whole đồng — e.g. 150000'],                 de: ['Transaktionsbetrag', 'Optional, ganze Đồng — z. B. 150000'] },
  { id: '58',          en: ['Country Code', 'VN'],                                                       de: ['Ländercode', 'VN'] },
  { id: '59',          en: ['Account name', 'Uppercase ASCII, max. 50 characters'],                      de: ['Kontoname', 'Großbuchstaben ASCII, max. 50 Zeichen'] },
  { id: '60',          en: ['City', 'Vietnam'],                                                          de: ['Stadt', 'Vietnam'] },
  { id: '62.08',       en: ['Description', 'Optional, max. 50 characters'],                              de: ['Verwendungszweck', 'Optional, max. 50 Zeichen'] },
  { id: '63',          en: ['CRC', 'CRC16-CCITT (poly 0x1021, init 0xFFFF), 4 hex characters'],          de: ['CRC', 'CRC16-CCITT (Poly 0x1021, Init 0xFFFF), 4 Hex-Zeichen'] },
];

const STATIC_VS_DYNAMIC = [
  { en: ['Amount',       'Payer types it in',                 'Preset in the QR'],                      de: ['Betrag',            'Zahler tippt ihn ein',               'Im QR vorgegeben'] },
  { en: ['Tag 01',       '11',                                '12'],                                    de: ['Tag 01',            '11',                                 '12'] },
  { en: ['Typical use',  'Printed at a stall, café or shop',  'Invoices, online orders, one-off bills'], de: ['Typischer Einsatz', 'Ausgedruckt an Stand, Café, Laden', 'Rechnungen, Online-Bestellungen, Einzelbeträge'] },
  { en: ['Reusable',     'Yes, indefinitely',                 'Best for one payment'],                  de: ['Wiederverwendbar',  'Ja, unbegrenzt',                     'Am besten für eine Zahlung'] },
  { en: ['Typo risk',    'Payer can mistype the amount',      'None — amount is fixed'],                de: ['Tippfehler-Risiko', 'Zahler kann sich vertippen',         'Keins — Betrag ist fix'] },
];

const HOW_STEPS_EN = [
  'The recipient creates or displays a VietQR code for their bank account — in their bank app, printed at the counter, or from a generator.',
  'The payer opens a Vietnamese banking app (or MoMo / ZaloPay) and scans the code.',
  'The app reads the bank BIN and account number and prefills the transfer, including the amount and description if present.',
  'The payer checks the recipient name the bank returns, confirms the amount and authorises with PIN, biometrics or OTP.',
  'The money moves as an interbank transfer over NAPAS’s 24/7 system and arrives in real time.',
];
const HOW_STEPS_DE = [
  'Der Empfänger erstellt oder zeigt einen VietQR-Code für sein Bankkonto — in der Banking-App, ausgedruckt an der Kasse oder aus einem Generator.',
  'Der Zahler öffnet eine vietnamesische Banking-App (oder MoMo / ZaloPay) und scannt den Code.',
  'Die App liest Bank-BIN und Kontonummer und füllt die Überweisung vor, inklusive Betrag und Verwendungszweck, falls vorhanden.',
  'Der Zahler prüft den Empfängernamen, den die Bank zurückmeldet, bestätigt den Betrag und autorisiert per PIN, Biometrie oder Einmalcode.',
  'Das Geld läuft als Interbanken-Überweisung über das 24/7-System von NAPAS und kommt in Echtzeit an.',
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/vietnam/vietqr-explained' },
};

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How a VietQR transfer works',
  description: 'The steps of a VietQR payment from scan to real-time interbank transfer.',
  step: HOW_STEPS_EN.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function VietQRExplainedPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-vietqr-explained-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-vietqr-explained-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#DA251D' }}>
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
          { label: 'Vietnam', href: '/guides/vietnam' },
          { label: de ? 'VietQR erklärt' : 'VietQR Explained' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'VietQR erklärt' : 'VietQR Explained'}
        </h1>
        <p className="text-lg text-slate-500">
          {de
            ? 'Vietnams QR für Banküberweisungen — wie NAPAS das Bezahlen mühelos gemacht hat'
            : "Vietnam's bank-transfer QR — how NAPAS made paying effortless"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is VietQR */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was ist VietQR?' : 'What is VietQR?'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  <strong>VietQR</strong> ist Vietnams nationaler QR-Standard für Banküberweisungen. Entwickelt
                  wurde er von <strong>NAPAS</strong>, dem nationalen Zahlungsnetz, und 2022 gestartet.
                </p>
                <p>
                  Ein VietQR-Code enthält die Bank des Empfängers als sechsstellige <strong>BIN</strong> und
                  seine <strong>Kontonummer</strong> — optional auch einen Betrag und einen Verwendungszweck.
                  Scannt man ihn mit einer vietnamesischen Banking-App, mit MoMo oder ZaloPay, ist die
                  Überweisung sofort vorausgefüllt. Kein Abtippen von Kontonummern, keine Tippfehler.
                </p>
                <p>
                  Eine echte Stärke im Vergleich zu manchen anderen Ländern: <strong>Selbst erstellte
                  VietQR-Codes sind normal und funktionieren.</strong> Da der Code nur auf die Kontodaten
                  verweist, kann jeder Kontoinhaber seinen eigenen Code erzeugen — in der Banking-App, über
                  öffentliche Dienste wie img.vietqr.io oder mit einem Generator wie unserem.
                </p>
                <p>
                  Entsprechend verbreitet ist VietQR: Läden und Cafés drucken ihn an die Kasse, Freelancer
                  setzen ihn auf Rechnungen, und unter Freunden wird damit die Rechnung geteilt.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>VietQR</strong> is Vietnam&apos;s national bank-transfer QR standard. It was developed by{' '}
                  <strong>NAPAS</strong>, the national payment network, and launched in 2022.
                </p>
                <p>
                  A VietQR code contains the recipient&apos;s bank as a six-digit <strong>BIN</strong> and their{' '}
                  <strong>account number</strong> — optionally also an amount and a description. Scan it with a
                  Vietnamese banking app, MoMo or ZaloPay, and the transfer is prefilled instantly. No typing
                  account numbers, no typos.
                </p>
                <p>
                  A real strength compared to some other countries: <strong>self-generated VietQR codes are normal
                  and genuinely work.</strong> Because the code only points to account details, any account holder
                  can create their own — in their banking app, via public services such as img.vietqr.io, or with a
                  generator like ours.
                </p>
                <p>
                  That&apos;s why VietQR is everywhere: shops and cafés print it at the counter, freelancers put it
                  on invoices, and friends use it to split the bill.
                </p>
              </>
            )}
          </div>
          <p className="text-sm">
            <Link href="/vietqr" className="text-blue-700 font-medium hover:underline">
              {de ? 'Mehr über den VietQR-Standard →' : 'More about the VietQR standard →'}
            </Link>
          </p>
        </section>

        {/* How it works */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Wie VietQR funktioniert' : 'How VietQR Works'}</h2>
          <StepList steps={de ? HOW_STEPS_DE : HOW_STEPS_EN} />
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Zum Bezahlen braucht man eine vietnamesische Banking-App oder Wallet. Für Touristen ist VietQR daher meist keine Option — ausländische Apps funktionieren, wenn überhaupt, nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'Paying requires a Vietnamese banking app or wallet. That usually rules VietQR out for tourists — foreign apps work, if at all, only at participating merchants; a card is the reliable fallback.'}
          </div>
        </section>

        {/* BIN system */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Das Bank-BIN-System' : 'The Bank BIN System'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Jede Bank hat eine sechsstellige BIN, die NAPAS vergibt. Über die BIN weiß die App des Zahlers, an welche Bank die Überweisung geht. Diese Banken sind in unserem Generator hinterlegt:'
              : "Every bank has a six-digit BIN assigned by NAPAS. The BIN tells the payer's app which bank to route the transfer to. These are the banks built into our generator:"}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Bank' : 'Bank'}</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">BIN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {BANKS.map((b) => (
                  <tr key={b.bin} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 text-slate-700">{b.name}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-600">{b.bin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            {de
              ? 'NAPAS führt die vollständige Liste; viele weitere Banken nehmen an VietQR teil.'
              : 'NAPAS maintains the full list; many more banks take part in VietQR.'}
          </p>
        </section>

        {/* Payload */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Der VietQR-Payload — technisch' : 'The VietQR Payload — Technical'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'VietQR folgt der EMVCo-Struktur (je 2 Ziffern Tag-ID, 2 Ziffern Länge, dann der Wert), legt die Kontodaten aber in Tag 38 statt 26 ab. In Tag 38 steckt ein weiteres, verschachteltes Template mit BIN und Kontonummer. Die Tabelle zeigt genau die Felder, die unser Generator erzeugt.'
              : 'VietQR follows the EMVCo structure (2 digits tag ID, 2 digits length, then the value) but puts the account details in tag 38 instead of 26. Inside tag 38 sits another, nested template with the BIN and account number. The table shows exactly the fields our generator produces.'}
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
                  const depth = t.id.split('.').length - 1;
                  const indent = depth === 0 ? '' : depth === 1 ? 'pl-8' : 'pl-12';
                  return (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className={`px-4 py-2.5 font-mono text-xs ${depth ? `${indent} text-slate-500` : 'text-slate-800 font-semibold'}`}>{t.id}</td>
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
              {de ? 'Beispiel-Payload (mit unserem Generator erzeugt, gültige CRC)' : 'Example payload (generated with our tool, valid CRC)'}
            </p>
            <pre className="bg-slate-100 text-slate-800 text-xs rounded-xl p-4 overflow-x-auto whitespace-pre-wrap break-all">{EXAMPLE_PAYLOAD}</pre>
            <p className="text-sm text-slate-500">
              {de
                ? 'Fiktives Vietcombank-Konto 0011004123456 von NGUYEN VAN A, Betrag 150.000 ₫, Verwendungszweck „Thanh toan“. Daher Tag 01 = 12 und Tag 54 = 150000. Der Block 3857…0208QRIBFTTA ist das NAPAS-Händlerkonto.'
                : 'A fictitious Vietcombank account 0011004123456 for NGUYEN VAN A, amount 150,000 ₫, description “Thanh toan”. Hence tag 01 = 12 and tag 54 = 150000. The block 3857…0208QRIBFTTA is the NAPAS merchant account.'}
            </p>
          </div>
        </section>

        {/* Account-name rule */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Die Kontonamen-Regel (ASCII, ohne Akzente)' : 'The Account-Name Rule (ASCII / No Diacritics)'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Vietnamesische Banken führen Kontonamen in GROSSBUCHSTABEN ohne diakritische Zeichen: Aus „Nguyễn Văn A“ wird NGUYEN VAN A, aus „Lê Quốc Đạt“ wird LE QUOC DAT. Bankensysteme und der QR-Payload arbeiten zuverlässig mit einfachem ASCII; Zeichen wie ễ, ă oder đ können je nach System falsch dargestellt werden oder Längenprüfungen stören.'
              : 'Vietnamese banks hold account names in UPPERCASE without diacritics: “Nguyễn Văn A” becomes NGUYEN VAN A, “Lê Quốc Đạt” becomes LE QUOC DAT. Banking systems and the QR payload work reliably with plain ASCII; characters like ễ, ă or đ can display incorrectly or break length checks depending on the system.'}
          </p>
          <div className="rounded-xl p-4 text-sm" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#7f1d1d' }}>
            ℹ️ {de
              ? 'Unser Generator entfernt vietnamesische Akzente automatisch (inklusive đ → d) und wandelt in Großbuchstaben um. Gib den Namen trotzdem so ein, wie er bei der Bank geführt wird.'
              : 'Our generator strips Vietnamese accents automatically (including đ → d) and converts to uppercase. Still enter the name as the bank holds it.'}
          </div>
        </section>

        {/* Static vs dynamic */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Statischer vs. dynamischer VietQR' : 'Static vs Dynamic VietQR'}</h2>
          <CompareTable
            head={['', de ? 'Statisch' : 'Static', de ? 'Dynamisch' : 'Dynamic']}
            rows={STATIC_VS_DYNAMIC.map((r) => (de ? r.de : r.en))}
          />
          <p className="text-sm text-slate-500">
            {de
              ? 'Unser Generator setzt Tag 01 auf 12, sobald ein Betrag eingetragen ist, und auf 11, wenn das Feld leer bleibt.'
              : 'Our generator sets tag 01 to 12 as soon as an amount is entered, and to 11 when the field is left empty.'}
          </p>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
            {de ? 'Einen VietQR-Code erstellen' : 'Generate a VietQR code'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Bank wählen, Kontonummer und Namen eingeben, optional Betrag und Verwendungszweck — direkt im Browser.'
              : 'Pick the bank, enter account number and name, optionally an amount and description — right in your browser.'}
          </p>
          <Link
            href="/vietqr/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#DA251D' }}
          >
            {de ? 'VietQR-Code erstellen →' : 'Create VietQR Code →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Vietnam' : 'Related in Vietnam'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={de ? 'Wie man VietQR benutzt' : 'How to Use VietQR'}
              url="/guides/vietnam/how-to-use-vietqr"
              description={de ? 'Scannen, überweisen, empfangen' : 'Scan, transfer, receive'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📷"
              name={de ? 'VietQR-Code scannen' : 'Scan a VietQR Code'}
              url="/guides/vietnam/scan-vietqr-code"
              description={de ? 'Scannen und überweisen Schritt für Schritt' : 'Scan and transfer step by step'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇻🇳"
              name="Vietnam Hub"
              url="/guides/vietnam"
              description={de ? 'Alles über Bezahlen in Vietnam' : 'Everything about paying in Vietnam'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
