import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Use PayNow in Singapore 2026 – Step-by-Step Guide';
const TITLE_DE = 'Wie man PayNow in Singapur benutzt 2026 – Schritt-für-Schritt-Anleitung';
const DESC_EN =
  'Step-by-step guide to using PayNow in Singapore. Send money, pay at hawker centres and scan SGQR codes with DBS PayLah!, OCBC, UOB or GrabPay.';
const DESC_DE =
  'Schritt-für-Schritt-Anleitung zu PayNow in Singapur. Geld senden, im Hawker Centre bezahlen und SGQR-Codes mit DBS PayLah!, OCBC, UOB oder GrabPay scannen.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['how to use paynow', 'paynow tutorial', 'scan sgqr', 'paylah paynow', 'paynow proxy', 'paynow transfer'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/singapore/how-to-use-paynow'),
    openGraph: buildOpenGraph(locale, '/guides/singapore/how-to-use-paynow', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const SCAN_STEPS_EN = [
  '👀 Look for the SGQR label at the merchant',
  '📱 Open any Singapore banking app (DBS PayLah!, OCBC, UOB) or GrabPay',
  '📷 Tap "Scan & Pay"',
  '🔲 Point your camera at the SGQR code',
  '👤 Verify merchant name and amount',
  '🔐 Confirm and authenticate (PIN, biometrics or Face ID)',
  '✅ Instant payment!',
];
const SCAN_STEPS_DE = [
  '👀 Suche das SGQR-Label beim Händler',
  '📱 Öffne eine singapurische Banking-App (DBS PayLah!, OCBC, UOB) oder GrabPay',
  '📷 Tippe auf "Scan & Pay"',
  '🔲 Richte die Kamera auf den SGQR-Code',
  '👤 Händlername und Betrag prüfen',
  '🔐 Bestätigen und authentifizieren (PIN, Biometrie oder Face ID)',
  '✅ Sofortige Zahlung!',
];

const SEND_STEPS_EN = [
  'Open your banking app',
  'Tap "PayNow" → "Send" or "Transfer"',
  'Choose the proxy type: mobile number, NRIC/FIN or UEN',
  "Enter the recipient's proxy",
  "Check the recipient name the app shows",
  'Enter the amount and an optional reference',
  'Confirm and authenticate',
  '✅ Money arrives within seconds!',
];
const SEND_STEPS_DE = [
  'Öffne deine Banking-App',
  'Tippe auf "PayNow" → "Senden" bzw. "Überweisen"',
  'Proxy-Typ wählen: Handynummer, NRIC/FIN oder UEN',
  'Proxy des Empfängers eingeben',
  'Den angezeigten Empfängernamen prüfen',
  'Betrag und optionalen Verwendungszweck eingeben',
  'Bestätigen und authentifizieren',
  '✅ Geld kommt in Sekunden an!',
];

const RECEIVE_STEPS_EN = [
  'Register your mobile number or NRIC/FIN for PayNow in your banking app (one-time)',
  'Open "PayNow" → "Receive" or "My QR"',
  'Optionally enter a fixed amount',
  'Show your QR code — or simply share your registered mobile number',
  '✅ Get an instant notification when the money arrives',
];
const RECEIVE_STEPS_DE = [
  'Handynummer oder NRIC/FIN in der Banking-App für PayNow registrieren (einmalig)',
  '"PayNow" → "Empfangen" bzw. "Mein QR" öffnen',
  'Optional einen festen Betrag eingeben',
  'QR-Code zeigen — oder einfach die registrierte Handynummer teilen',
  '✅ Sofortige Benachrichtigung, sobald das Geld eingeht',
];

const PROXY_TABLE = [
  { proxy: 'Mobile (0)', proxyDe: 'Handynummer (0)', format: '+65 8/9XXX XXXX', formatDe: '+65 8/9XXX XXXX', example: '+65 9123 4567', who: 'Individuals', whoDe: 'Privatpersonen' },
  { proxy: 'UEN (2)',    proxyDe: 'UEN (2)',         format: '9–10 characters', formatDe: '9–10 Zeichen',    example: '201912345A',    who: 'Businesses',  whoDe: 'Unternehmen' },
];

const PROBLEMS = [
  { en: ['"Proxy not found"',          'The recipient is not registered for PayNow'],              de: ['"Proxy not found"',                  'Der Empfänger ist nicht für PayNow registriert'] },
  { en: ["QR won't scan",              'Clean your camera lens and improve the lighting'],         de: ['QR lässt sich nicht scannen',        'Kameralinse reinigen und für bessere Beleuchtung sorgen'] },
  { en: ['Cross-border not working',   'Not all merchants are enabled for foreign apps yet'],      de: ['Grenzüberschreitend klappt nicht',   'Noch nicht alle Händler sind für ausländische Apps freigeschaltet'] },
  { en: ['Limit reached',              'Check (and adjust) your daily PayNow limit in the app'],   de: ['Limit erreicht',                     'Tageslimit für PayNow in der App prüfen (und anpassen)'] },
];

const ALL_STEPS = [...SCAN_STEPS_EN, ...SEND_STEPS_EN, ...RECEIVE_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function HowToUsePayNowPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-paynow" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: locale === 'de' ? 'Singapur' : 'Singapore', href: '/guides/singapore' },
          { label: locale === 'de' ? 'PayNow benutzen' : 'How to Use PayNow' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'Wie man PayNow in Singapur benutzt' : 'How to Use PayNow in Singapore'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Singapurs Sofortzahlungssystem – Schritt für Schritt erklärt'
            : "Singapore's instant payment system — explained step by step"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is PayNow */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Was ist PayNow?' : 'What is PayNow?'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de' ? (
              <>
                PayNow ist Singapurs Sofortüberweisungssystem, 2017 von den Banken des Landes und der
                MAS eingeführt. Statt Kontonummer und Bankleitzahl nutzt du einen einfachen Proxy —
                deine Handynummer, NRIC/FIN oder als Unternehmen die UEN. Überweisungen laufen über
                die FAST-Infrastruktur und kommen in Sekunden an, 24/7 und für Privatpersonen
                kostenlos. Im Handel begegnet dir PayNow meist als Teil des einheitlichen{' '}
                <strong>SGQR</strong>-Labels.{' '}
                <Link href="/paynow" className="text-blue-700 font-medium hover:underline">
                  Mehr über den PayNow-Standard →
                </Link>
              </>
            ) : (
              <>
                PayNow is Singapore&apos;s instant transfer system, launched in 2017 by the
                country&apos;s banks and the MAS. Instead of an account number and bank code, you use a
                simple proxy — your mobile number, NRIC/FIN or, for businesses, the UEN. Transfers run
                over the FAST infrastructure and arrive in seconds, 24/7 and free for individuals. At
                shops you&apos;ll usually meet PayNow as part of the unified <strong>SGQR</strong>{' '}
                label.{' '}
                <Link href="/paynow" className="text-blue-700 font-medium hover:underline">
                  More about the PayNow standard →
                </Link>
              </>
            )}
          </p>
        </section>

        {/* Method 1 */}
        <section className="space-y-4 scroll-mt-20" id="scan-sgqr">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Methode 1: SGQR-Code beim Händler scannen' : 'Method 1: Scan SGQR Code at a Merchant'}
          </h2>
          <StepList steps={locale === 'de' ? SCAN_STEPS_DE : SCAN_STEPS_EN} />
        </section>

        {/* Method 2 */}
        <section className="space-y-4 scroll-mt-20" id="send-proxy">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Methode 2: Geld per PayNow-Proxy senden' : 'Method 2: Send Money via PayNow Proxy'}
          </h2>
          <StepList steps={locale === 'de' ? SEND_STEPS_DE : SEND_STEPS_EN} />
        </section>

        {/* Method 3 */}
        <section className="space-y-4 scroll-mt-20" id="receive">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Methode 3: Geld empfangen (QR oder Proxy zeigen)' : 'Method 3: Receive Money (Show Your QR / Proxy)'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Zum Empfangen musst du deinen Proxy einmalig in der Banking-App registrieren. Danach kann dich jeder über deine Handynummer bezahlen — oder du zeigst deinen persönlichen PayNow-QR-Code.'
              : 'To receive money, register your proxy once in your banking app. After that anyone can pay you via your mobile number — or you show your personal PayNow QR code.'}
          </p>
          <StepList steps={locale === 'de' ? RECEIVE_STEPS_DE : RECEIVE_STEPS_EN} />
        </section>

        {/* Proxy Types */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'PayNow-Proxy-Typen im QR-Code' : 'PayNow QR Proxy Types'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Ein PayNow-QR-Code (SGQR) kann nur zwei Empfänger-Proxys enthalten: Handynummer (Typ 0) oder UEN (Typ 2).'
              : 'A PayNow QR code (SGQR) can only carry two recipient proxy types: mobile number (type 0) or UEN (type 2).'}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {(locale === 'de'
                    ? ['Proxy', 'Format', 'Beispiel', 'Für wen']
                    : ['Proxy', 'Format', 'Example', 'Who']
                  ).map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PROXY_TABLE.map((row) => (
                  <tr key={row.proxy} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{locale === 'de' ? row.proxyDe : row.proxy}</td>
                    <td className="px-4 py-3 text-slate-600">{locale === 'de' ? row.formatDe : row.format}</td>
                    <td className="px-4 py-3 font-mono text-xs text-blue-700">{row.example}</td>
                    <td className="px-4 py-3 text-slate-600">{locale === 'de' ? row.whoDe : row.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            {locale === 'de'
              ? 'Hinweis: NRIC/FIN kannst du weiterhin als Proxy für Überweisungen in der Banking-App nutzen (Methode 2) — in PayNow-QR-Codes ist sie aber nicht vorgesehen.'
              : 'Note: NRIC/FIN still works as a proxy for in-app transfers (Method 2) — but it is not part of PayNow QR codes.'}
          </p>
        </section>

        {/* Editable Amount & Expiry */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Editierbarer Betrag & Ablaufdatum' : 'Editable Amount & Expiry'}
          </h2>
          <div className="rounded-2xl p-5 space-y-2" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
            <p className="font-bold" style={{ color: '#991b1b' }}>
              ⚙️ {locale === 'de' ? 'Zwei praktische Felder im PayNow-QR' : 'Two handy fields in the PayNow QR'}
            </p>
            <ul className="text-sm space-y-1" style={{ color: '#b91c1c' }}>
              <li>• {locale === 'de'
                ? 'Editierbarer Betrag: Ist das Flag gesetzt, kann der Zahler den Betrag ändern (z. B. Trinkgeld, Spenden). Ist es nicht gesetzt, ist der Betrag fix.'
                : 'Editable amount: when the flag is set, the payer can change the amount (e.g. donations). When it is off, the amount is fixed.'}</li>
              <li>• {locale === 'de'
                ? 'Ablaufdatum (optional): Nach diesem Datum lehnen Banking-Apps den QR-Code ab — ideal für Rechnungen und zeitlich begrenzte Aktionen.'
                : 'Expiry date (optional): after this date banking apps reject the QR — ideal for invoices and time-limited offers.'}</li>
              <li>• {locale === 'de'
                ? 'Beide Optionen kannst du in unserem Generator einstellen.'
                : 'You can set both options in our generator.'}</li>
            </ul>
          </div>
        </section>

        {/* Common Problems */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Häufige PayNow-Probleme' : 'Common PayNow Problems'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {(locale === 'de' ? ['Problem', 'Lösung'] : ['Problem', 'Solution']).map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PROBLEMS.map((row) => {
                  const [problem, solution] = locale === 'de' ? row.de : row.en;
                  return (
                    <tr key={problem} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-700">{problem}</td>
                      <td className="px-4 py-3 text-slate-600">{solution}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Bereit, deinen PayNow-QR-Code zu erstellen?' : 'Ready to generate your PayNow QR code?'}
          </p>
          <Link
            href="/paynow/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#EF4444' }}
          >
            {locale === 'de' ? 'Generator öffnen →' : 'Open Generator →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{locale === 'de' ? 'Mehr zu Singapur' : 'Related in Singapore'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="🌍"
              name={locale === 'de' ? 'PayNow Touristen-Guide' : 'PayNow Tourist Guide'}
              url="/guides/singapore/paynow-tourist-guide"
              description={locale === 'de' ? 'Können Touristen PayNow nutzen?' : 'Can tourists use PayNow?'}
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
            <RelatedToolCard
              icon="❓"
              name="PayNow FAQ"
              url="/paynow/faq"
              description={locale === 'de' ? 'Häufige Fragen zu PayNow' : 'Common questions about PayNow'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
