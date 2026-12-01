import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Scan an SGQR Code in Singapore 2026 – Step-by-Step';
const TITLE_DE = 'Wie man einen SGQR-Code in Singapur scannt 2026 – Schritt für Schritt';
const DESC_EN =
  'Learn how to scan SGQR / PayNow codes in Singapore with DBS PayLah!, OCBC, UOB, GrabPay or your home banking app. Step-by-step guide with troubleshooting.';
const DESC_DE =
  'So scannst du SGQR- und PayNow-Codes in Singapur mit DBS PayLah!, OCBC, UOB, GrabPay oder deiner heimischen Banking-App. Schritt-für-Schritt-Anleitung mit Problemlösungen.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['scan sgqr', 'how to scan sgqr', 'paylah scan', 'grabpay scan singapore', 'scan paynow qr', 'sgqr tourist'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/singapore/scan-sgqr-code'),
    openGraph: buildOpenGraph(locale, '/guides/singapore/scan-sgqr-code', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const COMPATIBILITY = (locale: 'en' | 'de') => [
  {
    icon: '✅',
    who: locale === 'de' ? 'Einwohner Singapurs' : 'Singapore residents',
    how: 'DBS PayLah!, OCBC, UOB, GrabPay',
  },
  {
    icon: '✅',
    who: locale === 'de' ? 'Touristen aus Malaysia / Thailand / Indonesien / Indien' : 'Malaysia / Thailand / Indonesia / India tourists',
    how: locale === 'de' ? 'Heimische Banking-App (bei teilnehmenden Händlern)' : 'Home banking app (at participating merchants)',
  },
  {
    icon: '✅',
    who: locale === 'de' ? 'Westliche Touristen' : 'Western tourists',
    how: locale === 'de' ? 'Kontaktlose Karte oder GrabPay, aufgeladen mit ausländischer Karte' : 'Contactless card, or GrabPay topped up with a foreign card',
  },
  {
    icon: '💳',
    who: locale === 'de' ? 'Plan B' : 'Fallback',
    how: locale === 'de' ? 'Eine kontaktlose Karte funktioniert in Singapur fast überall' : 'A contactless card works nearly everywhere in Singapore',
  },
];

const PAYLAH_STEPS_EN = [
  '👀 Find the SGQR label at the counter',
  '📱 Open the DBS PayLah! app and log in',
  '📷 Tap "Scan" on the home screen',
  '🔲 Point your camera at the SGQR code',
  '⏳ Wait for the app to read the code (1–2 seconds)',
  '👤 Check that the merchant name matches the shop',
  '💲 Check the amount — or enter it if the QR is static',
  '✔️ Tap "Pay" / "Confirm"',
  '🔐 Authenticate with biometrics or PIN',
  '✅ Success! Show or screenshot the confirmation',
];
const PAYLAH_STEPS_DE = [
  '👀 SGQR-Label an der Kasse finden',
  '📱 DBS-PayLah!-App öffnen und einloggen',
  '📷 Auf dem Startbildschirm auf "Scan" tippen',
  '🔲 Kamera auf den SGQR-Code richten',
  '⏳ Warten, bis die App den Code liest (1–2 Sekunden)',
  '👤 Prüfen, ob der Händlername zum Geschäft passt',
  '💲 Betrag prüfen — oder eingeben, wenn der QR statisch ist',
  '✔️ Auf "Pay" / "Bestätigen" tippen',
  '🔐 Mit Biometrie oder PIN authentifizieren',
  '✅ Erfolgreich! Bestätigung zeigen oder Screenshot machen',
];

const GRABPAY_STEPS_EN = [
  'Open the Grab app',
  'Tap "Pay" (or "Scan to Pay")',
  'Scan the SGQR code',
  'Check merchant name and amount, then confirm',
  '✅ Done — the amount is deducted from your GrabPay wallet or linked card',
];
const GRABPAY_STEPS_DE = [
  'Grab-App öffnen',
  'Auf "Pay" (bzw. "Scan to Pay") tippen',
  'SGQR-Code scannen',
  'Händlername und Betrag prüfen, dann bestätigen',
  '✅ Fertig — der Betrag wird vom GrabPay-Wallet oder der verknüpften Karte abgebucht',
];

const HOME_APP_STEPS_EN = [
  'Open your home banking app (DuitNow, PromptPay, QRIS or UPI app)',
  'Choose "Scan QR" / "Scan & Pay"',
  'Scan the SGQR code at the counter',
  'The app shows the merchant name and the amount in SGD plus your home currency',
  'Check the exchange rate and amount, then confirm',
  'Authenticate (PIN / biometrics)',
  '✅ Paid — the merchant receives SGD instantly',
];
const HOME_APP_STEPS_DE = [
  'Heimische Banking-App öffnen (DuitNow-, PromptPay-, QRIS- oder UPI-App)',
  '"QR scannen" / "Scan & Pay" wählen',
  'SGQR-Code an der Kasse scannen',
  'Die App zeigt Händlername und Betrag in SGD plus deiner Heimatwährung',
  'Wechselkurs und Betrag prüfen, dann bestätigen',
  'Authentifizieren (PIN / Biometrie)',
  '✅ Bezahlt — der Händler erhält sofort SGD',
];

const HOME_APPS = [
  { flag: 'my', system: 'DuitNow',   apps: 'Maybank, CIMB, Touch ’n Go' },
  { flag: 'th', system: 'PromptPay', apps: 'Bangkok Bank, KBank, SCB' },
  { flag: 'id', system: 'QRIS',      apps: 'GoPay, OVO, Dana' },
  { flag: 'in', system: 'UPI',       apps: 'PhonePe, GPay, Paytm' },
];

const PROBLEMS = [
  { en: ["QR won't scan",               'Clean the lens, improve lighting, move closer'],                 de: ['QR lässt sich nicht scannen',        'Linse reinigen, für besseres Licht sorgen, näher herangehen'] },
  { en: ['Merchant name looks wrong',   'Stop — verify with the merchant before paying'],                 de: ['Händlername wirkt falsch',           'Stopp — vor dem Bezahlen beim Händler nachfragen'] },
  { en: ['"Scheme not supported"',      "Your app's scheme isn't on this label — use a card"],            de: ['"Scheme not supported"',             'Das Schema deiner App ist nicht auf diesem Label — Karte nutzen'] },
  { en: ['Cross-border not working',    'Not all merchants are enabled yet — use a card'],                de: ['Grenzüberschreitend klappt nicht',   'Noch nicht alle Händler freigeschaltet — Karte nutzen'] },
  { en: ['Amount not shown',            'Static QR — enter the amount manually'],                         de: ['Kein Betrag angezeigt',              'Statischer QR — Betrag manuell eingeben'] },
];

const ALL_STEPS = [...PAYLAH_STEPS_EN, ...GRABPAY_STEPS_EN, ...HOME_APP_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function ScanSgqrCodePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-scan-sgqr" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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
  const compat = COMPATIBILITY(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: locale === 'de' ? 'Singapur' : 'Singapore', href: '/guides/singapore' },
          { label: locale === 'de' ? 'SGQR scannen' : 'Scan SGQR Code' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'Wie man einen SGQR-Code scannt' : 'How to Scan an SGQR Code'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'In Sekunden bei jedem Händler in Singapur bezahlen'
            : 'Pay at any Singapore merchant in seconds'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Compatibility check */}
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

        {/* PayLah */}
        <section className="space-y-4 scroll-mt-20" id="paylah">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Schritt für Schritt: DBS PayLah!' : 'Step-by-Step: DBS PayLah!'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'PayLah! ist die meistgenutzte Wallet-App Singapurs. Mit OCBC, UOB und anderen Banking-Apps läuft der Scan fast identisch ab.'
              : 'PayLah! is the most widely used wallet app in Singapore. Scanning with OCBC, UOB and other banking apps works almost identically.'}
          </p>
          <StepList steps={locale === 'de' ? PAYLAH_STEPS_DE : PAYLAH_STEPS_EN} />
        </section>

        {/* GrabPay */}
        <section className="space-y-4 scroll-mt-20" id="grabpay">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Schritt für Schritt: GrabPay (für Touristen)' : 'Step-by-Step: GrabPay (for Tourists)'}
          </h2>
          <StepList steps={locale === 'de' ? GRABPAY_STEPS_DE : GRABPAY_STEPS_EN} />
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
            💡 {locale === 'de'
              ? 'GrabPay lässt sich mit einer ausländischen Visa- oder Mastercard aufladen — ideal für Touristen ohne singapurisches Konto, die trotzdem SGQR-Codes scannen möchten.'
              : 'GrabPay can be topped up with a foreign Visa or Mastercard — ideal for tourists without a Singapore account who still want to scan SGQR codes.'}
          </div>
        </section>

        {/* Home banking app */}
        <section className="space-y-4 scroll-mt-20" id="home-app">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Schritt für Schritt: Heimische Banking-App (ASEAN-Touristen)' : 'Step-by-Step: Home Banking App (ASEAN Tourists)'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
              ? 'Grenzüberschreitendes Scannen funktioniert bei teilnehmenden Händlern — noch nicht überall. Eine kontaktlose Karte ist der zuverlässige Plan B.'
              : 'Cross-border scanning works at participating merchants — not yet everywhere. A contactless card is the reliable fallback.'}
          </div>
        </section>

        {/* Identify valid label */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Ein gültiges SGQR-Label erkennen' : 'Identify a Valid SGQR Label'}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              ['🦁', 'Dunkles SGQR-Label mit Löwen-/Skyline-Design und SGQR-Logo'],
              ['🏷️', 'Listet die akzeptierten Schemata auf (PayNow, NETS, GrabPay usw.)'],
              ['🏪', 'Zeigt den Händlernamen — vergleiche ihn mit dem Namen in deiner App'],
              ['🧾', 'Meist an der Kasse als Aufsteller oder Aufkleber'],
            ] : [
              ['🦁', 'Dark SGQR label with the lion/skyline design and SGQR logo'],
              ['🏷️', 'Lists the accepted schemes (PayNow, NETS, GrabPay, etc.)'],
              ['🏪', 'Shows the merchant name — compare it with the name in your app'],
              ['🧾', 'Usually at the counter on a standee or sticker'],
            ]).map(([icon, text]) => (
              <li key={text} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm text-slate-700">
                <span>{icon}</span> {text}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-500">
            {locale === 'de'
              ? 'Ein QR-Aufkleber, der über ein bestehendes Label geklebt wurde, ist ein Warnsignal — im Zweifel beim Personal nachfragen.'
              : 'A QR sticker pasted over an existing label is a red flag — if in doubt, ask the staff.'}
          </p>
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

        {/* After payment */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Nach der Zahlung' : 'After Payment'}
          </h2>
          <ul className="text-slate-600 text-[15px] list-disc pl-6 space-y-1">
            {(locale === 'de' ? [
              'Screenshot der Bestätigung machen — praktisch als Beleg',
              'Der Händler erhält sofort eine Benachrichtigung',
              'Einen Papierbeleg gibt es meist nicht — die Transaktion steht in deiner App-Historie',
            ] : [
              'Screenshot the confirmation — handy as proof of payment',
              'The merchant gets an instant notification',
              "There's typically no paper receipt — the transaction appears in your app history",
            ]).map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Du willst selbst Zahlungen empfangen?' : 'Want to receive payments yourself?'}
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
              description={locale === 'de' ? 'Senden, empfangen, scannen' : 'Send, receive, scan'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📱"
              name={locale === 'de' ? 'SGQR erklärt' : 'SGQR Explained'}
              url="/guides/singapore/sgqr-explained"
              description={locale === 'de' ? 'Wie der einheitliche QR-Standard funktioniert' : 'How the unified QR standard works'}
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
