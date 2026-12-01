import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Cashless Travel in Singapore 2026 – Complete Payment Guide';
const TITLE_DE = 'Bargeldlos reisen in Singapur 2026 – Der komplette Zahlungsguide';
const DESC_EN =
  'Singapore is nearly 100% cashless. Cards, SGQR, GrabPay and contactless MRT travel for tourists. The complete cash-free guide for visitors.';
const DESC_DE =
  'Singapur ist fast vollständig bargeldlos. Karten, SGQR, GrabPay und kontaktlos MRT fahren als Tourist. Der komplette Guide für bargeldloses Reisen.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['cashless singapore', 'singapore cashless travel', 'do i need cash in singapore', 'simplygo tourist', 'grabpay tourist', 'singapore payment guide'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/singapore/cashless-travel-singapore'),
    openGraph: buildOpenGraph(locale, '/guides/singapore/cashless-travel-singapore', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CASHLESS_METERS = (locale: 'en' | 'de') => [
  { area: locale === 'de' ? 'Downtown / Orchard' : 'Downtown / Orchard',               pct: 95 },
  { area: locale === 'de' ? 'Hawker Centres' : 'Hawker centres',                       pct: 85 },
  { area: locale === 'de' ? 'Malls & Restaurants' : 'Malls & restaurants',             pct: 98 },
  { area: locale === 'de' ? 'Taxis / Grab' : 'Taxis / Grab',                           pct: 95 },
  { area: locale === 'de' ? 'MRT & Busse (kontaktlos)' : 'MRT & buses (contactless)',  pct: 100 },
  { area: locale === 'de' ? 'Wet Markets (Frischmärkte)' : 'Wet markets',              pct: 60 },
];

const PAYMENT_METHODS = (locale: 'en' | 'de') => [
  {
    rank: '🥇', name: locale === 'de' ? 'Kontaktlose Karte (Visa/Mastercard)' : 'Contactless card (Visa/Mastercard)',
    stars: 5,
    points: [locale === 'de' ? 'Funktioniert überall — auch in MRT und Bussen' : 'Works everywhere — including MRT and buses'],
  },
  {
    rank: '🥈', name: locale === 'de' ? 'Heimische Banking-App per SGQR (ASEAN-Touristen)' : 'Home banking app via SGQR (ASEAN tourists)',
    stars: 5,
    points: [
      locale === 'de' ? 'Malaysia, Thailand, Indonesien, Indien — bei teilnehmenden Händlern' : 'Malaysia, Thailand, Indonesia, India — at participating merchants',
      locale === 'de' ? 'Automatische Währungsumrechnung' : 'Automatic currency conversion',
    ],
  },
  {
    rank: '🥉', name: locale === 'de' ? 'GrabPay (mit ausländischer Karte aufladen)' : 'GrabPay (top up with foreign card)',
    stars: 4,
    points: [locale === 'de' ? 'Fahrten, Essen und SGQR-Zahlungen' : 'Rides, food and SGQR payments'],
  },
  {
    rank: '💳', name: 'Wise / Revolut',
    stars: 4,
    points: [locale === 'de' ? 'Sehr gute Wechselkurse, kontaktlos nutzbar' : 'Great exchange rates, works contactless'],
  },
  {
    rank: '💵', name: locale === 'de' ? 'Bargeld (SGD)' : 'Cash (SGD)',
    stars: 2,
    points: [locale === 'de' ? 'Selten nötig — nur für ältere Stände und Märkte' : 'Rarely needed — only for older stalls and markets'],
  },
];

const APPS = (locale: 'en' | 'de') => [
  { name: 'Grab',                                                   desc: locale === 'de' ? 'Fahrten, Essen, Bezahlen' : 'Rides, food, pay' },
  { name: locale === 'de' ? 'Heimische Banking-App' : 'Home banking app', desc: locale === 'de' ? 'ASEAN-Besucher, für SGQR' : 'ASEAN visitors, for SGQR' },
  { name: 'Wise / Revolut',                                         desc: locale === 'de' ? 'Kartenverwaltung' : 'Card management' },
  { name: 'Google Maps',                                            desc: locale === 'de' ? 'Navigation' : 'Navigation' },
  { name: 'SimplyGo',                                               desc: locale === 'de' ? 'Optional — Fahrpreise prüfen' : 'Optional — check MRT fares' },
];

const AREAS = (locale: 'en' | 'de') => [
  {
    name: 'Marina Bay / Orchard',
    items: locale === 'de'
      ? ['Vollständig bargeldlos', 'Alle Karten akzeptiert', 'SGQR in Cafés und Food Courts']
      : ['Fully cashless', 'All cards accepted', 'SGQR in cafes and food courts'],
  },
  {
    name: locale === 'de' ? 'Hawker Centres (Maxwell, Lau Pa Sat, Chinatown Complex)' : 'Hawker centres (Maxwell, Lau Pa Sat, Chinatown Complex)',
    items: locale === 'de'
      ? ['Die meisten Stände: SGQR + Karte', 'Einige Stände nur Bargeld', 'Kleine Scheine mitnehmen']
      : ['Most stalls: SGQR + card', 'A few stalls are cash-only', 'Bring small notes'],
  },
  {
    name: 'Sentosa',
    items: locale === 'de'
      ? ['Karten + QR überall', 'Attraktionen: online oder per Karte', 'Strandbars: Karte']
      : ['Cards + QR everywhere', 'Attractions: online or by card', 'Beach bars: card'],
  },
  {
    name: locale === 'de' ? 'Little India / Geylang' : 'Little India / Geylang',
    items: locale === 'de'
      ? ['Stärker bargeldorientiert', 'QR-Akzeptanz wächst', 'Kleine Läden: Bargeld bereithalten']
      : ['More cash-oriented', 'QR acceptance growing', 'Small shops: keep cash handy'],
  },
  {
    name: locale === 'de' ? 'Wet Markets' : 'Wet markets',
    items: locale === 'de'
      ? ['Bargeld bevorzugt', 'Manche Stände mit SGQR', 'Frühmorgens am lebendigsten']
      : ['Cash preferred', 'Some stalls have SGQR', 'Busiest early in the morning'],
  },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/singapore/cashless-travel-singapore' },
};

export default function CashlessTravelSingaporePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-cashless-singapore-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <PageContent locale={locale} />
    </>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <span className="text-amber-400 text-sm">
      {'⭐'.repeat(count)}{'☆'.repeat(5 - count)}
    </span>
  );
}

function meterColor(pct: number) {
  return pct >= 80 ? '#16a34a' : pct >= 60 ? '#f59e0b' : '#ef4444';
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const meters  = CASHLESS_METERS(locale);
  const methods = PAYMENT_METHODS(locale);
  const apps    = APPS(locale);
  const areas   = AREAS(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: locale === 'de' ? 'Singapur' : 'Singapore', href: '/guides/singapore' },
          { label: locale === 'de' ? 'Bargeldlos reisen' : 'Cashless Travel Singapore' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'Bargeldlos reisen in Singapur' : 'Cashless Travel in Singapore'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Eine der bargeldlosesten Städte der Welt — dein Guide für 2026'
            : "One of the world's most cashless cities — your 2026 guide"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Is Singapore cashless? */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Ist Singapur bargeldlos? (Reality Check)' : 'Is Singapore Cashless? (Reality Check)'}
          </h2>
          <div className="space-y-3">
            {meters.map(({ area, pct }) => (
              <div key={area} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{area}</span>
                  <span className="font-bold" style={{ color: meterColor(pct) }}>{pct}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: meterColor(pct) }} />
                </div>
              </div>
            ))}
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
            ✅ {locale === 'de'
              ? 'Singapur ist praktisch bargeldlos. Du kannst die Stadt besuchen, ohne einen einzigen Dollar zu tauschen — ein kleiner Bargeldpuffer hilft aber an älteren Hawker-Ständen und auf Wet Markets.'
              : 'Singapore is effectively cashless. You can visit without exchanging a single dollar — though a small cash buffer helps at older hawker stalls and wet markets.'}
          </div>
        </section>

        {/* Best payment methods */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Beste Zahlungsmethoden im Ranking' : 'Best Payment Methods Ranked'}
          </h2>
          <div className="space-y-3">
            {methods.map((m) => (
              <div key={m.name} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{m.rank}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-slate-900 text-sm">{m.name}</p>
                    <Stars count={m.stars} />
                  </div>
                  <ul className="text-xs text-slate-500 mt-0.5 space-y-0.5">
                    {m.points.map((p) => <li key={p}>• {p}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Apps */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Apps zum Herunterladen' : 'Apps to Download'}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {apps.map(({ name, desc }) => (
              <div key={name} className="bg-white border border-slate-100 rounded-xl p-3 shadow-sm flex items-center gap-2">
                <span className="text-green-500 font-bold text-sm">☑</span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{name}</p>
                  <p className="text-xs text-slate-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            🚇 {locale === 'de'
              ? 'Die SimplyGo-App ist optional: Zum MRT-Fahren reicht es, eine kontaktlose Karte antippen — auch ohne App.'
              : "The SimplyGo app is optional: to ride the MRT you just tap a contactless card — no app required."}
          </div>
        </section>

        {/* Getting around */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Bargeldlos unterwegs' : 'Getting Around Cashless'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">🚇 {locale === 'de' ? 'MRT & Busse' : 'MRT & Buses'}</h3>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• {locale === 'de' ? 'Einfach eine kontaktlose Visa/Mastercard antippen (SimplyGo)' : 'Just tap any contactless Visa/Mastercard (SimplyGo)'}</li>
                <li>• {locale === 'de' ? 'Für kurze Besuche keine EZ-Link-Karte nötig' : 'No need to buy an EZ-Link card for short visits'}</li>
                <li>• {locale === 'de' ? 'Fahrpreis wird automatisch abgebucht' : 'Fares are deducted automatically'}</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">🚕 Taxis</h3>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• {locale === 'de' ? 'Grab- oder ComfortDelGro-App' : 'Grab or ComfortDelGro app'}</li>
                <li>• {locale === 'de' ? 'Bezahlen per Karte oder GrabPay' : 'Pay by card or GrabPay'}</li>
                <li>• {locale === 'de' ? 'Taxis von der Straße nehmen meist auch Karten' : 'Street-hailed taxis usually take cards too'}</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">✈️ {locale === 'de' ? 'Flughafen Changi' : 'Changi Airport'}</h3>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• {locale === 'de' ? 'Alle Zahlungsmethoden akzeptiert' : 'All payment methods accepted'}</li>
                <li>• {locale === 'de' ? 'Karte funktioniert überall' : 'Card works everywhere'}</li>
                <li>• {locale === 'de' ? 'MRT direkt in die Stadt — kontaktlos antippen' : 'MRT straight into the city — just tap'}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* By area */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Bargeldlos nach Stadtteil' : 'Cashless by Area'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {areas.map((a) => (
              <div key={a.name} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-2">{a.name}</h3>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  {a.items.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Tipps' : 'Tips'}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              ['🙅', 'Keine Trinkgeldkultur — Trinkgeld wird nicht erwartet'],
              ['💳', 'Manche Hawker-Stände haben einen Mindestbetrag für Karten — SGQR hat keinen'],
              ['💵', 'Etwa S$20–30 Bargeld für altmodische Stände bereithalten'],
              ['🧾', 'GST ist in den angezeigten Preisen enthalten; manche Restaurants schlagen zusätzlich 10 % Service Charge auf'],
            ] : [
              ['🙅', 'No tipping culture — tips are not expected'],
              ['💳', 'Some hawker stalls have card minimums — QR has none'],
              ['💵', 'Keep around S$20–30 cash for old-school stalls'],
              ['🧾', 'GST is included in displayed prices; some restaurants add a 10% service charge on top'],
            ]).map(([icon, tip]) => (
              <li key={tip} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm text-slate-700">
                <span>{icon}</span> {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* ATM Tips */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Geldautomat- & Bargeld-Tipps' : 'ATM & Cash Tips'}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              'Falls du Bargeld brauchst: Automaten von DBS, OCBC und UOB gibt es überall',
              'IMMER SGD wählen — DCC (Umrechnung durch den Automaten) ablehnen',
              'Wechselstuben am Flughafen Changi haben faire Kurse im Vergleich zur Stadt',
            ] : [
              'If you need cash: DBS, OCBC and UOB ATMs are widely available',
              'ALWAYS choose SGD — decline DCC (dynamic currency conversion)',
              'Changi Airport money changers offer fair rates compared to the city',
            ]).map((tip) => (
              <li key={tip} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm text-slate-700">
                <span className="text-blue-500">🏧</span> {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Du empfängst Zahlungen in Singapur?' : 'Receiving payments in Singapore?'}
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
              icon="🌍"
              name={locale === 'de' ? 'PayNow Touristen-Guide' : 'PayNow Tourist Guide'}
              url="/guides/singapore/paynow-tourist-guide"
              description={locale === 'de' ? 'Grenzüberschreitender QR für Touristen' : 'Cross-border QR for tourists'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📱"
              name={locale === 'de' ? 'SGQR erklärt' : 'SGQR Explained'}
              url="/guides/singapore/sgqr-explained"
              description={locale === 'de' ? 'Ein QR-Label für alle Apps' : 'One QR label for every app'}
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
