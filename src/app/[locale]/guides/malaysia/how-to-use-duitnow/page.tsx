import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Use DuitNow in Malaysia 2026 – Step-by-Step Guide';
const TITLE_DE = 'Wie man DuitNow in Malaysia benutzt 2026 – Schritt-für-Schritt-Anleitung';
const DESC_EN =
  "Step-by-step guide to using DuitNow QR in Malaysia. Pay with Maybank, CIMB, Touch 'n Go eWallet, GrabPay or Boost. Send money and scan QR codes.";
const DESC_DE =
  "Schritt-für-Schritt-Anleitung zu DuitNow QR in Malaysia. Bezahlen mit Maybank, CIMB, Touch 'n Go eWallet, GrabPay oder Boost. Geld senden und QR-Codes scannen.";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['how to use duitnow', 'duitnow tutorial', 'scan duitnow qr', 'duitnow transfer', 'duitnow id', 'touch n go duitnow'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia/how-to-use-duitnow'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia/how-to-use-duitnow', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const SCAN_STEPS_EN = [
  '👀 Look for the DuitNow QR label at the merchant',
  "📱 Open your bank app or e-wallet (Maybank, CIMB, Touch 'n Go, GrabPay, Boost)",
  '📷 Tap "Scan" / "Pay"',
  '🔲 Point your camera at the DuitNow QR code',
  '👤 Verify merchant name and amount',
  '🔐 Confirm and authenticate (PIN or biometrics)',
  '✅ Instant payment!',
];
const SCAN_STEPS_DE = [
  '👀 Suche das DuitNow-QR-Label beim Händler',
  "📱 Öffne deine Banking-App oder E-Wallet (Maybank, CIMB, Touch 'n Go, GrabPay, Boost)",
  '📷 Tippe auf "Scan" / "Pay"',
  '🔲 Richte die Kamera auf den DuitNow-QR-Code',
  '👤 Händlername und Betrag prüfen',
  '🔐 Bestätigen und authentifizieren (PIN oder Biometrie)',
  '✅ Sofortige Zahlung!',
];

const SEND_STEPS_EN = [
  'Open your banking app',
  'Tap "Transfer" → "DuitNow"',
  'Choose the DuitNow ID type: mobile number, MyKad IC, passport or business registration number',
  "Enter the recipient's DuitNow ID",
  'Check the recipient name the app shows',
  'Enter the amount and an optional reference',
  'Confirm and authenticate',
  '✅ Money arrives within seconds!',
];
const SEND_STEPS_DE = [
  'Öffne deine Banking-App',
  'Tippe auf "Transfer" → "DuitNow"',
  'DuitNow-ID-Typ wählen: Handynummer, MyKad-IC, Passnummer oder Unternehmensregistrierungsnummer',
  'DuitNow ID des Empfängers eingeben',
  'Den angezeigten Empfängernamen prüfen',
  'Betrag und optionalen Verwendungszweck eingeben',
  'Bestätigen und authentifizieren',
  '✅ Geld kommt in Sekunden an!',
];

const RECEIVE_STEPS_EN = [
  'Register a DuitNow ID (e.g. your mobile number) in your banking app (one-time)',
  'Open "DuitNow" → "Receive" or "My QR"',
  'Optionally enter a fixed amount',
  'Show your DuitNow QR — or simply share your registered mobile number',
  '✅ Get an instant notification when the money arrives',
];
const RECEIVE_STEPS_DE = [
  'Eine DuitNow ID (z. B. deine Handynummer) in der Banking-App registrieren (einmalig)',
  '"DuitNow" → "Empfangen" bzw. "Mein QR" öffnen',
  'Optional einen festen Betrag eingeben',
  'DuitNow-QR zeigen — oder einfach die registrierte Handynummer teilen',
  '✅ Sofortige Benachrichtigung, sobald das Geld eingeht',
];

const PROXY_TABLE = [
  { proxy: 'Mobile',                 proxyDe: 'Handynummer',                  format: '01X-XXXXXXXX',       formatDe: '01X-XXXXXXXX',      who: 'Individuals',       whoDe: 'Privatpersonen' },
  { proxy: 'MyKad IC',               proxyDe: 'MyKad-IC',                     format: '12 digits',          formatDe: '12 Ziffern',        who: 'Individuals',       whoDe: 'Privatpersonen' },
  { proxy: 'Passport',               proxyDe: 'Reisepass',                    format: 'Passport no.',       formatDe: 'Passnummer',        who: 'Foreign residents', whoDe: 'Ausländische Einwohner' },
  { proxy: 'Business Reg (ROC/ROB)', proxyDe: 'Unternehmensreg. (ROC/ROB)',   format: 'Registration number', formatDe: 'Registernummer',   who: 'Businesses',        whoDe: 'Unternehmen' },
];

const PROBLEMS = [
  { en: ['"DuitNow ID not found"',   'The recipient is not registered for DuitNow'],                          de: ['"DuitNow ID not found"',            'Der Empfänger ist nicht für DuitNow registriert'] },
  { en: ["QR won't scan",            'Clean your camera lens and improve the lighting'],                      de: ['QR lässt sich nicht scannen',       'Kameralinse reinigen und für bessere Beleuchtung sorgen'] },
  { en: ['Cross-border not working', "Not all merchants are enabled — use a card or Touch 'n Go"],             de: ['Grenzüberschreitend klappt nicht',  "Nicht alle Händler sind freigeschaltet — Karte oder Touch 'n Go nutzen"] },
  { en: ['Limit reached',            'Check (and adjust) your daily transfer limit in the app'],              de: ['Limit erreicht',                    'Tageslimit für Überweisungen in der App prüfen (und anpassen)'] },
];

const ALL_STEPS = [...SCAN_STEPS_EN, ...SEND_STEPS_EN, ...RECEIVE_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function HowToUseDuitNowPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-duitnow" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Malaysia', href: '/guides/malaysia' },
          { label: locale === 'de' ? 'DuitNow benutzen' : 'How to Use DuitNow' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'Wie man DuitNow in Malaysia benutzt' : 'How to Use DuitNow in Malaysia'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Malaysias Sofortzahlungsnetzwerk – Schritt für Schritt erklärt'
            : "Malaysia's instant payment network — explained step by step"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is DuitNow */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Was ist DuitNow?' : 'What is DuitNow?'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de' ? (
              <>
                DuitNow ist Malaysias nationaler Sofortzahlungsdienst, betrieben von PayNet. Statt
                Kontonummer nutzt du eine einfache DuitNow ID — etwa deine Handynummer oder
                MyKad-Nummer. Überweisungen kommen in Sekunden an, rund um die Uhr. Im Handel
                begegnet dir DuitNow als einheitlicher <strong>DuitNow QR</strong>, den jede
                angeschlossene Banking-App und E-Wallet scannen kann — von Maybank bis Touch &apos;n
                Go.{' '}
                <Link href="/duitnow" className="text-blue-700 font-medium hover:underline">
                  Mehr über den DuitNow-Standard →
                </Link>
              </>
            ) : (
              <>
                DuitNow is Malaysia&apos;s national instant payment service, operated by PayNet.
                Instead of an account number you use a simple DuitNow ID — such as your mobile number
                or MyKad number. Transfers arrive in seconds, 24/7. At shops you&apos;ll meet DuitNow
                as the unified <strong>DuitNow QR</strong>, which every connected banking app and
                e-wallet can scan — from Maybank to Touch &apos;n Go.{' '}
                <Link href="/duitnow" className="text-blue-700 font-medium hover:underline">
                  More about the DuitNow standard →
                </Link>
              </>
            )}
          </p>
        </section>

        {/* Method 1 */}
        <section className="space-y-4 scroll-mt-20" id="scan-qr">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Methode 1: DuitNow QR beim Händler scannen' : 'Method 1: Scan DuitNow QR at a Merchant'}
          </h2>
          <StepList steps={locale === 'de' ? SCAN_STEPS_DE : SCAN_STEPS_EN} />
        </section>

        {/* Method 2 */}
        <section className="space-y-4 scroll-mt-20" id="send">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Methode 2: Geld per DuitNow senden' : 'Method 2: Send Money via DuitNow'}
          </h2>
          <StepList steps={locale === 'de' ? SEND_STEPS_DE : SEND_STEPS_EN} />
        </section>

        {/* Method 3 */}
        <section className="space-y-4 scroll-mt-20" id="receive">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Methode 3: Geld empfangen (QR oder DuitNow ID zeigen)' : 'Method 3: Receive Money (Show Your QR / DuitNow ID)'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Zum Empfangen registrierst du einmalig eine DuitNow ID in deiner Banking-App. Danach kann dich jeder über diese ID bezahlen — oder du zeigst deinen persönlichen DuitNow-QR-Code.'
              : 'To receive money, register a DuitNow ID once in your banking app. After that anyone can pay you via that ID — or you show your personal DuitNow QR code.'}
          </p>
          <StepList steps={locale === 'de' ? RECEIVE_STEPS_DE : RECEIVE_STEPS_EN} />
        </section>

        {/* Proxy Types */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'DuitNow-ID-Typen (Proxys)' : 'DuitNow ID (Proxy) Types'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {(locale === 'de' ? ['Proxy', 'Format', 'Für wen'] : ['Proxy', 'Format', 'Who']).map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PROXY_TABLE.map((row) => (
                  <tr key={row.proxy} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{locale === 'de' ? row.proxyDe : row.proxy}</td>
                    <td className="px-4 py-3 font-mono text-xs text-blue-700">{locale === 'de' ? row.formatDe : row.format}</td>
                    <td className="px-4 py-3 text-slate-600">{locale === 'de' ? row.whoDe : row.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            {locale === 'de'
              ? 'Hinweis: Diese IDs gelten für Überweisungen per ID. Ein DuitNow-QR-Code enthält keine Handy- oder Ausweisnummer, sondern eine Acquirer-ID und eine QR-ID, die die Bank oder das E-Wallet vergibt.'
              : "Note: these IDs are for transfers by ID. A DuitNow QR code doesn't contain a phone or IC number — it carries an acquirer ID and a QR ID issued by the bank or e-wallet."}
          </p>
        </section>

        {/* Common Problems */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Häufige DuitNow-Probleme' : 'Common DuitNow Problems'}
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
            {locale === 'de' ? 'Einen festen Betrag zu deinem DuitNow QR hinzufügen?' : 'Add a fixed amount to your DuitNow QR?'}
          </p>
          <p className="text-sm text-slate-600">
            {locale === 'de'
              ? 'Wir erstellen keine DuitNow-QR-Codes von Grund auf — deine Bank oder dein E-Wallet stellt sie aus. Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
              : 'We don\'t create DuitNow QR codes from scratch — your bank or e-wallet issues them. Our tool adds a fixed amount to the code you already have. Test with a small amount first.'}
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
              icon="🌍"
              name={locale === 'de' ? 'DuitNow Touristen-Guide' : 'DuitNow Tourist Guide'}
              url="/guides/malaysia/duitnow-tourist-guide"
              description={locale === 'de' ? 'Können Touristen DuitNow nutzen?' : 'Can tourists use DuitNow?'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇲🇾"
              name={locale === 'de' ? 'Malaysia Hub' : 'Malaysia Hub'}
              url="/guides/malaysia"
              description={locale === 'de' ? 'Alles über Bezahlen in Malaysia' : 'Everything about paying in Malaysia'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="❓"
              name="DuitNow FAQ"
              url="/duitnow/faq"
              description={locale === 'de' ? 'Häufige Fragen zu DuitNow' : 'Common questions about DuitNow'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
