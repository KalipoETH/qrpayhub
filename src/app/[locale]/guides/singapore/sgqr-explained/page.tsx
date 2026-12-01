import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = "SGQR Explained – Singapore's Unified QR Payment Standard 2026";
const TITLE_DE = 'SGQR erklärt – Singapurs einheitlicher QR-Zahlungsstandard 2026';
const DESC_EN =
  "SGQR combines PayNow, NETS, GrabPay and more into one QR label. Learn how Singapore's unified QR standard works technically and how to use it.";
const DESC_DE =
  'SGQR vereint PayNow, NETS, GrabPay und mehr in einem QR-Label. So funktioniert Singapurs einheitlicher QR-Standard technisch – und so nutzt du ihn.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['sgqr', 'sgqr explained', 'singapore qr code standard', 'paynow qr format', 'emv qr singapore', 'sgqr merchant'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/singapore/sgqr-explained'),
    openGraph: buildOpenGraph(locale, '/guides/singapore/sgqr-explained', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const STATS = (locale: 'en' | 'de') => [
  { value: '2018',      label: locale === 'de' ? 'Eingeführt (MAS + IMDA)' : 'Launched (MAS + IMDA)' },
  { value: '20+',       label: locale === 'de' ? 'Zahlungsschemata' : 'Payment schemes' },
  { value: '1',         label: locale === 'de' ? 'QR-Label pro Händler' : 'QR label per merchant' },
  { value: 'EMV MPM',   label: locale === 'de' ? 'Technische Basis' : 'Technical basis' },
  { value: '702',       label: locale === 'de' ? 'Währungscode (SGD)' : 'Currency code (SGD)' },
  { value: 'CRC16',     label: locale === 'de' ? 'Sicherheitsprüfsumme' : 'Security checksum' },
];

const SCHEMES = ['PayNow', 'NETS', 'GrabPay', 'DBS PayLah!', 'Liquid Pay', 'WeChat Pay', 'Alipay', 'Singtel Dash', 'ShopeePay', 'UnionPay'];

const EMV_TAGS = [
  { tag: '00',    content: '01',           desc: { en: 'Payload Format Indicator',                  de: 'Payload-Format-Indikator' } },
  { tag: '01',    content: '11 / 12',      desc: { en: 'Static (11) or Dynamic (12)',               de: 'Statisch (11) oder Dynamisch (12)' } },
  { tag: '26',    content: '…',            desc: { en: 'PayNow Merchant Account Info',              de: 'PayNow-Händlerkontoinformationen' } },
  { tag: '26.00', content: 'SG.PAYNOW',    desc: { en: 'PayNow AID (Application ID)',               de: 'PayNow-AID (Anwendungs-ID)' } },
  { tag: '26.01', content: '0 / 2',        desc: { en: 'Proxy type (0 = mobile, 2 = UEN)',          de: 'Proxy-Typ (0 = Handy, 2 = UEN)' } },
  { tag: '26.02', content: '+6591234567',  desc: { en: 'Proxy value',                               de: 'Proxy-Wert' } },
  { tag: '26.03', content: '0 / 1',        desc: { en: 'Amount editable (0 = fixed, 1 = editable)', de: 'Betrag editierbar (0 = fix, 1 = editierbar)' } },
  { tag: '26.04', content: 'YYYYMMDD',     desc: { en: 'Expiry date (optional)',                    de: 'Ablaufdatum (optional)' } },
  { tag: '52',    content: '0000',         desc: { en: 'Merchant Category Code',                    de: 'Händlerkategoriecode' } },
  { tag: '53',    content: '702',          desc: { en: 'Currency (SGD)',                            de: 'Währung (SGD)' } },
  { tag: '54',    content: '12.50',        desc: { en: 'Amount (optional)',                         de: 'Betrag (optional)' } },
  { tag: '58',    content: 'SG',           desc: { en: 'Country Code',                              de: 'Ländercode' } },
  { tag: '59',    content: 'Merchant Name', desc: { en: 'Merchant Name (max 25)',                   de: 'Händlername (max. 25)' } },
  { tag: '60',    content: 'Singapore',    desc: { en: 'Merchant City',                             de: 'Händlerstadt' } },
  { tag: '63',    content: 'XXXX',         desc: { en: 'CRC16 Checksum',                            de: 'CRC16-Prüfsumme' } },
];

// Generated with the same algorithm as our PayNow generator (valid CRC).
const EXAMPLE_PAYLOAD = `000201
010212
2650
  0009SG.PAYNOW
  01010
  0211+6591234567
  03010
  040820261231
52040000
5303702
540512.50
5802SG
5915HAWKER STALL 42
6009Singapore
621101000503***
630467EF`;

const COMPARISON = (locale: 'en' | 'de') => [
  { feature: locale === 'de' ? 'Schemata' : 'Schemes', sgqr: locale === 'de' ? 'Mehrere in einem' : 'Multiple in one', single: locale === 'de' ? 'Eines' : 'One' },
  { feature: 'Label', sgqr: locale === 'de' ? 'Einheitlich, national' : 'Unified national', single: locale === 'de' ? 'Pro Anbieter' : 'Per provider' },
  { feature: 'Apps', sgqr: locale === 'de' ? 'Viele' : 'Many', single: locale === 'de' ? 'Schema-spezifisch' : 'Scheme-specific' },
  { feature: locale === 'de' ? 'Land' : 'Country', sgqr: locale === 'de' ? 'Singapur' : 'Singapore', single: 'BR / TH / …' },
];

const REGISTER_STEPS_EN = [
  'Register your business and get a UEN (sole proprietors, partnerships and companies)',
  'Open a business bank account with PayNow Corporate (DBS, OCBC, UOB, etc.)',
  'Apply for SGQR through your bank or payment provider (acquirer)',
  'Choose which payment schemes to include (PayNow, NETS, GrabPay, …)',
  'Receive your SGQR label with the unique SGQR ID printed on it',
  'Display the label at the counter — customers scan with their preferred app',
  '✅ Payments land in your linked account',
];
const REGISTER_STEPS_DE = [
  'Unternehmen registrieren und eine UEN erhalten (Einzelunternehmen, Partnerschaften, Firmen)',
  'Geschäftskonto mit PayNow Corporate eröffnen (DBS, OCBC, UOB usw.)',
  'SGQR über deine Bank oder deinen Zahlungsdienstleister (Acquirer) beantragen',
  'Gewünschte Zahlungsschemata wählen (PayNow, NETS, GrabPay, …)',
  'SGQR-Label mit der aufgedruckten, eindeutigen SGQR-ID erhalten',
  'Label an der Kasse anbringen — Kunden scannen mit der App ihrer Wahl',
  '✅ Zahlungen gehen auf dem verknüpften Konto ein',
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/singapore/sgqr-explained' },
};

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to get an SGQR label for your business in Singapore',
  description: 'Steps for Singapore merchants to register for an SGQR label and accept PayNow, NETS, GrabPay and more with one QR code.',
  step: REGISTER_STEPS_EN.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function SgqrExplainedPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-sgqr-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-sgqr-howto" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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
            style={{ backgroundColor: '#EF4444' }}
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
  const comparison = COMPARISON(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: locale === 'de' ? 'Singapur' : 'Singapore', href: '/guides/singapore' },
          { label: locale === 'de' ? 'SGQR erklärt' : 'SGQR Explained' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'SGQR erklärt' : 'SGQR Explained'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Ein QR-Label, jede Zahlungs-App — Singapurs einheitlicher Standard'
            : "One QR label, every payment app — Singapore's unified standard"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Stats */}
        <section className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-white border border-slate-100 rounded-2xl p-5 text-center shadow-sm">
              <div className="text-2xl font-bold" style={{ color: '#EF4444' }}>{value}</div>
              <div className="text-xs text-slate-500 mt-1">{label}</div>
            </div>
          ))}
        </section>

        {/* What is SGQR */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Was ist SGQR?' : 'What is SGQR?'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {locale === 'de' ? (
              <>
                <p>
                  <strong>SGQR (Singapore Quick Response Code)</strong> wurde im{' '}
                  <strong>September 2018</strong> von der Monetary Authority of Singapore (MAS) und der
                  Infocomm Media Development Authority (IMDA) eingeführt. Es gilt als{' '}
                  <strong>weltweit erster einheitlicher Multi-Scheme-QR-Code</strong>: ein einziges
                  physisches QR-Label, das über 20 Zahlungsschemata gleichzeitig enthalten kann.
                </p>
                <p>
                  Vor SGQR sahen Kassen in Singapur oft aus wie eine Sticker-Sammlung: ein QR für
                  PayNow, einer für NETS, einer für GrabPay, dazu WeChat Pay und Alipay für Touristen.
                  Kunden mussten erst den richtigen Code suchen, Händler mehrere Verträge und Aufkleber
                  pflegen.
                </p>
                <p>
                  Mit SGQR hängt nur noch <strong>ein standardisiertes Label</strong> an der Kasse —
                  erkennbar am SGQR-Logo und einer eindeutigen SGQR-ID. Jede unterstützte App liest
                  einfach „ihren“ Teil des Codes. Für Händler bedeutet das weniger Aufwand, für Kunden
                  freie App-Wahl.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>SGQR (Singapore Quick Response Code)</strong> was launched in{' '}
                  <strong>September 2018</strong> by the Monetary Authority of Singapore (MAS) and the
                  Infocomm Media Development Authority (IMDA). It is widely regarded as the{' '}
                  <strong>world&apos;s first unified, multi-scheme QR code</strong>: a single physical QR
                  label that can carry 20+ payment schemes at once.
                </p>
                <p>
                  Before SGQR, counters in Singapore often looked like sticker collections: one QR for
                  PayNow, one for NETS, one for GrabPay, plus WeChat Pay and Alipay for tourists.
                  Customers had to hunt for the right code, and merchants had to manage several
                  contracts and stickers.
                </p>
                <p>
                  With SGQR there is just <strong>one standardised label</strong> at the till —
                  recognisable by the SGQR logo and a unique SGQR ID. Every supported app simply reads
                  &quot;its&quot; part of the code. Less hassle for merchants, free choice of app for
                  customers.
                </p>
              </>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {SCHEMES.map((s) => (
              <span key={s} className="text-xs font-medium px-3 py-1 rounded-full border" style={{ backgroundColor: '#fef2f2', color: '#b91c1c', borderColor: '#fecaca' }}>
                {s}
              </span>
            ))}
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
              {locale === 'de' ? '+ weitere' : '+ more'}
            </span>
          </div>
        </section>

        {/* How SGQR works */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Wie SGQR funktioniert' : 'How SGQR Works'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {locale === 'de' ? (
              <>
                <p>
                  Technisch ist SGQR ein <strong>Container</strong>. Er basiert auf dem{' '}
                  <strong>EMV Merchant Presented Mode (MPM)</strong> — demselben internationalen
                  Standard wie PIX in Brasilien, PromptPay in Thailand oder QRIS in Indonesien. Der
                  Payload besteht aus TLV-Datenobjekten (Tag-Length-Value).
                </p>
                <p>
                  Der Trick: EMV reserviert die Tags <strong>26 bis 51</strong> für
                  „Merchant Account Information“. SGQR legt in diese Slots die Kontodaten mehrerer
                  Schemata gleichzeitig — PayNow in einem Tag, NETS in einem anderen, GrabPay in einem
                  weiteren. Scannt eine App den Code, sucht sie nach ihrer eigenen Kennung (AID) und
                  ignoriert den Rest.
                </p>
                <p>
                  Die wichtigste Komponente ist <strong>PayNow</strong>: Es läuft direkt von Bank zu
                  Bank über FAST, ist für Privatpersonen kostenlos und wird von allen großen Banken
                  unterstützt. Gleichzeitig ist der PayNow-Teil die Brücke für grenzüberschreitende
                  Zahlungen — über ihn können Apps aus Malaysia, Thailand, Indonesien und Indien bei
                  teilnehmenden Händlern bezahlen.
                </p>
              </>
            ) : (
              <>
                <p>
                  Technically, SGQR is a <strong>container</strong>. It is built on{' '}
                  <strong>EMV Merchant Presented Mode (MPM)</strong> — the same international standard
                  used by PIX in Brazil, PromptPay in Thailand and QRIS in Indonesia. The payload is made
                  up of TLV (Tag-Length-Value) data objects.
                </p>
                <p>
                  The trick: EMV reserves tags <strong>26 to 51</strong> for &quot;Merchant Account
                  Information&quot;. SGQR places the account data of several schemes into these slots at
                  once — PayNow in one tag, NETS in another, GrabPay in a third. When an app scans the
                  code, it looks for its own identifier (AID) and ignores the rest.
                </p>
                <p>
                  The most important component is <strong>PayNow</strong>: it runs bank-to-bank over
                  FAST, is free for individuals and is supported by every major bank. The PayNow part is
                  also the bridge for cross-border payments — it is how apps from Malaysia, Thailand,
                  Indonesia and India can pay at participating merchants.
                </p>
              </>
            )}
          </div>
        </section>

        {/* PayNow component technical */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Die PayNow-Komponente — technisch' : 'The PayNow Component — Technical'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'So ist der PayNow-Teil eines SGQR- bzw. PayNow-QR-Codes aufgebaut:'
              : 'This is how the PayNow part of an SGQR / PayNow QR code is structured:'}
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

        {/* Example Payload */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Beispiel-Payload' : 'Example Payload'}
          </h2>
          <p className="text-slate-600 text-[15px]">
            {locale === 'de'
              ? 'Ein dynamischer PayNow-QR über S$12,50, fixer Betrag, gültig bis 31.12.2026 (formatiert zur besseren Lesbarkeit):'
              : 'A dynamic PayNow QR for S$12.50, fixed amount, valid until 31 Dec 2026 (formatted for readability):'}
          </p>
          <pre className="bg-slate-900 text-red-300 rounded-2xl p-5 text-xs overflow-x-auto leading-relaxed font-mono">
            {EXAMPLE_PAYLOAD}
          </pre>
          <p className="text-xs text-slate-400">
            {locale === 'de'
              ? '* Die letzten 4 Zeichen (67EF) sind die CRC16-Prüfsumme über den gesamten vorherigen Payload. Im echten QR-Code steht alles in einer Zeile ohne Leerzeichen.'
              : '* The last 4 characters (67EF) are the CRC16 checksum over the entire preceding payload. In the real QR code everything is on one line without spaces.'}
          </p>
        </section>

        {/* SGQR vs single */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'SGQR vs. Single-Scheme-QR' : 'SGQR vs Single-Scheme QR'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {['', 'SGQR', locale === 'de' ? 'Single-QR (PIX/PromptPay)' : 'Single QR (PIX/PromptPay)'].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparison.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">{row.feature}</td>
                    <td className="px-4 py-3 text-slate-600">{row.sgqr}</td>
                    <td className="px-4 py-3 text-slate-600">{row.single}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            {locale === 'de' ? (
              <>Mehr zu den Single-Scheme-Standards: <Link href="/guides/brazil/pix-qr-code-explained" className="text-blue-700 hover:underline">PIX-QR erklärt</Link> · <Link href="/guides/thailand/thai-qr-code-payment" className="text-blue-700 hover:underline">Thai QR Payment</Link></>
            ) : (
              <>More on single-scheme standards: <Link href="/guides/brazil/pix-qr-code-explained" className="text-blue-700 hover:underline">PIX QR explained</Link> · <Link href="/guides/thailand/thai-qr-code-payment" className="text-blue-700 hover:underline">Thai QR Payment</Link></>
            )}
          </p>
        </section>

        {/* Register */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'SGQR beantragen (für Händler)' : 'How to Register for SGQR (Merchants)'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Händler in Singapur erhalten ihr SGQR-Label nicht direkt von der MAS, sondern über ihre Bank oder ihren Zahlungsdienstleister. Der typische Ablauf:'
              : "Singapore merchants don't get their SGQR label from MAS directly — it comes through their bank or payment provider. The typical process:"}
          </p>
          <StepList steps={locale === 'de' ? REGISTER_STEPS_DE : REGISTER_STEPS_EN} />
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            💡 {locale === 'de'
              ? 'Nur einen einfachen PayNow-QR (ohne SGQR-Label) brauchst du für Privatzahlungen oder Rechnungen? Den kannst du mit unserem Generator sofort selbst erstellen.'
              : 'Only need a plain PayNow QR (without an SGQR label) for personal payments or invoices? You can create one instantly with our generator.'}
          </div>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Erstelle deinen PayNow-QR-Code' : 'Generate your PayNow QR code'}
          </p>
          <Link
            href="/paynow/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#EF4444' }}
          >
            {locale === 'de' ? 'PayNow-QR-Code erstellen →' : 'Generate PayNow QR Code →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{locale === 'de' ? 'Mehr zu Singapur' : 'Related in Singapore'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={locale === 'de' ? 'Wie man PayNow benutzt' : 'How to Use PayNow'}
              url="/guides/singapore/how-to-use-paynow"
              description={locale === 'de' ? 'Schritt-für-Schritt-Anleitung' : 'Step-by-step instructions'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📷"
              name={locale === 'de' ? 'SGQR scannen' : 'Scan SGQR Code'}
              url="/guides/singapore/scan-sgqr-code"
              description={locale === 'de' ? 'Mit PayLah!, GrabPay oder deiner heimischen App' : 'With PayLah!, GrabPay or your home app'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇸🇬"
              name={locale === 'de' ? 'Singapur Hub' : 'Singapore Hub'}
              url="/guides/singapore"
              description={locale === 'de' ? 'Alles über Bezahlen in Singapur' : 'Everything about paying in Singapore'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
