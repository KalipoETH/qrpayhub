import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Use GCash in the Philippines 2026 – Complete Guide';
const TITLE_DE = 'Wie man GCash auf den Philippinen benutzt 2026 – Kompletter Guide';
const DESC_EN =
  'Step-by-step guide to using GCash: pay by QR Ph, send money, cash in and out, and what tourists need to know about registration and limits.';
const DESC_DE =
  'Schritt-für-Schritt-Anleitung zu GCash: per QR Ph bezahlen, Geld senden, ein- und auszahlen und was Touristen über Registrierung und Limits wissen müssen.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['how to use gcash', 'gcash pay qr', 'gcash send money', 'gcash cash in', 'gcash tourist', 'gcash qr ph'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines/how-to-use-gcash'),
    openGraph: buildOpenGraph(locale, '/guides/philippines/how-to-use-gcash', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const PAY_STEPS_EN = [
  '📱 Open GCash',
  '📷 Tap "Pay QR" / "Scan QR"',
  '🔲 Point your camera at the QR Ph code',
  '👤 Verify the merchant name and amount',
  '💲 Enter the amount if it isn’t preset',
  '🔐 Confirm with your MPIN or biometrics',
  '✅ Instant payment!',
];
const PAY_STEPS_DE = [
  '📱 GCash öffnen',
  '📷 Auf "Pay QR" / "Scan QR" tippen',
  '🔲 Kamera auf den QR-Ph-Code richten',
  '👤 Händlername und Betrag prüfen',
  '💲 Betrag eingeben, falls nicht vorgegeben',
  '🔐 Mit MPIN oder Biometrie bestätigen',
  '✅ Sofortige Zahlung!',
];

const SEND_STEPS_EN = [
  'Tap "Send" / "Send Money"',
  'Choose a GCash number — or "Bank Transfer" to send to a bank via InstaPay',
  'Enter the recipient’s number or bank account details',
  'Enter the amount and an optional message',
  'Check the recipient name and confirm with your MPIN',
  '✅ Money arrives in seconds',
];
const SEND_STEPS_DE = [
  'Auf "Send" / "Send Money" tippen',
  'GCash-Nummer wählen — oder "Bank Transfer", um per InstaPay an eine Bank zu senden',
  'Nummer oder Bankdaten des Empfängers eingeben',
  'Betrag und optionale Nachricht eingeben',
  'Empfängernamen prüfen und mit MPIN bestätigen',
  '✅ Das Geld kommt in Sekunden an',
];

const RECEIVE_STEPS_EN = [
  'Open GCash and tap "Receive" / "My QR"',
  'Optionally set a fixed amount',
  'Show your personal QR Ph code — or share your GCash number',
  'The payer scans it with GCash, Maya or a bank app (QR Ph is interoperable)',
  '✅ You get a notification when the money arrives',
];
const RECEIVE_STEPS_DE = [
  'GCash öffnen und auf "Receive" / "My QR" tippen',
  'Optional einen festen Betrag festlegen',
  'Persönlichen QR-Ph-Code zeigen — oder die GCash-Nummer teilen',
  'Der Zahler scannt ihn mit GCash, Maya oder einer Banking-App (QR Ph ist interoperabel)',
  '✅ Du bekommst eine Benachrichtigung, sobald das Geld eingeht',
];

const PROBLEMS = [
  { en: ["Can't register (no PH number)", 'Eligibility varies — use cards and cash'],   de: ['Registrierung klappt nicht (keine PH-Nummer)', 'Voraussetzungen variieren — Karte und Bargeld nutzen'] },
  { en: ['"Fully verified" required',     'Complete KYC in the app if eligible'],       de: ['„Fully verified“ erforderlich',                 'KYC in der App abschließen, falls möglich'] },
  { en: ["QR won't scan",                 'Clean the lens, improve the lighting'],      de: ['QR lässt sich nicht scannen',                   'Linse reinigen, für besseres Licht sorgen'] },
  { en: ['Payment limit reached',         'Verification-tier limits apply'],            de: ['Zahlungslimit erreicht',                        'Es gelten Limits je Verifizierungsstufe'] },
  { en: ['Cash-in needed',                'Use 7-Eleven or other partner outlets'],     de: ['Guthaben aufladen nötig',                       '7-Eleven oder andere Partnerstellen nutzen'] },
];

const ALL_STEPS = [...PAY_STEPS_EN, ...SEND_STEPS_EN, ...RECEIVE_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function HowToUseGCashPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-gcash" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const de = locale === 'de';
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: de ? 'Philippinen' : 'Philippines', href: '/guides/philippines' },
          { label: de ? 'GCash benutzen' : 'How to Use GCash' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Wie man GCash auf den Philippinen benutzt' : 'How to Use GCash in the Philippines'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Die beliebteste E-Wallet der Philippinen — Schritt für Schritt erklärt' : "The Philippines' most popular e-wallet — explained step by step"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is GCash */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was ist GCash?' : 'What is GCash?'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de ? (
              <>
                GCash ist die dominierende E-Wallet der Philippinen mit über 90 Millionen Nutzern. Betreiber ist
                Mynt, ein Unternehmen von Globe, Ant Group und Ayala. Mit GCash bezahlst du per QR, schickst
                Geld, kaufst Handy-Guthaben („Load“), begleichst Rechnungen, investierst und kaufst online ein.
                Im Laden nutzt GCash den nationalen Standard <strong>QR Ph</strong>.{' '}
                <Link href="/qr-ph" className="text-blue-700 font-medium hover:underline">Mehr über QR Ph →</Link>
              </>
            ) : (
              <>
                GCash is the Philippines&apos; dominant e-wallet with 90M+ users. It&apos;s operated by Mynt,
                a company backed by Globe, Ant Group and Ayala. With GCash you pay by QR, send money, buy
                mobile load, pay bills, invest and shop online. In shops, GCash uses the national{' '}
                <strong>QR Ph</strong> standard.{' '}
                <Link href="/qr-ph" className="text-blue-700 font-medium hover:underline">More about QR Ph →</Link>
              </>
            )}
          </p>
        </section>

        {/* Method 1 */}
        <section className="space-y-4 scroll-mt-20" id="pay-qr">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Methode 1: Per QR bezahlen (QR Ph scannen)' : 'Method 1: Pay by QR (Scan QR Ph)'}</h2>
          <StepList steps={de ? PAY_STEPS_DE : PAY_STEPS_EN} />
        </section>

        {/* Method 2 */}
        <section className="space-y-4 scroll-mt-20" id="send">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Methode 2: Geld senden (an GCash oder per InstaPay an eine Bank)' : 'Method 2: Send Money (to GCash or a Bank via InstaPay)'}</h2>
          <StepList steps={de ? SEND_STEPS_DE : SEND_STEPS_EN} />
        </section>

        {/* Method 3 */}
        <section className="space-y-4 scroll-mt-20" id="receive">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Methode 3: Eigenen QR erstellen (zum Empfangen)' : 'Method 3: Generate Your Own QR (to Receive)'}</h2>
          <StepList steps={de ? RECEIVE_STEPS_DE : RECEIVE_STEPS_EN} />
        </section>

        {/* Method 4 */}
        <section className="space-y-4 scroll-mt-20" id="cash-in-out">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Methode 4: Ein- und Auszahlen' : 'Method 4: Cash In / Cash Out'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">⬆️ Cash in</h3>
              <ul className="text-sm text-slate-600 space-y-1.5">
                <li>• {de ? 'Banküberweisung' : 'Bank transfer'}</li>
                <li>• {de ? 'Am Schalter: 7-Eleven, Palawan Express u. a.' : 'Over the counter: 7-Eleven, Palawan Express and others'}</li>
                <li>• {de ? 'Verknüpfte Karte (wo unterstützt)' : 'Linked card (where supported)'}</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">⬇️ Cash out</h3>
              <ul className="text-sm text-slate-600 space-y-1.5">
                <li>• {de ? 'Partnerstellen' : 'Partner outlets'}</li>
                <li>• {de ? 'Geldautomaten (wo unterstützt)' : 'ATMs (where supported)'}</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-500">
            {de ? 'Gebühren und Partner ändern sich — prüfe die aktuellen Optionen in der App.' : 'Fees and partners change — check the current options in the app.'}
          </p>
        </section>

        {/* Tourists */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'GCash für Touristen — die ehrliche Antwort' : 'GCash for Tourists — the Honest Bit'}</h2>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800 leading-relaxed">
            ⚠️ {de
              ? 'Die Registrierung setzte bisher eine philippinische Handynummer und eine Identitätsprüfung voraus. Der Zugang für Touristen wird erweitert, die Voraussetzungen variieren aber — prüfe sie aktuell in der App. Wenn du dich nicht registrieren kannst, nutze Karte und Bargeld; eine Karte ist der zuverlässige Plan B.'
              : "Registration has historically required a Philippine mobile number and ID verification. Tourist access is expanding but eligibility varies — check current eligibility in the app. If you can't register, use cards and cash; a card is the reliable fallback."}
          </div>
        </section>

        {/* Problems */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Häufige GCash-Probleme' : 'Common GCash Problems'}</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {(de ? ['Problem', 'Lösung'] : ['Problem', 'Solution']).map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PROBLEMS.map((row) => {
                  const [problem, solution] = de ? row.de : row.en;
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
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
            {de ? 'Einen festen Betrag zu deinem GCash-QR hinzufügen?' : 'Add a fixed amount to your GCash QR?'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Wir erstellen keine QR-Ph-Codes von Grund auf — deine Bank oder dein E-Wallet stellt sie aus (in GCash oder Maya: „Receive“ / „My QR“). Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
              : 'We don\'t create QR Ph codes from scratch — your bank or e-wallet issues them (in GCash or Maya: "Receive" / "My QR"). Our tool adds a fixed amount to the code you already have. Test with a small amount first.'}
          </p>
          <Link
            href="/qr-ph/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#0038A8' }}
          >
            {de ? 'Betrag einfügen →' : 'Open Amount Converter →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu den Philippinen' : 'Related in the Philippines'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="🌍"
              name={de ? 'Philippinen Reise-Zahlungsguide' : 'Philippines Tourist Payment Guide'}
              url="/guides/philippines/philippines-tourist-payment-guide"
              description={de ? 'Der ehrliche Guide für Besucher' : 'The honest guide for visitors'}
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
            <RelatedToolCard
              icon="📱"
              name={de ? 'QR Ph erklärt' : 'QR Ph Explained'}
              url="/guides/philippines/qr-ph-explained"
              description={de ? 'Wie der nationale QR-Standard funktioniert' : 'How the national QR standard works'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
