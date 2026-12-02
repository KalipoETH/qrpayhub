import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Scan a VietQR Code in Vietnam 2026 – Step-by-Step';
const TITLE_DE = 'Wie man einen VietQR-Code in Vietnam scannt 2026 – Schritt für Schritt';
const DESC_EN =
  'How to scan a VietQR code with a Vietnamese bank app, MoMo or ZaloPay, what the prefilled transfer shows, and what tourists without a Vietnamese account should do.';
const DESC_DE =
  'So scannst du einen VietQR-Code mit einer vietnamesischen Banking-App, MoMo oder ZaloPay, das zeigt die vorausgefüllte Überweisung — und das sollten Touristen ohne vietnamesisches Konto tun.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['scan vietqr', 'how to pay vietqr', 'vietqr bank app', 'momo scan qr', 'vietqr tourist', 'vietqr scam'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam/scan-vietqr-code'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam/scan-vietqr-code', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const COMPAT = [
  { icon: '✅', en: ['Residents', 'Any Vietnamese bank app, MoMo or ZaloPay.'],                                     de: ['Einheimische', 'Jede vietnamesische Banking-App, MoMo oder ZaloPay.'] },
  { icon: '💳', en: ['Tourists', 'No Vietnamese account → pay by card or cash instead.'],                          de: ['Touristen', 'Kein vietnamesisches Konto → stattdessen Karte oder Bargeld.'] },
  { icon: '🔗', en: ['Cross-border', "Limited — don't rely on your home app. At participating merchants only."],   de: ['Grenzüberschreitend', 'Begrenzt — verlass dich nicht auf deine Heimat-App. Nur bei teilnehmenden Händlern.'] },
];

const BANK_STEPS_EN = [
  'Open your Vietnamese bank app and log in.',
  'Tap "Scan QR" / "QR Pay" (usually on the home screen).',
  'Point your camera at the VietQR code.',
  'The app prefills the bank, account number and account name.',
  'Enter or confirm the amount and description.',
  'Check the account name, then confirm with PIN, biometrics or OTP.',
  'Keep the confirmation screen — show it to the recipient if needed.',
];
const BANK_STEPS_DE = [
  'Vietnamesische Banking-App öffnen und anmelden.',
  'Auf „Scan QR“ / „QR Pay“ tippen (meist auf dem Startbildschirm).',
  'Kamera auf den VietQR-Code richten.',
  'Die App füllt Bank, Kontonummer und Kontonamen vor.',
  'Betrag und Verwendungszweck eingeben bzw. bestätigen.',
  'Kontonamen prüfen, dann mit PIN, Biometrie oder Einmalcode bestätigen.',
  'Bestätigungsbildschirm aufbewahren — bei Bedarf dem Empfänger zeigen.',
];

const MOMO_STEPS_EN = [
  'Open MoMo and tap the scan / QR icon.',
  'Scan the VietQR code.',
  'Check the prefilled bank, account and account name.',
  'Enter or confirm the amount.',
  'Confirm with your PIN or biometrics — done.',
];
const MOMO_STEPS_DE = [
  'MoMo öffnen und auf das Scan- / QR-Symbol tippen.',
  'Den VietQR-Code scannen.',
  'Vorausgefüllte Bank, Kontonummer und Kontonamen prüfen.',
  'Betrag eingeben bzw. bestätigen.',
  'Mit PIN oder Biometrie bestätigen — fertig.',
];

const PREFILLS = [
  { icon: '🏦', en: 'Bank name (from the six-digit BIN)',                    de: 'Bankname (aus der sechsstelligen BIN)' },
  { icon: '🔢', en: 'Account number',                                         de: 'Kontonummer' },
  { icon: '👤', en: 'Account name — uppercase, without accents (NGUYEN VAN A)', de: 'Kontoname — Großbuchstaben, ohne Akzente (NGUYEN VAN A)' },
  { icon: '💲', en: 'Amount and description, if the code includes them',      de: 'Betrag und Verwendungszweck, falls im Code enthalten' },
];

const SPOT = [
  { icon: '🏷️', en: 'VietQR logo on the sign or sticker',        de: 'VietQR-Logo auf Schild oder Sticker' },
  { icon: '⚡', en: 'Often the NAPAS 247 logo alongside it',      de: 'Oft daneben das NAPAS-247-Logo' },
  { icon: '🏦', en: "The recipient's bank logo",                 de: 'Das Logo der Empfängerbank' },
  { icon: '🧾', en: 'Usually printed at the counter, sometimes with the account name', de: 'Meist an der Kasse ausgedruckt, teils mit Kontonamen' },
];

const TROUBLESHOOT = [
  { en: ["QR won't scan",           'Clean the lens, improve lighting, move closer'],        de: ['QR wird nicht erkannt',            'Linse reinigen, besseres Licht, näher herangehen'] },
  { en: ['Account name looks wrong', 'Stop — check with the recipient before sending'],       de: ['Kontoname stimmt nicht',           'Stopp — vor dem Senden beim Empfänger nachfragen'] },
  { en: ['No amount shown',          'Static code — enter the amount yourself'],               de: ['Kein Betrag angezeigt',            'Statischer Code — Betrag selbst eingeben'] },
  { en: ['No Vietnamese account',    'Tourists: pay by card or cash'],                         de: ['Kein vietnamesisches Konto',       'Touristen: mit Karte oder bar zahlen'] },
];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: [
    ...BANK_STEPS_EN.map((text) => ({ '@type': 'HowToStep', name: 'Bank app', text })),
    ...MOMO_STEPS_EN.map((text) => ({ '@type': 'HowToStep', name: 'MoMo', text })),
  ],
};

export default function ScanVietQRCodePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-scan-vietqr" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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

function IconGrid({ items, de }: { items: { icon: string; en: string; de: string }[]; de: boolean }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((v) => (
        <div key={v.en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
          <span className="text-2xl flex-shrink-0">{v.icon}</span>
          <span className="text-sm text-slate-700">{de ? v.de : v.en}</span>
        </div>
      ))}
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
          { label: de ? 'VietQR-Code scannen' : 'Scan a VietQR Code' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Wie man einen VietQR-Code scannt' : 'How to Scan a VietQR Code'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Scannen, prüfen, überweisen — in Sekunden' : 'Scan, check, transfer — in seconds'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Compatibility */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Kompatibilitäts-Check' : 'Compatibility Check'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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

        {/* Bank app */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Schritt für Schritt: Banking-App' : 'Step-by-Step: Bank App'}</h2>
          <StepList steps={de ? BANK_STEPS_DE : BANK_STEPS_EN} />
          <p className="text-sm text-slate-500">
            {de ? 'Menünamen unterscheiden sich je nach Bank und App-Version.' : 'Menu names differ by bank and app version.'}
          </p>
        </section>

        {/* MoMo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Schritt für Schritt: MoMo' : 'Step-by-Step: MoMo'}</h2>
          <StepList steps={de ? MOMO_STEPS_DE : MOMO_STEPS_EN} />
          <p className="text-sm text-slate-500">
            {de
              ? 'ZaloPay funktioniert ähnlich. Beide Wallets brauchen ein verknüpftes vietnamesisches Bankkonto und eine Verifizierung.'
              : 'ZaloPay works similarly. Both wallets need a linked Vietnamese bank account and verification.'}
          </p>
        </section>

        {/* What prefills */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was die App vorausfüllt' : 'What Gets Prefilled'}</h2>
          <IconGrid items={PREFILLS} de={de} />
          <div className="rounded-xl p-4 text-sm" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#7f1d1d' }}>
            ℹ️ {de
              ? 'Prüfe vor dem Senden immer den Kontonamen. Eine Banküberweisung lässt sich in der Regel nicht zurückholen.'
              : 'Always check the account name before sending. A bank transfer usually can’t be pulled back.'}
          </div>
          <p className="text-sm">
            <Link href="/guides/vietnam/vietqr-explained" className="text-blue-700 font-medium hover:underline">
              {de ? 'Was im Code steckt: VietQR erklärt →' : 'What’s inside the code: VietQR Explained →'}
            </Link>
          </p>
        </section>

        {/* Spot */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'So erkennst du einen VietQR-Code' : 'How to Spot a VietQR Code'}</h2>
          <IconGrid items={SPOT} de={de} />
        </section>

        {/* Troubleshooting */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Fehlerbehebung' : 'Troubleshooting'}</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">Problem</th>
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
                ? 'Ein QR-Sticker, der über einen anderen geklebt wurde, ist ein Warnsignal — Betrüger leiten so Überweisungen auf ihr eigenes Konto um.'
                : 'A QR sticker pasted over another one is a red flag — scammers use it to redirect transfers to their own account.'}
            </p>
            <p>
              {de
                ? 'Prüfe immer den Kontonamen, bevor du bestätigst. Im Zweifel: nachfragen oder bar zahlen.'
                : 'Always check the account name before confirming. When in doubt: ask, or pay cash.'}
            </p>
          </div>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
            {de ? 'Selbst einen VietQR-Code erstellen' : 'Create your own VietQR code'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Für alle mit vietnamesischem Bankkonto — Akzente im Kontonamen werden automatisch entfernt.'
              : 'For anyone with a Vietnamese bank account — accents in the account name are removed automatically.'}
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
              icon="🌍"
              name={de ? 'Vietnam Reise-Zahlungsguide' : 'Vietnam Tourist Payment Guide'}
              url="/guides/vietnam/vietnam-tourist-payment-guide"
              description={de ? 'Der ehrliche Guide für Besucher' : 'The honest guide for visitors'}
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
