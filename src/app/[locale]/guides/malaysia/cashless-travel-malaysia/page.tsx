import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Cashless Travel in Malaysia 2026 – Complete Payment Guide';
const TITLE_DE = 'Bargeldlos reisen in Malaysia 2026 – Der komplette Zahlungsguide';
const DESC_EN =
  "Travel Malaysia cashlessly. DuitNow QR, Touch 'n Go eWallet, cards and Grab. City-by-city guide for Kuala Lumpur, Penang, Langkawi and more.";
const DESC_DE =
  "Bargeldlos durch Malaysia reisen. DuitNow QR, Touch 'n Go eWallet, Karten und Grab. Stadt-für-Stadt-Guide für Kuala Lumpur, Penang, Langkawi und mehr.";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['cashless malaysia', 'malaysia cashless travel', 'do i need cash in malaysia', 'touch n go tourist', 'kuala lumpur payment', 'penang cashless'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia/cashless-travel-malaysia'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia/cashless-travel-malaysia', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CASHLESS_METERS = (locale: 'en' | 'de') => [
  { area: locale === 'de' ? 'Kuala Lumpur (Zentrum)' : 'Kuala Lumpur (central)',      pct: 85 },
  { area: locale === 'de' ? 'Malls & Ketten' : 'Malls & chains',                       pct: 95 },
  { area: 'Penang (George Town)',                                                      pct: 75 },
  { area: locale === 'de' ? 'Langkawi / Resorts' : 'Langkawi / resorts',               pct: 70 },
  { area: locale === 'de' ? 'Mamak & Nachtmärkte' : 'Mamak & night markets',           pct: 55 },
  { area: locale === 'de' ? 'Ländliche Gebiete' : 'Rural areas',                       pct: 40 },
];

const PAYMENT_METHODS = (locale: 'en' | 'de') => [
  {
    rank: '🥇', name: "Touch 'n Go eWallet",
    stars: 5,
    points: [
      locale === 'de' ? 'Funktioniert bei DuitNow-Händlern + Maut und Nahverkehr' : 'Works at DuitNow merchants + tolls and transport',
      locale === 'de' ? 'Auflademöglichkeiten für ausländische Karten vorab prüfen' : 'Check foreign-card reload options in advance',
    ],
  },
  {
    rank: '🥈', name: locale === 'de' ? 'Heimische Banking-App per DuitNow QR (ASEAN-Touristen)' : 'Home banking app via DuitNow QR (ASEAN tourists)',
    stars: 4,
    points: [locale === 'de' ? 'Singapur, Thailand, Indonesien — bei teilnehmenden Händlern' : 'Singapore, Thailand, Indonesia — at participating merchants'],
  },
  {
    rank: '🥉', name: locale === 'de' ? 'Kontaktlose Visa/Mastercard' : 'Contactless Visa/Mastercard',
    stars: 4,
    points: [locale === 'de' ? 'Einkaufszentren, Hotels, Ketten' : 'Malls, hotels, chains'],
  },
  {
    rank: '💳', name: 'Wise / Revolut',
    stars: 4,
    points: [locale === 'de' ? 'Sehr gute Wechselkurse, Karte + Geldautomat' : 'Great exchange rates, card + ATM'],
  },
  {
    rank: '💵', name: locale === 'de' ? 'Bargeld (MYR)' : 'Cash (MYR)',
    stars: 3,
    points: [locale === 'de' ? 'Mamak-Stände, Märkte, ländliche Gegenden' : 'Mamak stalls, markets, rural areas'],
  },
];

const APPS = (locale: 'en' | 'de') => [
  { name: "Touch 'n Go eWallet",                                    desc: locale === 'de' ? 'Zahlungen + Maut + Nahverkehr' : 'Payments + tolls + transport' },
  { name: 'Grab',                                                   desc: locale === 'de' ? 'Fahrten, Essen' : 'Rides, food' },
  { name: locale === 'de' ? 'Heimische Banking-App' : 'Home banking app', desc: locale === 'de' ? 'ASEAN-Besucher' : 'ASEAN visitors' },
  { name: 'Wise / Revolut',                                         desc: locale === 'de' ? 'Karte + Wechsel' : 'Card + exchange' },
  { name: 'Google Maps',                                            desc: locale === 'de' ? 'Navigation' : 'Navigation' },
];

const CITIES = (locale: 'en' | 'de') => [
  {
    name: 'Kuala Lumpur',
    items: locale === 'de'
      ? ['Sehr bargeldlos', 'Malls, KLCC, Bukit Bintang: Karten und QR überall', 'Jalan Alor Food Street: QR + etwas Bargeld']
      : ['Very cashless', 'Malls, KLCC, Bukit Bintang: cards and QR everywhere', 'Jalan Alor food street: QR + some cash'],
  },
  {
    name: 'Penang (George Town)',
    items: locale === 'de'
      ? ['QR-Akzeptanz wächst', 'Hawker-Stände gemischt', 'Bargeld bereithalten']
      : ['QR acceptance growing', 'Hawker stalls mixed', 'Keep cash handy'],
  },
  {
    name: 'Langkawi',
    items: locale === 'de'
      ? ['Resorts bargeldlos', "Lokale Stände: Bargeld oder Touch 'n Go", 'Duty-free-Shops: Karte']
      : ['Resorts cashless', "Local stalls prefer cash or Touch 'n Go", 'Duty-free shops: card'],
  },
  {
    name: locale === 'de' ? 'Malakka' : 'Malacca',
    items: locale === 'de'
      ? ['Touristenorte: QR und Karte', 'Jonker Street Nachtmarkt: Bargeld', 'Kleine Museen: oft Bargeld']
      : ['Tourist spots: QR and card', 'Jonker Street night market: cash', 'Small museums: often cash'],
  },
  {
    name: locale === 'de' ? 'Borneo (Kota Kinabalu, Kuching)' : 'Borneo (Kota Kinabalu, Kuching)',
    items: locale === 'de'
      ? ['In den Städten Karten', 'Außerhalb überwiegend Bargeld', 'Touren oft bar oder per Überweisung']
      : ['Cards in towns', 'Mostly cash elsewhere', 'Tours often cash or bank transfer'],
  },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/malaysia/cashless-travel-malaysia' },
};

export default function CashlessTravelMalaysiaPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-cashless-malaysia-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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
  const cities  = CITIES(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Malaysia', href: '/guides/malaysia' },
          { label: locale === 'de' ? 'Bargeldlos reisen' : 'Cashless Travel Malaysia' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'Bargeldlos reisen in Malaysia' : 'Cashless Travel in Malaysia'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Dein 2026-Guide für bargeldloses Reisen in Malaysia'
            : 'Your 2026 guide to going cash-free in Malaysia'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Is Malaysia cashless? */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Ist Malaysia bargeldlos? (Reality Check)' : 'Is Malaysia Cashless? (Reality Check)'}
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
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            💡 {locale === 'de'
              ? "KL und die Malls sind sehr bargeldlos, aber Mamak-Stände, Pasar Malam und ländliche Gegenden setzen weiter auf Bargeld oder Touch 'n Go. Halte etwas Ringgit bereit."
              : "KL and malls are very cashless, but mamak stalls, pasar malam and rural areas still lean on cash or Touch 'n Go. Keep some ringgit."}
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
        </section>

        {/* Getting around */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Bargeldlos unterwegs' : 'Getting Around Cashless'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">🚇 {locale === 'de' ? 'Nahverkehr in KL' : 'KL Transit'}</h3>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• MRT / LRT / Monorail</li>
                <li>• {locale === 'de' ? "Touch-'n-Go-Karte oder TnG eWallet" : "Touch 'n Go card or TnG eWallet"}</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">🛣️ {locale === 'de' ? 'Maut' : 'Tolls'}</h3>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• {locale === 'de' ? "Touch 'n Go / RFID (mit Mietwagen)" : "Touch 'n Go / RFID (if driving)"}</li>
                <li>• {locale === 'de' ? 'Beim Mietwagenverleih nach TnG-Karte fragen' : 'Ask your car rental about a TnG card'}</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">🚗 Grab</h3>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• {locale === 'de' ? 'Fahrten und Essen' : 'Rides and food'}</li>
                <li>• {locale === 'de' ? 'Akzeptiert Karten' : 'Accepts cards'}</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">✈️ {locale === 'de' ? 'Flughafen KLIA' : 'KLIA Airport'}</h3>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• {locale === 'de' ? 'Alle Zahlungsmethoden' : 'All payment methods'}</li>
                <li>• {locale === 'de' ? 'Karte funktioniert überall' : 'Cards work everywhere'}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* By city */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Bargeldlos nach Stadt' : 'Cashless by City'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cities.map((c) => (
              <div key={c.name} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-2">{c.name}</h3>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  {c.items.map((item) => <li key={item}>• {item}</li>)}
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
              ['🍢', "Mamak-Stände: Bargeld oder Touch 'n Go, oft keine Karten"],
              ['🌙', 'Pasar Malam (Nachtmärkte): Bargeld'],
              ['🙅', 'Keine Trinkgeldkultur'],
              ['💵', 'Kleine Ringgit-Scheine bereithalten'],
            ] : [
              ['🍢', "Mamak stalls: cash or Touch 'n Go, often no cards"],
              ['🌙', 'Pasar malam (night markets): cash'],
              ['🙅', 'No tipping culture'],
              ['💵', 'Keep small ringgit notes'],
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
              'Automaten von Maybank, CIMB und Public Bank gibt es überall',
              'IMMER MYR wählen — DCC (Umrechnung durch den Automaten) ablehnen',
              'Flughafenkurse sind okay; Wechselstuben in der Stadt oft besser',
            ] : [
              'Maybank, CIMB and Public Bank ATMs are widely available',
              'ALWAYS choose MYR — decline DCC (dynamic currency conversion)',
              'Airport rates are okay; city money changers are often better',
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
            {locale === 'de' ? 'Du empfängst Zahlungen in Malaysia?' : 'Receiving payments in Malaysia?'}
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
              description={locale === 'de' ? "Grenzüberschreitender QR und Touch 'n Go" : "Cross-border QR and Touch 'n Go"}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🤳"
              name={locale === 'de' ? 'DuitNow für Ausländer' : 'DuitNow for Foreigners'}
              url="/guides/malaysia/duitnow-for-foreigners"
              description={locale === 'de' ? 'Expats: voller DuitNow-Zugang' : 'Expats: full DuitNow access'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇲🇾"
              name="Malaysia Hub"
              url="/guides/malaysia"
              description={locale === 'de' ? 'Alles über Bezahlen in Malaysia' : 'Everything about paying in Malaysia'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
