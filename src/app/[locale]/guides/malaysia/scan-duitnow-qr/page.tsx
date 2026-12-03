import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Scan a DuitNow QR Code in Malaysia 2026 – Step-by-Step';
const TITLE_DE = 'Wie man einen DuitNow QR-Code in Malaysia scannt 2026 – Schritt für Schritt';
const DESC_EN =
  "Learn how to scan DuitNow QR codes in Malaysia with Maybank, CIMB, Touch 'n Go eWallet, GrabPay or your home banking app. Step-by-step with troubleshooting.";
const DESC_DE =
  "So scannst du DuitNow-QR-Codes in Malaysia mit Maybank, CIMB, Touch 'n Go eWallet, GrabPay oder deiner heimischen Banking-App. Schritt für Schritt mit Problemlösungen.";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['scan duitnow qr', 'how to scan duitnow', 'touch n go scan', 'maybank mae scan qr', 'duitnow qr tourist', 'malaysia qr payment'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia/scan-duitnow-qr'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia/scan-duitnow-qr', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const COMPATIBILITY = (locale: 'en' | 'de') => [
  { icon: '✅', who: locale === 'de' ? 'Einwohner Malaysias' : 'Malaysia residents', how: "Maybank, CIMB, Touch 'n Go, GrabPay, Boost" },
  { icon: '✅', who: locale === 'de' ? 'Touristen aus SG / TH / ID' : 'SG / TH / ID tourists', how: locale === 'de' ? 'Heimische Banking-App (bei teilnehmenden Händlern)' : 'Home banking app (at participating merchants)' },
  { icon: '📱', who: locale === 'de' ? 'Andere Touristen' : 'Other tourists', how: "Touch 'n Go eWallet" },
  { icon: '💳', who: locale === 'de' ? 'Plan B' : 'Fallback', how: locale === 'de' ? 'Kontaktlose Karte in Malls, Hotels und Ketten' : 'Contactless card in malls, hotels, chains' },
];

const TNG_STEPS_EN = [
  "📱 Open the Touch 'n Go eWallet app",
  '📷 Tap "Scan" on the home screen',
  '🔲 Point your camera at the DuitNow QR code',
  '👤 Check that the merchant name matches the shop',
  '💲 Check the amount — or enter it if the QR is static',
  '✔️ Tap "Pay" / "Confirm"',
  '🔐 Authenticate with PIN or biometrics',
  '✅ Success! Show or screenshot the confirmation',
];
const TNG_STEPS_DE = [
  "📱 Touch-'n-Go-eWallet-App öffnen",
  '📷 Auf dem Startbildschirm auf "Scan" tippen',
  '🔲 Kamera auf den DuitNow-QR-Code richten',
  '👤 Prüfen, ob der Händlername zum Geschäft passt',
  '💲 Betrag prüfen — oder eingeben, wenn der QR statisch ist',
  '✔️ Auf "Pay" / "Bestätigen" tippen',
  '🔐 Mit PIN oder Biometrie authentifizieren',
  '✅ Erfolgreich! Bestätigung zeigen oder Screenshot machen',
];

const MAYBANK_STEPS_EN = [
  'Open the MAE or Maybank2u app',
  'Tap "Pay" / "Scan & Pay"',
  'Scan the DuitNow QR code',
  'Check merchant name and amount, then confirm',
  'Complete the secure verification (Secure2u / biometrics)',
  '✅ Done — payment confirmed instantly',
];
const MAYBANK_STEPS_DE = [
  'MAE- oder Maybank2u-App öffnen',
  'Auf "Pay" / "Scan & Pay" tippen',
  'DuitNow-QR-Code scannen',
  'Händlername und Betrag prüfen, dann bestätigen',
  'Sichere Verifizierung abschließen (Secure2u / Biometrie)',
  '✅ Fertig — Zahlung sofort bestätigt',
];

const HOME_APP_STEPS_EN = [
  'Open your home banking app (PayNow, PromptPay or QRIS app)',
  'Choose "Scan QR" / "Scan & Pay"',
  'Scan the DuitNow QR code at the counter',
  'The app shows the merchant name and the amount in MYR plus your home currency',
  'Check the exchange rate and amount, then confirm',
  'Authenticate (PIN / biometrics)',
  '✅ Paid — the merchant receives MYR instantly',
];
const HOME_APP_STEPS_DE = [
  'Heimische Banking-App öffnen (PayNow-, PromptPay- oder QRIS-App)',
  '"QR scannen" / "Scan & Pay" wählen',
  'DuitNow-QR-Code an der Kasse scannen',
  'Die App zeigt Händlername und Betrag in MYR plus deiner Heimatwährung',
  'Wechselkurs und Betrag prüfen, dann bestätigen',
  'Authentifizieren (PIN / Biometrie)',
  '✅ Bezahlt — der Händler erhält sofort MYR',
];

const HOME_APPS = [
  { flag: 'sg', system: 'PayNow',    apps: 'DBS PayLah!, OCBC, UOB' },
  { flag: 'th', system: 'PromptPay', apps: 'Bangkok Bank, KBank, SCB' },
  { flag: 'id', system: 'QRIS',      apps: 'GoPay, OVO, Dana' },
];

const PROBLEMS = [
  { en: ["QR won't scan",             'Clean the lens, improve lighting, move closer'],               de: ['QR lässt sich nicht scannen',       'Linse reinigen, für besseres Licht sorgen, näher herangehen'] },
  { en: ['Merchant name wrong',       'Stop — verify with the merchant before paying'],               de: ['Händlername falsch',                'Stopp — vor dem Bezahlen beim Händler nachfragen'] },
  { en: ['"App not supported"',       "This QR doesn't support your app — use a card or Touch 'n Go"], de: ['"App not supported"',               "Dieser QR unterstützt deine App nicht — Karte oder Touch 'n Go nutzen"] },
  { en: ['Cross-border not working',  "Not all merchants are enabled — use a card or Touch 'n Go"],    de: ['Grenzüberschreitend klappt nicht',  "Nicht alle Händler freigeschaltet — Karte oder Touch 'n Go nutzen"] },
  { en: ['Amount not shown',          'Static QR — enter the amount manually'],                       de: ['Kein Betrag angezeigt',             'Statischer QR — Betrag manuell eingeben'] },
];

const ALL_STEPS = [...TNG_STEPS_EN, ...MAYBANK_STEPS_EN, ...HOME_APP_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function ScanDuitNowQrPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-scan-duitnow" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
      <PageContent locale={locale} />
    </>
  );
}

function Flag({ code, className = '' }: { code: string; className?: string }) {
  return (
    <span
      className={`fi fi-${code} ${className}`}
      style={{ width: '1.2em', height: '0.9em', display: 'inline-block', backgroundSize: 'cover', borderRadius: '2px', verticalAlign: 'middle' }}
    />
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
  const compat = COMPATIBILITY(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Malaysia', href: '/guides/malaysia' },
          { label: locale === 'de' ? 'DuitNow QR scannen' : 'Scan DuitNow QR' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'Wie man einen DuitNow QR-Code scannt' : 'How to Scan a DuitNow QR Code'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'In Sekunden bei jedem Händler in Malaysia bezahlen'
            : 'Pay at any Malaysian merchant in seconds'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Compatibility */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Kompatibilitäts-Check' : 'Compatibility Check'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {compat.map((c) => (
              <div key={c.who} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex gap-3">
                <span className="text-2xl flex-shrink-0">{c.icon}</span>
                <div className="text-sm">
                  <p className="font-semibold text-slate-900">{c.who}</p>
                  <p className="text-slate-600 mt-0.5">{c.how}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TnG */}
        <section className="space-y-4 scroll-mt-20" id="touch-n-go">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "Schritt für Schritt: Touch 'n Go eWallet" : "Step-by-Step: Touch 'n Go eWallet"}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de' ? (
              <>Die touristenfreundlichste Option. Noch nicht eingerichtet? Siehe unseren <Link href="/guides/malaysia/touch-n-go-guide" className="text-blue-700 font-medium hover:underline">Touch &apos;n Go Guide</Link>.</>
            ) : (
              <>The most tourist-friendly option. Not set up yet? See our <Link href="/guides/malaysia/touch-n-go-guide" className="text-blue-700 font-medium hover:underline">Touch &apos;n Go Guide</Link>.</>
            )}
          </p>
          <StepList steps={locale === 'de' ? TNG_STEPS_DE : TNG_STEPS_EN} />
        </section>

        {/* Maybank */}
        <section className="space-y-4 scroll-mt-20" id="maybank">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Schritt für Schritt: Maybank MAE / Maybank2u' : 'Step-by-Step: Maybank MAE / Maybank2u'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Mit CIMB, GrabPay, Boost und anderen DuitNow-Apps läuft der Scan fast identisch ab.'
              : 'Scanning with CIMB, GrabPay, Boost and other DuitNow apps works almost identically.'}
          </p>
          <StepList steps={locale === 'de' ? MAYBANK_STEPS_DE : MAYBANK_STEPS_EN} />
        </section>

        {/* Home banking app */}
        <section className="space-y-4 scroll-mt-20" id="home-app">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Schritt für Schritt: Heimische Banking-App (ASEAN-Touristen)' : 'Step-by-Step: Home Banking App (ASEAN Tourists)'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {HOME_APPS.map((a) => (
              <div key={a.flag} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm">
                <Flag code={a.flag} className="text-xl flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-semibold text-slate-800">{a.system}</p>
                  <p className="text-xs text-slate-500">{a.apps}</p>
                </div>
              </div>
            ))}
          </div>
          <StepList steps={locale === 'de' ? HOME_APP_STEPS_DE : HOME_APP_STEPS_EN} />
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            ⚠️ {locale === 'de'
              ? 'Grenzüberschreitendes Scannen funktioniert bei teilnehmenden Händlern — noch nicht überall. Eine Karte ist der zuverlässige Plan B.'
              : 'Cross-border scanning works at participating merchants — not yet everywhere. A card is the reliable fallback.'}
          </div>
        </section>

        {/* Identify */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Einen gültigen DuitNow QR erkennen' : 'Identify a Valid DuitNow QR'}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              ['🏷️', 'DuitNow-QR-Logo bzw. -Label am Code'],
              ['📱', 'Listet unterstützte Schemata bzw. Apps auf'],
              ['🏪', 'Zeigt den Händlernamen — vergleiche ihn mit dem Namen in deiner App'],
              ['🧾', 'Meist an der Kasse als Aufsteller oder Aufkleber'],
            ] : [
              ['🏷️', 'DuitNow QR logo / label on the code'],
              ['📱', 'Lists the supported schemes / apps'],
              ['🏪', 'Shows the merchant name — compare it with the name in your app'],
              ['🧾', 'Usually at the counter on a standee or sticker'],
            ]).map(([icon, text]) => (
              <li key={text} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm text-slate-700">
                <span>{icon}</span> {text}
              </li>
            ))}
          </ul>
        </section>

        {/* Troubleshooting */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Problemlösung' : 'Troubleshooting'}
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

        {/* Fraud warning */}
        <section className="bg-red-50 border border-red-200 rounded-2xl p-5 space-y-2">
          <p className="font-bold text-red-800">
            🚩 {locale === 'de' ? 'Betrugswarnung' : 'Fraud Warning'}
          </p>
          <p className="text-sm text-red-700">
            {locale === 'de'
              ? 'Ein QR-Aufkleber, der über ein bestehendes Label geklebt wurde, ist ein Warnsignal. Prüfe immer den Händlernamen in deiner App — und frag im Zweifel beim Personal nach, bevor du bezahlst.'
              : 'A QR sticker pasted over an existing label is a red flag. Always check the merchant name in your app — and if in doubt, ask the staff before paying.'}
          </p>
        </section>

        {/* After payment */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Nach der Zahlung' : 'After Payment'}
          </h2>
          <ul className="text-slate-600 text-[15px] list-disc pl-6 space-y-1">
            {(locale === 'de' ? [
              'Screenshot der Bestätigung machen — praktisch als Beleg',
              'Der Händler erhält sofort eine Benachrichtigung',
              'Die Transaktion steht in deiner App-Historie',
            ] : [
              'Screenshot the confirmation — handy as proof of payment',
              'The merchant gets an instant notification',
              'The transaction appears in your app history',
            ]).map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Du willst selbst Zahlungen empfangen?' : 'Want to receive payments yourself?'}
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
              icon="📖"
              name={locale === 'de' ? 'Wie man DuitNow benutzt' : 'How to Use DuitNow'}
              url="/guides/malaysia/how-to-use-duitnow"
              description={locale === 'de' ? 'Senden, empfangen, scannen' : 'Send, receive, scan'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📱"
              name={locale === 'de' ? 'DuitNow QR erklärt' : 'DuitNow QR Explained'}
              url="/guides/malaysia/duitnow-qr-explained"
              description={locale === 'de' ? 'Wie der nationale QR-Standard funktioniert' : 'How the national QR standard works'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="💙"
              name="Touch 'n Go Guide"
              url="/guides/malaysia/touch-n-go-guide"
              description={locale === 'de' ? 'Einrichten, aufladen, nutzen' : 'Set up, reload, use'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
