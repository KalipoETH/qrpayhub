import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'How to Pay in Mexico 2026 – Cards, Mercado Pago, CoDi & Cash';
const TITLE_DE = 'Wie man in Mexiko bezahlt 2026 – Karten, Mercado Pago, CoDi & Bargeld';
const DESC_EN =
  'A practical step-by-step guide to paying in Mexico: contactless cards, Mercado Pago QR, CoDi for residents, and when you still need cash.';
const DESC_DE =
  'Eine praktische Schritt-für-Schritt-Anleitung zum Bezahlen in Mexiko: kontaktlose Karten, Mercado Pago QR, CoDi für Einwohner und wann du noch Bargeld brauchst.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['how to pay in mexico', 'mexico card payment', 'mercado pago qr', 'codi how to', 'mexico cash or card', 'decline dcc mexico'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico/how-to-pay-in-mexico'),
    openGraph: buildOpenGraph(locale, '/guides/mexico/how-to-pay-in-mexico', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CARD_STEPS_EN = [
  '💳 Tap your contactless card or phone (or insert the chip) on the terminal',
  '💱 If the terminal offers your home currency, choose MXN — decline Dynamic Currency Conversion (DCC)',
  '🗣️ If asked "¿crédito o débito?", say which type of card you have',
  '🔐 Enter your PIN or sign if requested',
  '🧾 Take the receipt — done!',
];
const CARD_STEPS_DE = [
  '💳 Kontaktlose Karte oder Handy ans Terminal halten (oder den Chip einstecken)',
  '💱 Bietet das Terminal deine Heimatwährung an, MXN wählen — Dynamic Currency Conversion (DCC) ablehnen',
  '🗣️ Bei "¿crédito o débito?" sagen, welche Kartenart du hast',
  '🔐 PIN eingeben oder unterschreiben, falls verlangt',
  '🧾 Beleg nehmen — fertig!',
];

const MP_STEPS_EN = [
  '📱 Open the Mercado Pago app',
  '📷 Tap "Scan QR" / "Pay"',
  '🔲 Point your camera at the Mercado Pago QR code at the counter',
  '👤 Check the merchant name and confirm the amount in MXN',
  '💳 Choose your payment source (balance or a saved card)',
  '🔐 Authenticate and confirm — the merchant sees the payment instantly',
];
const MP_STEPS_DE = [
  '📱 Mercado-Pago-App öffnen',
  '📷 Auf "QR scannen" / "Bezahlen" tippen',
  '🔲 Kamera auf den Mercado-Pago-QR-Code an der Kasse richten',
  '👤 Händlername prüfen und Betrag in MXN bestätigen',
  '💳 Zahlungsquelle wählen (Guthaben oder gespeicherte Karte)',
  '🔐 Authentifizieren und bestätigen — der Händler sieht die Zahlung sofort',
];

const CODI_STEPS_EN = [
  'Open your Mexican banking app (BBVA, Santander, Banorte, …) and go to CoDi',
  'Scan the CoDi QR code — it always contains the amount',
  'Confirm the payment request',
  'The money moves instantly via SPEI',
];
const CODI_STEPS_DE = [
  'Mexikanische Banking-App öffnen (BBVA, Santander, Banorte, …) und CoDi wählen',
  'CoDi-QR-Code scannen — er enthält immer den Betrag',
  'Zahlungsaufforderung bestätigen',
  'Das Geld wird sofort über SPEI überwiesen',
];

const CASH_PLACES = [
  { icon: '🌮', en: 'Street food and taco stands',          de: 'Streetfood und Taco-Stände' },
  { icon: '🧺', en: 'Markets (mercados, tianguis)',         de: 'Märkte (Mercados, Tianguis)' },
  { icon: '🛺', en: 'Small vendors, colectivos and taxis',  de: 'Kleine Händler, Colectivos und Taxis' },
  { icon: '🙏', en: 'Tips (propina) and small services',    de: 'Trinkgeld (Propina) und kleine Dienstleistungen' },
];

const WHICH_METHOD = [
  { en: ['Restaurant / shop / hotel',   'Contactless card'],   de: ['Restaurant / Geschäft / Hotel',     'Kontaktlose Karte'] },
  { en: ['Street tacos / market',       'Cash'],               de: ['Taco-Stand / Markt',                'Bargeld'] },
  { en: ['Uber / DiDi',                 'App (card)'],         de: ['Uber / DiDi',                       'App (Karte)'] },
  { en: ['Online / some shops',         'Mercado Pago'],       de: ['Online / manche Geschäfte',         'Mercado Pago'] },
  { en: ['Resident paying resident',    'CoDi / DiMo'],        de: ['Einwohner zahlt an Einwohner',      'CoDi / DiMo'] },
];

const PROBLEMS = [
  { en: ['Terminal charges in my currency', 'Decline DCC and choose MXN'],                    de: ['Terminal rechnet in meiner Währung ab', 'DCC ablehnen und MXN wählen'] },
  { en: ['Card declined',                   'Enable international use / contactless in your bank app'], de: ['Karte abgelehnt',               'Auslandseinsatz / Kontaktlos in der Banking-App freischalten'] },
  { en: ['No card accepted',                'Pay cash (keep pesos handy)'],                   de: ['Keine Kartenzahlung möglich',           'Bar bezahlen (Pesos griffbereit halten)'] },
  { en: ['"CoDi only"',                     'Rare — a card or cash works elsewhere'],         de: ['"Nur CoDi"',                            'Selten — anderswo funktionieren Karte oder Bargeld'] },
];

const ALL_STEPS = [...CARD_STEPS_EN, ...MP_STEPS_EN, ...CODI_STEPS_EN];

const JSON_LD_HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: TITLE_EN,
  description: DESC_EN,
  step: ALL_STEPS.map((text) => ({ '@type': 'HowToStep', text })),
};

export default function HowToPayInMexicoPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-howto-mexico" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_HOWTO) }} />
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
            style={{ backgroundColor: '#006847' }}
          >
            {i + 1}
          </div>
          <p className="text-sm text-slate-700 pt-1">{text}</p>
        </li>
      ))}
    </ol>
  );
}

function TwoColTable({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-left">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map(([a, b]) => (
            <tr key={a} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-semibold text-slate-700">{a}</td>
              <td className="px-4 py-3 text-slate-600">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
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
          { label: de ? 'Mexiko' : 'Mexico', href: '/guides/mexico' },
          { label: de ? 'Wie man in Mexiko bezahlt' : 'How to Pay in Mexico' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Wie man in Mexiko bezahlt' : 'How to Pay in Mexico'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Die praktische Reihenfolge dessen, was wirklich funktioniert' : 'The practical order of what actually works'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Honest Hierarchy */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Die ehrliche Rangfolge' : 'The Honest Hierarchy'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Für Touristen gilt: Karte zuerst, Mercado Pago als Zweites, Bargeld immer in der Tasche — und CoDi nur, wenn du in Mexiko wohnst. Mexiko ist ein Kartenland; QR-Zahlungen spielen eine kleinere Rolle als in Asien oder Brasilien.'
              : "For tourists: card first, Mercado Pago second, cash always in your pocket — and CoDi only if you're a resident. Mexico is a card country; QR payments play a smaller role than in Asia or Brazil."}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: '💳', label: de ? '1. Karte' : '1. Card' },
              { icon: '📱', label: '2. Mercado Pago' },
              { icon: '💵', label: de ? '3. Bargeld' : '3. Cash' },
              { icon: '🏦', label: de ? '4. CoDi (Einwohner)' : '4. CoDi (residents)' },
            ].map(({ icon, label }) => (
              <div key={label} className="bg-white border border-slate-100 rounded-xl p-4 text-center shadow-sm">
                <div className="text-2xl">{icon}</div>
                <div className="text-sm font-semibold text-slate-800 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Method 1 */}
        <section className="space-y-4 scroll-mt-20" id="card">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Methode 1: Mit kontaktloser Karte bezahlen' : 'Method 1: Pay by Contactless Card'}
          </h2>
          <StepList steps={de ? CARD_STEPS_DE : CARD_STEPS_EN} />
          <div className="rounded-xl p-4 text-sm" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#14532d' }}>
            💡 {de
              ? 'Sag dem Personal "crédito" oder "débito" und bezahle immer in Pesos. Bei Restaurants wird das Terminal oft an den Tisch gebracht — so bleibt die Karte in deiner Sicht.'
              : 'Tell staff "crédito" or "débito" and always pay in pesos. In restaurants the terminal is often brought to your table — so your card stays in sight.'}
          </div>
        </section>

        {/* Method 2 */}
        <section className="space-y-4 scroll-mt-20" id="mercado-pago">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Methode 2: Mit Mercado Pago QR bezahlen' : 'Method 2: Pay with Mercado Pago QR'}
          </h2>
          <StepList steps={de ? MP_STEPS_DE : MP_STEPS_EN} />
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Ausländische Karten in Mercado Pago: Registrierung und Hinterlegen einer internationalen Karte sind möglich, die Akzeptanz variiert aber je nach Karte und Händler. Prüfe die aktuellen Voraussetzungen vor der Reise — eine Karte direkt am Terminal ist der zuverlässige Plan B.'
              : 'Foreign cards in Mercado Pago: you can register and add an international card, but acceptance varies by card and merchant. Check the current eligibility before your trip — paying by card directly at the terminal is the reliable fallback.'}
          </div>
        </section>

        {/* Method 3 */}
        <section className="space-y-4 scroll-mt-20" id="codi">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Methode 3: CoDi (für Einwohner)' : 'Method 3: CoDi (Residents)'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'CoDi ist Banxicos offizielles QR-System und läuft über SPEI. Es funktioniert nur mit einem mexikanischen Bankkonto — für Touristen ist es daher nicht relevant. Für Einwohner sieht es so aus:'
              : "CoDi is Banxico's official QR system and runs over SPEI. It only works with a Mexican bank account — so it isn't relevant for tourists. For residents it works like this:"}
          </p>
          <StepList steps={de ? CODI_STEPS_DE : CODI_STEPS_EN} />
          <p className="text-sm">
            <Link href="/codi" className="text-blue-700 font-medium hover:underline">
              {de ? 'Mehr über den CoDi-Standard →' : 'More about the CoDi standard →'}
            </Link>
          </p>
        </section>

        {/* Method 4 */}
        <section className="space-y-4 scroll-mt-20" id="cash">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Methode 4: Bargeld' : 'Method 4: Cash'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Bargeld ist in Mexiko nach wie vor König, sobald es klein und informell wird. Hier brauchst du Pesos:'
              : 'Cash is still king in Mexico once things get small and informal. This is where you need pesos:'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CASH_PLACES.map(({ icon, en, de: deText }) => (
              <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{icon}</span>
                <span className="text-sm text-slate-700">{de ? deText : en}</span>
              </div>
            ))}
          </div>
        </section>

        {/* When to use which */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Wann was nutzen?' : 'When to Use Which'}
          </h2>
          <TwoColTable
            head={de ? ['Situation', 'Beste Methode'] : ['Situation', 'Best method']}
            rows={WHICH_METHOD.map((r) => (de ? r.de : r.en) as [string, string])}
          />
        </section>

        {/* Common Problems */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Häufige Probleme' : 'Common Problems'}
          </h2>
          <TwoColTable
            head={de ? ['Problem', 'Lösung'] : ['Problem', 'Solution']}
            rows={PROBLEMS.map((r) => (de ? r.de : r.en) as [string, string])}
          />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <p className="font-semibold text-lg" style={{ color: '#14532d' }}>
            {de ? 'Mexikanisches Konto oder Händler in Mexiko?' : 'Mexican account holder or merchant?'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Teile deine Überweisungsdaten als QR — der Zahler liest sie und überweist manuell per SPEI. Kein offizieller CoDi-Code.'
              : 'Share your transfer details as a QR — the payer reads them and transfers manually via SPEI. Not an official CoDi code.'}
          </p>
          <Link
            href="/codi/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#006847' }}
          >
            {de ? 'SPEI-/CLABE-Überweisungs-QR erstellen →' : 'Create SPEI / CLABE Transfer QR →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Mexiko' : 'Related in Mexico'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="🌍"
              name={de ? 'Mexiko Reise-Zahlungsguide' : 'Mexico Tourist Payment Guide'}
              url="/guides/mexico/mexico-tourist-payment-guide"
              description={de ? 'Der ehrliche Guide für Besucher' : 'The honest guide for visitors'}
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
            <RelatedToolCard
              icon="❓"
              name="CoDi FAQ"
              url="/codi/faq"
              description={de ? 'Häufige Fragen zu CoDi' : 'Common questions about CoDi'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
