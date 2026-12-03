import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Scan a QR Ph Code in the Philippines 2026 – Step-by-Step';
const TITLE_DE = 'Wie man einen QR-Ph-Code auf den Philippinen scannt 2026 – Schritt für Schritt';
const DESC_EN =
  'How to scan QR Ph codes with GCash, Maya or your bank app. Step-by-step for tourists and residents, with troubleshooting and a fraud warning.';
const DESC_DE =
  'So scannst du QR-Ph-Codes mit GCash, Maya oder deiner Banking-App. Schritt für Schritt für Touristen und Einheimische, mit Fehlerbehebung und Betrugswarnung.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['scan qr ph', 'how to pay qr ph', 'gcash pay qr', 'maya scan to pay', 'qr ph tourist', 'qr ph scam'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines/scan-qr-ph-code'),
    openGraph: buildOpenGraph(locale, '/guides/philippines/scan-qr-ph-code', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const COMPAT = [
  { icon: '✅', en: ['Residents', 'GCash, Maya and bank apps (BPI, BDO, UnionBank).'],                              de: ['Einheimische', 'GCash, Maya und Banking-Apps (BPI, BDO, UnionBank).'] },
  { icon: '📱', en: ['Tourists', 'GCash or Maya if you could register — eligibility varies.'],                     de: ['Touristen', 'GCash oder Maya, wenn du dich registrieren konntest — Voraussetzungen variieren.'] },
  { icon: '💳', en: ['Fallback', 'Contactless card in malls and chains; cash everywhere else.'],                   de: ['Plan B', 'Kontaktlose Karte in Malls und Ketten; sonst überall Bargeld.'] },
  { icon: '🔗', en: ['Cross-border', "Limited — don't rely on your home app. At participating merchants only."],   de: ['Grenzüberschreitend', 'Begrenzt — verlass dich nicht auf deine Heimat-App. Nur bei teilnehmenden Händlern.'] },
];

const GCASH_STEPS_EN = [
  'Open the GCash app and log in with your MPIN or biometrics.',
  'Tap "Pay QR" on the home screen.',
  "Point your camera at the merchant's QR Ph code until it scans.",
  'Check the merchant name — and the amount, if the code includes one.',
  "If no amount is shown (static QR), enter it yourself — double-check with the merchant.",
  'Confirm with your MPIN or biometrics.',
  'Wait for the success screen with the reference number.',
  'Take a screenshot or show the screen to the merchant.',
];
const GCASH_STEPS_DE = [
  'GCash-App öffnen und mit MPIN oder Biometrie anmelden.',
  'Auf dem Startbildschirm auf „Pay QR“ tippen.',
  'Die Kamera auf den QR-Ph-Code des Händlers richten, bis er erkannt wird.',
  'Händlernamen prüfen — und den Betrag, falls der Code einen enthält.',
  'Wird kein Betrag angezeigt (statischer QR), selbst eingeben — mit dem Händler abgleichen.',
  'Mit MPIN oder Biometrie bestätigen.',
  'Auf den Erfolgsbildschirm mit Referenznummer warten.',
  'Screenshot machen oder dem Händler den Bildschirm zeigen.',
];

const MAYA_STEPS_EN = [
  'Open the Maya app and log in.',
  'Tap "Scan to Pay" (the QR icon).',
  'Scan the QR Ph code.',
  'Confirm the merchant name and amount (enter it if needed).',
  'Authenticate with your PIN or biometrics.',
  'Done — keep the confirmation screen.',
];
const MAYA_STEPS_DE = [
  'Maya-App öffnen und anmelden.',
  'Auf „Scan to Pay“ (QR-Symbol) tippen.',
  'Den QR-Ph-Code scannen.',
  'Händlernamen und Betrag bestätigen (bei Bedarf eingeben).',
  'Mit PIN oder Biometrie bestätigen.',
  'Fertig — Bestätigungsbildschirm aufbewahren.',
];

const BANK_STEPS_EN = [
  'Open your bank app (e.g. BPI, BDO, UnionBank) and find the QR / "Scan to Pay" option.',
  'Scan the QR Ph code, check the recipient and amount, and choose the source account.',
  'Confirm with your OTP, PIN or biometrics — the payment is sent over InstaPay.',
];
const BANK_STEPS_DE = [
  'Banking-App öffnen (z. B. BPI, BDO, UnionBank) und die QR- bzw. „Scan to Pay“-Funktion suchen.',
  'QR-Ph-Code scannen, Empfänger und Betrag prüfen und das Belastungskonto wählen.',
  'Mit Einmalcode, PIN oder Biometrie bestätigen — die Zahlung läuft über InstaPay.',
];

const VALID_SIGNS = [
  { icon: '🏷️', en: 'QR Ph logo or branding on the standee or sticker',           de: 'QR-Ph-Logo bzw. -Branding auf Aufsteller oder Sticker' },
  { icon: '🏪', en: 'The app shows a merchant name that matches the shop',        de: 'Die App zeigt einen Händlernamen, der zum Laden passt' },
  { icon: '📱', en: 'Often lists participating apps (GCash, Maya, banks)',        de: 'Listet oft die teilnehmenden Apps auf (GCash, Maya, Banken)' },
  { icon: '🧾', en: 'Usually at the counter on a standee or printed sticker',     de: 'Meist an der Kasse auf einem Aufsteller oder gedruckten Sticker' },
];

const TROUBLESHOOT = [
  { en: ["QR won't scan",               'Clean the lens, improve lighting, move closer'],              de: ['QR wird nicht erkannt',          'Linse reinigen, besseres Licht, näher herangehen'] },
  { en: ['Merchant name looks wrong',   'Stop — verify with the merchant before paying'],              de: ['Händlername stimmt nicht',       'Stopp — vor dem Bezahlen beim Händler nachfragen'] },
  { en: ['"Can\'t process" error',      'Try another app or pay cash'],                                de: ['Fehler „Kann nicht verarbeitet werden“', 'Andere App versuchen oder bar zahlen'] },
  { en: ['Foreign / home app rejected', 'Cross-border is limited — use card or cash'],                 de: ['Ausländische / Heimat-App abgelehnt', 'Grenzüberschreitend begrenzt — Karte oder Bargeld nutzen'] },
  { en: ['Amount not shown',            'Static QR — enter the amount manually'],                      de: ['Kein Betrag angezeigt',          'Statischer QR — Betrag manuell eingeben'] },
];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: [
    ...GCASH_STEPS_EN.map((text) => ({ '@type': 'HowToStep', name: 'GCash', text })),
    ...MAYA_STEPS_EN.map((text) => ({ '@type': 'HowToStep', name: 'Maya', text })),
    ...BANK_STEPS_EN.map((text) => ({ '@type': 'HowToStep', name: 'Bank app', text })),
  ],
};

export default function ScanQRPhCodePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-scan-qr-ph" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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
          { label: de ? 'QR-Ph-Code scannen' : 'Scan a QR Ph Code' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Wie man einen QR-Ph-Code scannt' : 'How to Scan a QR Ph Code'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'In Sekunden bei jedem QR-Ph-Händler bezahlen' : 'Pay at any QR Ph merchant in seconds'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Compatibility */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Kompatibilitäts-Check' : 'Compatibility Check'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMPAT.map((c) => {
              const [who, text] = de ? c.de : c.en;
              return (
                <div key={who} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-sm space-y-1">
                  <p className="font-semibold text-slate-800">{c.icon} {who}</p>
                  <p className="text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
          <p className="text-sm text-slate-500">
            {de
              ? 'Wenn deine Heimat-App doch funktioniert, dann nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'If your home app does work, it’s only at participating merchants; a card is the reliable fallback.'}
          </p>
        </section>

        {/* GCash */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Schritt für Schritt: GCash' : 'Step-by-Step: GCash'}</h2>
          <StepList steps={de ? GCASH_STEPS_DE : GCASH_STEPS_EN} />
          <p className="text-sm">
            <Link href="/guides/philippines/how-to-use-gcash" className="text-blue-700 font-medium hover:underline">
              {de ? 'Mehr zu GCash: senden, empfangen, aufladen →' : 'More on GCash: send, receive, cash in →'}
            </Link>
          </p>
        </section>

        {/* Maya */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Schritt für Schritt: Maya' : 'Step-by-Step: Maya'}</h2>
          <StepList steps={de ? MAYA_STEPS_DE : MAYA_STEPS_EN} />
        </section>

        {/* Bank app */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Schritt für Schritt: Banking-App' : 'Step-by-Step: Bank App'}</h2>
          <StepList steps={de ? BANK_STEPS_DE : BANK_STEPS_EN} />
          <p className="text-sm text-slate-500">
            {de
              ? 'Menünamen unterscheiden sich je nach Bank und App-Version.'
              : 'Menu names differ by bank and app version.'}
          </p>
        </section>

        {/* Valid code */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Einen echten QR-Ph-Code erkennen' : 'Identify a Valid QR Ph Code'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {VALID_SIGNS.map((v) => (
              <div key={v.en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{v.icon}</span>
                <span className="text-sm text-slate-700">{de ? v.de : v.en}</span>
              </div>
            ))}
          </div>
          <p className="text-sm">
            <Link href="/guides/philippines/qr-ph-explained" className="text-blue-700 font-medium hover:underline">
              {de ? 'Wie QR Ph technisch funktioniert →' : 'How QR Ph works technically →'}
            </Link>
          </p>
        </section>

        {/* Troubleshooting */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Fehlerbehebung' : 'Troubleshooting'}</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Problem' : 'Problem'}</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Lösung' : 'Solution'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TROUBLESHOOT.map((r) => {
                  const [problem, solution] = de ? r.de : r.en;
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

        {/* Fraud */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Betrugswarnung' : 'Fraud Warning'}</h2>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800 space-y-2">
            <p>
              ⚠️ {de
                ? 'Ein QR-Sticker, der über einen anderen geklebt wurde, ist ein Warnsignal — Betrüger leiten so Zahlungen auf ihr eigenes Konto um. Das gilt auf den Philippinen genauso wie in anderen Ländern.'
                : 'A QR sticker pasted over another one is a red flag — scammers use it to redirect payments to their own account. The same caution applies in the Philippines as anywhere else.'}
            </p>
            <p>
              {de
                ? 'Prüfe immer den Händlernamen in der App, bevor du bestätigst. Im Zweifel: fragen oder bar zahlen.'
                : 'Always check the merchant name in the app before confirming. When in doubt: ask, or pay cash.'}
            </p>
          </div>
        </section>

        {/* After payment */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Nach der Zahlung' : 'After Payment'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Mach einen Screenshot der Bestätigung mit Referenznummer. Der Händler erhält in der Regel sofort eine Benachrichtigung — zeig ihm trotzdem deinen Bildschirm, besonders an kleinen Ständen.'
              : 'Take a screenshot of the confirmation with the reference number. The merchant usually gets an instant notification — still show them your screen, especially at small stalls.'}
          </p>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
            {de ? 'Selbst Zahlungen per QR Ph empfangen?' : 'Receiving payments by QR Ph yourself?'}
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
            {de ? 'Betrag zu deinem QR Ph hinzufügen →' : 'Add an amount to your QR Ph →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu den Philippinen' : 'Related in the Philippines'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="⚖️"
              name="GCash vs Maya"
              url="/guides/philippines/gcash-vs-maya"
              description={de ? 'Die zwei großen E-Wallets im Vergleich' : 'The two big e-wallets compared'}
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
