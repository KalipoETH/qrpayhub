import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Cashless Travel in Mexico 2026 – Cards, Apps & Cash Guide';
const TITLE_DE = 'Bargeldlos reisen in Mexiko 2026 – Karten, Apps & Bargeld';
const DESC_EN =
  'Travel Mexico cashlessly: contactless cards nearly everywhere, Mercado Pago for QR, and cash for street food. City-by-city guide for CDMX, Cancún, Oaxaca and more.';
const DESC_DE =
  'Bargeldlos durch Mexiko: kontaktlose Karten fast überall, Mercado Pago für QR und Bargeld für Streetfood. Städte-Guide für CDMX, Cancún, Oaxaca und mehr.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['cashless travel mexico', 'mexico cards or cash', 'mexico city card payment', 'cancun cashless', 'oaxaca cash', 'mexico atm tips'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico/cashless-travel-mexico'),
    openGraph: buildOpenGraph(locale, '/guides/mexico/cashless-travel-mexico', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CASHLESS_METERS = (locale: 'en' | 'de') => [
  { area: locale === 'de' ? 'Mexiko-Stadt (CDMX)' : 'Mexico City (CDMX)',              pct: 80 },
  { area: locale === 'de' ? 'Malls & Ketten' : 'Malls & chains',                       pct: 95 },
  { area: locale === 'de' ? 'Cancún / Resort-Zonen' : 'Cancún / resort zones',         pct: 85 },
  { area: locale === 'de' ? 'Oaxaca / kleinere Städte' : 'Oaxaca / smaller cities',    pct: 60 },
  { area: locale === 'de' ? 'Streetfood & Märkte' : 'Street food & markets',           pct: 40 },
  { area: locale === 'de' ? 'Ländlich / Pueblos' : 'Rural / pueblos',                  pct: 25 },
];

const PAYMENT_METHODS = (locale: 'en' | 'de') => [
  {
    rank: '🥇', name: locale === 'de' ? 'Kontaktlose Visa/Mastercard' : 'Contactless Visa/Mastercard', stars: 5,
    points: [locale === 'de' ? 'In Städten und Urlaubsregionen fast überall' : 'Almost everywhere in cities and tourist areas'],
  },
  {
    rank: '🥈', name: 'Wise / Revolut', stars: 5,
    points: [locale === 'de' ? 'Sehr gute MXN-Kurse, niedrige Gebühren — Karte + Geldautomat' : 'Great MXN rates, low fees — card + ATM'],
  },
  {
    rank: '🥉', name: 'Mercado Pago', stars: 4,
    points: [
      locale === 'de' ? 'QR + online' : 'QR + online',
      locale === 'de' ? 'Voraussetzungen für ausländische Karten variieren — vorab prüfen' : 'Eligibility for foreign cards varies — check in advance',
    ],
  },
  {
    rank: '💵', name: locale === 'de' ? 'Bargeld (Pesos)' : 'Cash (pesos)', stars: 4,
    points: [locale === 'de' ? 'Streetfood, Märkte, Trinkgeld, kleine Orte' : 'Street food, markets, tips, small towns'],
  },
  {
    rank: '🏧', name: locale === 'de' ? 'Geldautomat' : 'ATM', stars: 3,
    points: [locale === 'de' ? 'Bankautomaten nutzen, DCC ablehnen' : 'Use bank ATMs, decline DCC'],
  },
];

const APPS = (locale: 'en' | 'de') => [
  { name: 'Uber / DiDi',                                             desc: locale === 'de' ? 'Fahrten, per Karte' : 'Rides, card-based' },
  { name: 'Mercado Pago',                                            desc: locale === 'de' ? 'QR + online' : 'QR + online' },
  { name: 'Wise / Revolut',                                          desc: locale === 'de' ? 'Karte + Wechsel' : 'Card + exchange' },
  { name: 'Google Maps',                                             desc: locale === 'de' ? 'Navigation' : 'Navigation' },
  { name: locale === 'de' ? 'App deiner Bank' : "Your bank's app",   desc: locale === 'de' ? 'Auslandseinsatz aktivieren' : 'Enable international use' },
];

const GETTING_AROUND = (locale: 'en' | 'de') => [
  {
    title: '🚗 Uber / DiDi',
    items: locale === 'de'
      ? ['Weit verbreitet, Zahlung per Karte in der App', 'Sicherer und fairer als Taxis heranwinken']
      : ['Dominant, paid by card in the app', 'Safer and fairer than hailing street taxis'],
  },
  {
    title: locale === 'de' ? '🚇 CDMX Metro / Metrobús' : '🚇 CDMX Metro / Metrobús',
    items: locale === 'de'
      ? ['Wiederaufladbare Verkehrskarte', 'Zum Aufladen teils Bargeld nötig']
      : ['Rechargeable transit card', 'Some cash may be needed to load it'],
  },
  {
    title: locale === 'de' ? '✈️ Flughäfen' : '✈️ Airports',
    items: locale === 'de'
      ? ['Karten werden überall akzeptiert', 'Wechselstuben am Flughafen meiden (schlechte Kurse)']
      : ['Cards accepted everywhere', 'Avoid airport FX counters (poor rates)'],
  },
  {
    title: locale === 'de' ? '🛣️ Maut (mit Mietwagen)' : '🛣️ Tolls (if driving)',
    items: locale === 'de'
      ? ['Teils Bargeld, teils Karte', 'Pesos in kleinen Scheinen bereithalten']
      : ['Some cash, some card', 'Keep small peso notes handy'],
  },
];

const CITIES = (locale: 'en' | 'de') => [
  {
    name: locale === 'de' ? 'Mexiko-Stadt (CDMX)' : 'Mexico City (CDMX)',
    items: locale === 'de'
      ? ['Sehr kartenfreundlich', 'Restaurants, Malls, Museen: Karte', 'Märkte und Streetfood: Bargeld']
      : ['Very card-friendly', 'Restaurants, malls, museums: card', 'Markets and street food: cash'],
  },
  {
    name: 'Cancún & Riviera Maya',
    items: locale === 'de'
      ? ['Resorts weitgehend bargeldlos', 'Manche Zonen nennen Preise in USD — trotzdem in Pesos zahlen', 'Details im eigenen Cancún-Guide']
      : ['Resorts largely cashless', 'Some zones quote USD — pay in pesos anyway', 'Details in the dedicated Cancún guide'],
  },
  {
    name: 'Oaxaca',
    items: locale === 'de'
      ? ['Restaurants: Karte', 'Märkte und Mezcalerías: oft nur bar', 'Pesos in kleinen Scheinen mitnehmen']
      : ['Restaurants: card', 'Markets and mezcalerías: often cash only', 'Bring small peso notes'],
  },
  {
    name: 'Guadalajara / Monterrey',
    items: locale === 'de'
      ? ['Kartenfreundliche Großstädte', 'Uber/DiDi und Malls problemlos per Karte']
      : ['Card-friendly big cities', 'Uber/DiDi and malls easy by card'],
  },
  {
    name: locale === 'de' ? 'Pueblos Mágicos / ländlich' : 'Pueblos Mágicos / rural',
    items: locale === 'de'
      ? ['Bargeld zuerst', 'Geldautomaten können rar sein — vorher abheben']
      : ['Cash-first', 'ATMs can be scarce — withdraw beforehand'],
  },
];

const MONEY_TIPS = (locale: 'en' | 'de') => [
  { icon: '💱', text: locale === 'de' ? 'Immer in MXN zahlen, DCC ablehnen' : 'Always pay in MXN, decline DCC' },
  { icon: '🏧', text: locale === 'de' ? 'Geldautomaten in Banken oder Malls nutzen, tagsüber' : 'Use ATMs inside banks or malls, in daytime' },
  { icon: '🚗', text: locale === 'de' ? 'Uber/DiDi statt Straßentaxi' : 'Prefer Uber/DiDi over hailing cabs' },
  { icon: '🪙', text: locale === 'de' ? 'Kleine Scheine für Trinkgeld (Propina ~10–15 %) und Streetfood' : 'Small peso notes for tips (propina ~10–15%) and street food' },
  { icon: '💵', text: locale === 'de' ? 'Nicht auf USD verlassen — außerhalb mancher Touristenzonen schlechte Kurse' : "Don't rely on USD — poor rates outside some tourist zones" },
];

const ATM_TIPS = (locale: 'en' | 'de') => [
  { icon: '🏦', text: locale === 'de' ? 'Bankautomaten (BBVA, Santander, Banorte) statt freistehender Geräte' : 'Bank ATMs (BBVA, Santander, Banorte) over standalone machines' },
  { icon: '🚫', text: locale === 'de' ? 'DCC jedes Mal ablehnen' : 'Decline DCC every time' },
  { icon: '📦', text: locale === 'de' ? 'Seltener, dafür größere Beträge abheben, um Gebühren zu sparen' : 'Withdraw larger amounts less often to limit fees' },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/mexico/cashless-travel-mexico' },
};

export default function CashlessTravelMexicoPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-cashless-mexico-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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

function TipGrid({ items }: { items: { icon: string; text: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map(({ icon, text }) => (
        <div key={text} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
          <span className="text-2xl flex-shrink-0">{icon}</span>
          <span className="text-sm text-slate-700">{text}</span>
        </div>
      ))}
    </div>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const de = locale === 'de';
  const meters = CASHLESS_METERS(locale);
  const methods = PAYMENT_METHODS(locale);
  const apps = APPS(locale);
  const around = GETTING_AROUND(locale);
  const cities = CITIES(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: de ? 'Mexiko' : 'Mexico', href: '/guides/mexico' },
          { label: de ? 'Bargeldlos reisen' : 'Cashless Travel Mexico' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Bargeldlos reisen in Mexiko' : 'Cashless Travel in Mexico'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Dein 2026-Guide zum Bezahlen in ganz Mexiko' : 'Your 2026 guide to paying across Mexico'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Reality check */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Ist Mexiko bargeldlos? (Reality Check)' : 'Is Mexico Cashless? (Reality Check)'}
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
          <p className="text-xs text-slate-400">
            {de ? 'Grobe Einschätzung für Reisende, keine offizielle Statistik.' : 'Rough estimate for travellers, not an official statistic.'}
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            💡 {de
              ? 'Städte und Urlaubsregionen sind kartenfreundlich, aber Taco-Stände, Märkte und kleine Orte laufen mit Bargeld. Hab immer Pesos dabei.'
              : 'Cities and tourist zones are card-friendly, but street tacos, markets and small towns run on cash. Always carry pesos.'}
          </div>
        </section>

        {/* Ranked methods */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Beste Zahlungsmethoden im Ranking' : 'Best Payment Methods Ranked'}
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
          <p className="text-sm">
            <Link href="/guides/mexico/cashless-travel-cancun" className="text-blue-700 font-medium hover:underline">
              {de ? 'Cancún & Riviera Maya im Detail →' : 'Cancún & Riviera Maya in detail →'}
            </Link>
            {' · '}
            <Link href="/guides/mexico/mercado-pago-for-tourists" className="text-blue-700 font-medium hover:underline">
              {de ? 'Mercado Pago für Touristen einrichten →' : 'Set up Mercado Pago as a tourist →'}
            </Link>
          </p>
        </section>

        {/* Apps */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Apps zum Herunterladen' : 'Apps to Download'}</h2>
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
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Bargeldlos unterwegs' : 'Getting Around Cashless'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {around.map((g) => (
              <div key={g.title} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                <h3 className="font-semibold text-slate-900">{g.title}</h3>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  {g.items.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* By city */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Bargeldlos nach Stadt und Region' : 'Cashless by City / Region'}</h2>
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

        {/* Money & safety */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Geld- und Sicherheitstipps' : 'Money & Safety Tips'}</h2>
          <TipGrid items={MONEY_TIPS(locale)} />
        </section>

        {/* ATM */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Geldautomaten-Tipps' : 'ATM Tips'}</h2>
          <TipGrid items={ATM_TIPS(locale)} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <p className="font-semibold text-lg" style={{ color: '#14532d' }}>
            {de ? 'Alle Zahlungsmethoden Schritt für Schritt' : 'Every payment method, step by step'}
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
              icon="🌍"
              name={de ? 'Mexiko Reise-Zahlungsguide' : 'Mexico Tourist Payment Guide'}
              url="/guides/mexico/mexico-tourist-payment-guide"
              description={de ? 'Der ehrliche Guide für Besucher' : 'The honest guide for visitors'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="💙"
              name={de ? 'Mercado Pago für Touristen' : 'Mercado Pago for Tourists'}
              url="/guides/mexico/mercado-pago-for-tourists"
              description={de ? 'Einrichtung und Nutzung' : 'Setup and how to use'}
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
