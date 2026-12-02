import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Use VietQR in Vietnam 2026 – Complete Step-by-Step Guide';
const TITLE_DE = 'Wie man VietQR in Vietnam benutzt 2026 – Schritt-für-Schritt-Anleitung';
const DESC_EN =
  'Step-by-step guide to VietQR: scan to transfer, generate your own bank QR, and how Vietnamese banking apps and MoMo use the VietQR standard.';
const DESC_DE =
  'Schritt-für-Schritt-Anleitung zu VietQR: scannen und überweisen, eigenen Bank-QR erstellen und wie vietnamesische Banking-Apps und MoMo den VietQR-Standard nutzen.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['how to use vietqr', 'vietqr scan to pay', 'vietqr transfer', 'create vietqr code', 'vietqr momo', 'vietqr account name'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam/how-to-use-vietqr'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam/how-to-use-vietqr', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const SCAN_STEPS_EN = [
  '📱 Open your Vietnamese bank app — or MoMo / ZaloPay',
  '📷 Tap "Scan QR" / "QR Pay"',
  '🔲 Point your camera at the VietQR code',
  '🏦 The recipient bank and account number prefill automatically',
  '💲 Enter or confirm the amount and description',
  '🔐 Confirm with your PIN, biometrics or OTP',
  '✅ Transfer sent!',
];
const SCAN_STEPS_DE = [
  '📱 Vietnamesische Banking-App öffnen — oder MoMo / ZaloPay',
  '📷 Auf „Scan QR“ / „QR Pay“ tippen',
  '🔲 Kamera auf den VietQR-Code richten',
  '🏦 Bank und Kontonummer des Empfängers werden automatisch ausgefüllt',
  '💲 Betrag und Verwendungszweck eingeben bzw. bestätigen',
  '🔐 Mit PIN, Biometrie oder Einmalcode bestätigen',
  '✅ Überweisung gesendet!',
];

const RECEIVE_STEPS_EN = [
  'Pick your bank (each bank has a six-digit NAPAS BIN)',
  'Enter your account number and the account holder name',
  'Optionally add a fixed amount (whole đồng) and a note',
  'Show the QR on your phone — or print it for your counter',
  '✅ The payer scans it and the transfer lands in your account',
];
const RECEIVE_STEPS_DE = [
  'Deine Bank wählen (jede Bank hat eine sechsstellige NAPAS-BIN)',
  'Kontonummer und Namen des Kontoinhabers eingeben',
  'Optional einen festen Betrag (ganze Đồng) und eine Notiz hinzufügen',
  'QR auf dem Handy zeigen — oder für die Kasse ausdrucken',
  '✅ Der Zahler scannt ihn und die Überweisung landet auf deinem Konto',
];

const PROBLEMS = [
  { en: ['Wrong bank prefilled',        'Check the bank BIN and regenerate the code'],          de: ['Falsche Bank vorausgefüllt',      'Bank-BIN prüfen und Code neu erstellen'] },
  { en: ['Name mismatch',               'Verify the recipient before sending'],                 de: ['Name stimmt nicht',               'Empfänger vor dem Senden prüfen'] },
  { en: ["QR won't scan",               'Clean the lens, improve the lighting'],                de: ['QR lässt sich nicht scannen',     'Linse reinigen, für besseres Licht sorgen'] },
  { en: ['No Vietnamese bank account',  'Tourists: use cards and cash'],                        de: ['Kein vietnamesisches Bankkonto',  'Touristen: Karte und Bargeld nutzen'] },
  { en: ['Transfer limit reached',      'Check your daily limit in the bank app'],              de: ['Überweisungslimit erreicht',      'Tageslimit in der Banking-App prüfen'] },
];

const ALL_STEPS = [...SCAN_STEPS_EN, ...RECEIVE_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function HowToUseVietQRPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-vietqr" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const de = locale === 'de';
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Vietnam', href: '/guides/vietnam' },
          { label: de ? 'Wie man VietQR benutzt' : 'How to Use VietQR' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Wie man VietQR in Vietnam benutzt' : 'How to Use VietQR in Vietnam'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Vietnams QR für Banküberweisungen — Schritt für Schritt erklärt' : "Vietnam's bank-transfer QR — explained step by step"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is VietQR */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was ist VietQR?' : 'What is VietQR?'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de ? (
              <>
                <strong>VietQR</strong> ist der nationale QR-Standard von <strong>NAPAS</strong>, dem nationalen
                Zahlungsnetz Vietnams. Ein VietQR-Code enthält die <strong>BIN</strong> der Empfängerbank, die{' '}
                <strong>Kontonummer</strong> und optional Betrag und Verwendungszweck. Scannt man ihn mit einer
                Banking-App, wird eine Überweisung vorausgefüllt — man muss nichts abtippen. Weil er auf dem
                Bankkonto basiert, ist VietQR bankübergreifend: Ein Code funktioniert mit praktisch jeder
                vietnamesischen Banking-App.
              </>
            ) : (
              <>
                <strong>VietQR</strong> is the national QR standard of <strong>NAPAS</strong>, Vietnam&apos;s
                national payment network. A VietQR code contains the recipient bank&apos;s <strong>BIN</strong>,
                the <strong>account number</strong> and, optionally, an amount and description. Scanning it with a
                banking app prefills a transfer — nothing to type. Because it&apos;s based on the bank account,
                VietQR works across banks: one code works with practically every Vietnamese banking app.
              </>
            )}
          </p>
          <p className="text-sm">
            <Link href="/vietqr" className="text-blue-700 font-medium hover:underline">
              {de ? 'Mehr über den VietQR-Standard →' : 'More about the VietQR standard →'}
            </Link>
          </p>
        </section>

        {/* Method 1 */}
        <section className="space-y-4 scroll-mt-20" id="scan">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Methode 1: VietQR-Code scannen und bezahlen' : 'Method 1: Scan a VietQR Code to Pay'}</h2>
          <StepList steps={de ? SCAN_STEPS_DE : SCAN_STEPS_EN} />
          <p className="text-sm text-slate-500">
            {de
              ? 'Prüfe vor dem Bestätigen immer den Empfängernamen, den die App anzeigt.'
              : 'Always check the recipient name the app shows before confirming.'}
          </p>
        </section>

        {/* Method 2 */}
        <section className="space-y-4 scroll-mt-20" id="receive">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Methode 2: Eigenen VietQR erstellen (zum Empfangen)' : 'Method 2: Generate Your Own VietQR (to Receive)'}</h2>
          <StepList steps={de ? RECEIVE_STEPS_DE : RECEIVE_STEPS_EN} />
          <div className="rounded-xl p-4 text-sm" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#7f1d1d' }}>
            ℹ️ {de
              ? 'Dafür brauchst du ein vietnamesisches Bankkonto. Selbst erstellte VietQR-Codes sind in Vietnam ganz normal — die meisten Banking-Apps zeigen dir deinen Code auch direkt an.'
              : 'You need a Vietnamese bank account for this. Self-generated VietQR codes are completely normal in Vietnam — most banking apps also show you your code directly.'}
          </div>
        </section>

        {/* Method 3 */}
        <section className="space-y-3 scroll-mt-20" id="wallets">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Methode 3: Mit MoMo / ZaloPay bezahlen' : 'Method 3: Pay via MoMo / ZaloPay'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Die E-Wallets MoMo und ZaloPay können ebenfalls VietQR-Codes scannen und eine Überweisung an das Bankkonto des Empfängers auslösen. Daneben haben sie eigene QR-Codes für Zahlungen zwischen Wallet-Nutzern und bei Partnerhändlern. Beide setzen eine Verknüpfung mit einem vietnamesischen Bankkonto und eine Identitätsprüfung voraus — für Touristen ist das im Allgemeinen nicht verfügbar; prüfe die aktuellen Voraussetzungen in der App.'
              : "The e-wallets MoMo and ZaloPay can also scan VietQR codes and trigger a transfer to the recipient's bank account. They also have their own QR codes for wallet-to-wallet payments and at partner merchants. Both require a link to a Vietnamese bank account and identity verification — generally not available to tourists; check current eligibility in the app."}
          </p>
        </section>

        {/* Account name rule */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Die Regel für den Kontonamen' : 'The VietQR Account Name Rule'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Vietnamesische Banken führen den Kontonamen in GROSSBUCHSTABEN ohne diakritische Zeichen — aus „Nguyễn Văn A“ wird NGUYEN VAN A. Der Grund ist Kompatibilität: Bankensysteme und der QR-Payload arbeiten zuverlässig mit einfachem ASCII, während Zeichen wie ễ oder ă je nach System falsch dargestellt werden oder Längenprüfungen stören können.'
              : 'Vietnamese banks store account names in UPPERCASE without diacritics — “Nguyễn Văn A” becomes NGUYEN VAN A. The reason is compatibility: banking systems and the QR payload work reliably with plain ASCII, while characters like ễ or ă can display incorrectly or break length checks depending on the system.'}
          </p>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            💡 {de
              ? 'Unser Generator entfernt vietnamesische Akzente automatisch und wandelt in Großbuchstaben um — aus „Lê Quốc Đạt“ wird LE QUOC DAT. Gib den Namen trotzdem so ein, wie er bei deiner Bank geführt wird, damit der angezeigte Name zum Konto passt.'
              : 'Our generator strips Vietnamese accents and uppercases automatically — “Lê Quốc Đạt” becomes LE QUOC DAT. Still enter the name as your bank holds it, so the name shown to the payer matches the account.'}
          </div>
        </section>

        {/* Tourist note */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'VietQR für Touristen — die ehrliche Antwort' : 'VietQR for Tourists — the Honest Bit'}</h2>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800 leading-relaxed">
            ⚠️ {de
              ? 'Zum Scannen und Bezahlen brauchst du eine vietnamesische Banking-App, zum Empfangen ein vietnamesisches Konto. Kurzzeit-Touristen haben beides normalerweise nicht. Ausländische QR-Apps funktionieren — wenn überhaupt — nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B, und für Streetfood brauchst du Bargeld.'
              : "To scan and pay you need a Vietnamese banking app; to receive, a Vietnamese account. Short-term tourists usually have neither. Foreign QR apps work — if at all — only at participating merchants; a card is the reliable fallback, and you'll need cash for street food."}
          </div>
          <p className="text-sm">
            <Link href="/guides/vietnam/vietnam-tourist-payment-guide" className="text-blue-700 font-medium hover:underline">
              {de ? 'Was für Touristen funktioniert →' : 'What works for tourists →'}
            </Link>
          </p>
        </section>

        {/* Problems */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Häufige VietQR-Probleme' : 'Common VietQR Problems'}</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Problem' : 'Problem'}</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Lösung' : 'Solution'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PROBLEMS.map((r) => {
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

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
            {de ? 'Eigenen VietQR-Code erstellen' : 'Create your own VietQR code'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Bank wählen, Kontonummer und Namen eingeben, optional Betrag und Notiz — direkt im Browser.'
              : 'Pick your bank, enter account number and name, optionally an amount and note — right in your browser.'}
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
              icon="🌍"
              name={de ? 'Vietnam Reise-Zahlungsguide' : 'Vietnam Tourist Payment Guide'}
              url="/guides/vietnam/vietnam-tourist-payment-guide"
              description={de ? 'Der ehrliche Guide für Besucher' : 'The honest guide for visitors'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📱"
              name={de ? 'VietQR erklärt' : 'VietQR Explained'}
              url="/guides/vietnam/vietqr-explained"
              description={de ? 'Wie der NAPAS-QR-Standard funktioniert' : 'How the NAPAS QR standard works'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇻🇳"
              name={de ? 'Vietnam Hub' : 'Vietnam Hub'}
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
