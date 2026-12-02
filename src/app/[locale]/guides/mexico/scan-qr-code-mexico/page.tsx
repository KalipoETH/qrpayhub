import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Scan a QR Code to Pay in Mexico 2026 – Step-by-Step';
const TITLE_DE = 'Wie man in Mexiko einen QR-Code zum Bezahlen scannt 2026 – Schritt für Schritt';
const DESC_EN =
  'How QR payments work in Mexico: scanning Mercado Pago QR, why CoDi is residents-only, and why a contactless card is the reliable fallback for tourists.';
const DESC_DE =
  'So funktionieren QR-Zahlungen in Mexiko: Mercado-Pago-QR scannen, warum CoDi nur für Einwohner ist und warum eine kontaktlose Karte der zuverlässige Plan B für Touristen ist.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['scan qr code mexico', 'mercado pago qr scan', 'codi qr scan', 'qr payment mexico tourist', 'pay by qr mexico'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico/scan-qr-code-mexico'),
    openGraph: buildOpenGraph(locale, '/guides/mexico/scan-qr-code-mexico', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const MP_STEPS_EN = [
  '📱 Open the Mercado Pago app',
  '📷 Tap "Scan QR" / "Pay"',
  '🔲 Point your camera at the Mercado Pago QR at the counter',
  '👤 Check the merchant name the app shows',
  '💲 Verify the amount in MXN (or enter it if the QR has none)',
  '💳 Choose your payment source and tap pay',
  '🔐 Authenticate — the merchant sees the payment instantly',
];
const MP_STEPS_DE = [
  '📱 Mercado-Pago-App öffnen',
  '📷 Auf "QR scannen" / "Bezahlen" tippen',
  '🔲 Kamera auf den Mercado-Pago-QR an der Kasse richten',
  '👤 Den angezeigten Händlernamen prüfen',
  '💲 Betrag in MXN prüfen (oder eingeben, falls der QR keinen enthält)',
  '💳 Zahlungsquelle wählen und auf Bezahlen tippen',
  '🔐 Authentifizieren — der Händler sieht die Zahlung sofort',
];

const CODI_STEPS_EN = [
  'Open your Mexican banking app',
  'Go to CoDi (often under "Pagar" / "Cobrar")',
  'Scan the CoDi QR',
  'Confirm the payment request — the amount is preset',
  'The money moves via SPEI in real time',
];
const CODI_STEPS_DE = [
  'Mexikanische Banking-App öffnen',
  'CoDi wählen (oft unter „Pagar“ / „Cobrar“)',
  'CoDi-QR scannen',
  'Zahlungsanforderung bestätigen — der Betrag ist vorgegeben',
  'Das Geld wird in Echtzeit über SPEI überwiesen',
];

const QR_TYPES = [
  { icon: '💙', en: ['Mercado Pago QR', 'Mercado Pago branding on the sticker or terminal — scan with the Mercado Pago app.'],        de: ['Mercado-Pago-QR', 'Mercado-Pago-Branding auf Aufkleber oder Terminal — mit der Mercado-Pago-App scannen.'] },
  { icon: '🏦', en: ['CoDi QR', 'CoDi logo; rare in everyday shops — only Mexican banking apps can pay it.'],                          de: ['CoDi-QR', 'CoDi-Logo; im Alltag selten — nur mexikanische Banking-Apps können ihn bezahlen.'] },
  { icon: '📝', en: ['Transfer-details QR', 'Shows plain text (CLABE, name, amount) — read it and transfer manually via SPEI.'],          de: ['Überweisungsdaten-QR', 'Zeigt einfachen Text (CLABE, Name, Betrag) — lesen und manuell per SPEI überweisen.'] },
  { icon: '💳', en: ['Not sure?', 'Ask for the card terminal — a contactless card almost always works.'],                              de: ['Unsicher?', 'Nach dem Kartenterminal fragen — eine kontaktlose Karte funktioniert fast immer.'] },
];

const PROBLEMS = [
  { en: ["App won't scan",                  'Clean the lens, improve the lighting'],         de: ['App scannt nicht',                     'Linse reinigen, für besseres Licht sorgen'] },
  { en: ['"Payment method not accepted"',   'Use a contactless card'],                       de: ['„Zahlungsmethode nicht akzeptiert“',    'Kontaktlose Karte nutzen'] },
  { en: ['Foreign card rejected in app',    'Acceptance varies — pay by card or cash'],      de: ['Ausländische Karte in App abgelehnt',  'Akzeptanz variiert — per Karte oder bar zahlen'] },
  { en: ['Amount wrong',                    'Verify before confirming'],                     de: ['Betrag falsch',                        'Vor dem Bestätigen prüfen'] },
  { en: ['No QR at all',                    'Most places take cards; otherwise cash'],       de: ['Gar kein QR',                          'Die meisten nehmen Karten; sonst bar'] },
];

const ALL_STEPS = [...MP_STEPS_EN, ...CODI_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function ScanQrCodeMexicoPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-scan-mexico" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#006847' }}>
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
          { label: de ? 'Mexiko' : 'Mexico', href: '/guides/mexico' },
          { label: de ? 'QR-Code scannen' : 'Scan a QR Code' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Wie man in Mexiko einen QR-Code zum Bezahlen scannt' : 'How to Scan a QR Code to Pay in Mexico'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Mercado Pago, CoDi und was für Touristen wirklich funktioniert' : 'Mercado Pago, CoDi, and what actually works for tourists'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Reality check */}
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
          <p className="font-bold text-amber-800 text-lg">⚠️ Reality Check</p>
          <p className="text-sm text-amber-800 leading-relaxed">
            {de
              ? 'Mexiko hat kein großes QR-Netzwerk für Touristen wie Asien. Es gibt zwei QR-Optionen: Mercado Pago (für Touristen nutzbar, Voraussetzungen variieren) und CoDi (nur für Einwohner, über die Banking-App). Eine kontaktlose Karte ist fast überall der zuverlässige Plan B.'
              : 'Mexico has no big tourist QR network like Asia. There are two QR options: Mercado Pago (tourist-usable, eligibility varies) and CoDi (residents only, via a bank app). A contactless card is the reliable fallback almost everywhere.'}
          </p>
        </section>

        {/* Compatibility */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was funktioniert für wen?' : 'Compatibility Check'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: '✅', t: de ? 'Touristen' : 'Tourists',      d: de ? 'Mercado Pago (ausländische Karte, Voraussetzungen variieren)' : 'Mercado Pago (foreign card, eligibility varies)' },
              { icon: '🏦', t: de ? 'Einwohner' : 'Residents',     d: de ? 'CoDi über mexikanische Banking-App' : 'CoDi via a Mexican bank app' },
              { icon: '💳', t: de ? 'Alle' : 'Everyone',          d: de ? 'Kontaktlose Karte — der zuverlässige Plan B' : 'Contactless card — the reliable fallback' },
            ].map((c) => (
              <div key={c.t} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-sm space-y-1">
                <p className="font-semibold text-slate-800">{c.icon} {c.t}</p>
                <p className="text-slate-600">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mercado Pago */}
        <section className="space-y-4" id="mercado-pago">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Schritt für Schritt: Mercado-Pago-QR (Touristen)' : 'Step-by-Step: Mercado Pago QR (Tourists)'}</h2>
          <StepList steps={de ? MP_STEPS_DE : MP_STEPS_EN} />
          <p className="text-sm">
            <Link href="/guides/mexico/mercado-pago-for-tourists" className="text-blue-700 font-medium hover:underline">
              {de ? 'Mercado Pago als Tourist einrichten →' : 'Set up Mercado Pago as a tourist →'}
            </Link>
          </p>
        </section>

        {/* CoDi */}
        <section className="space-y-4" id="codi">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Schritt für Schritt: CoDi (Einwohner)' : 'Step-by-Step: CoDi (Residents)'}</h2>
          <StepList steps={de ? CODI_STEPS_DE : CODI_STEPS_EN} />
          <p className="text-sm text-slate-500">
            {de
              ? 'Offizielle CoDi-Codes gibt es nur in mexikanischen Banking-Apps — Touristen können sie weder bezahlen noch erstellen.'
              : "Official CoDi codes live in Mexican banking apps only — tourists can't pay them or create them."}{' '}
            <Link href="/guides/mexico/codi-explained" className="text-blue-700 font-medium hover:underline">
              {de ? 'CoDi erklärt →' : 'CoDi explained →'}
            </Link>
          </p>
        </section>

        {/* SPEI / CLABE note */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Hinweis zu SPEI-/CLABE-Überweisungs-QRs' : 'A Note on SPEI / CLABE Transfer QRs'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Manche Leute teilen einen QR-Code, der einfach Überweisungsdaten enthält — CLABE, Name, Betrag, Verwendungszweck. Der Zahler scannt ihn, liest die Daten und führt dann manuell eine SPEI-Überweisung in seiner Banking-App aus. Das ist kein Auto-Pay-Code: Es wird nichts automatisch bezahlt. Genau das erzeugt unser SPEI-/CLABE-Überweisungs-QR-Tool.'
              : "Some people share a QR code that simply contains bank transfer details — CLABE, name, amount, concept. The payer scans it, reads the details, then makes a SPEI transfer manually in their banking app. It's not an auto-pay code: nothing is paid automatically. This is exactly what our SPEI / CLABE transfer QR tool produces."}
          </p>
          <p className="text-sm">
            <Link href="/codi/generator" className="text-blue-700 font-medium hover:underline">
              {de ? 'SPEI-/CLABE-Überweisungs-QR (kein offizieller CoDi-Code) →' : 'SPEI / CLABE transfer QR (not an official CoDi code) →'}
            </Link>
          </p>
        </section>

        {/* Identify */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Den QR-Typ erkennen' : 'Identify the QR Type'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {QR_TYPES.map((q) => {
              const [title, text] = de ? q.de : q.en;
              return (
                <div key={title} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-sm space-y-1">
                  <p className="font-semibold text-slate-800">{q.icon} {title}</p>
                  <p className="text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Probleme lösen' : 'Troubleshooting'}</h2>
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

        {/* Fraud */}
        <section className="bg-red-50 border border-red-200 rounded-2xl p-6 space-y-2">
          <p className="font-bold text-red-800 text-lg">🚨 {de ? 'Betrugswarnung' : 'Fraud Warning'}</p>
          <p className="text-sm text-red-800 leading-relaxed">
            {de
              ? 'Ein QR-Aufkleber, der über einen anderen geklebt wurde, ist ein Warnsignal — wie in anderen Ländern auch. Prüfe vor dem Bestätigen immer Händlername und Betrag in der App und frag im Zweifel nach dem Kartenterminal.'
              : "A QR sticker pasted over another is a red flag — same caution as in other countries. Always check the merchant name and amount in the app before confirming, and if in doubt ask for the card terminal."}
          </p>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <p className="font-semibold text-lg" style={{ color: '#14532d' }}>
            {de ? 'Alle Zahlungsmethoden in Mexiko' : 'Every way to pay in Mexico'}
          </p>
          <Link
            href="/guides/mexico/how-to-pay-in-mexico"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#006847' }}
          >
            {de ? 'Wie man in Mexiko bezahlt →' : 'How to pay in Mexico →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Mexiko' : 'Related in Mexico'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="💙"
              name={de ? 'Mercado Pago für Touristen' : 'Mercado Pago for Tourists'}
              url="/guides/mexico/mercado-pago-for-tourists"
              description={de ? 'Einrichtung und Nutzung' : 'Setup and how to use'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📱"
              name={de ? 'CoDi erklärt' : 'CoDi Explained'}
              url="/guides/mexico/codi-explained"
              description={de ? 'Mexikos offizielles QR-System' : "Mexico's official QR system"}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇲🇽"
              name={de ? 'Mexiko Hub' : 'Mexico Hub'}
              url="/guides/mexico"
              description={de ? 'Alles über Bezahlen in Mexiko' : 'Everything about paying in Mexico'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
