import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Cashless Travel in the Philippines 2026 – GCash, Cards & Cash Guide';
const TITLE_DE = 'Bargeldlos reisen auf den Philippinen 2026 – GCash, Karten & Bargeld';
const DESC_EN =
  'Travel the Philippines smartly: cards in malls, GCash where you can register, and cash for jeepneys, tricycles and islands. City and island guide for visitors.';
const DESC_DE =
  'Clever durch die Philippinen reisen: Karten in Malls, GCash, wenn du dich registrieren kannst, und Bargeld für Jeepneys, Tricycles und Inseln. Städte- und Inselguide für Besucher.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['cashless travel philippines', 'philippines cash or card', 'palawan atm', 'siargao cash', 'boracay card payment', 'gcash travel'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines/cashless-travel-philippines'),
    openGraph: buildOpenGraph(locale, '/guides/philippines/cashless-travel-philippines', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CASHLESS_METERS = (locale: 'en' | 'de') => [
  { area: locale === 'de' ? 'Malls in Metro Manila' : 'Metro Manila malls',                          pct: 85 },
  { area: locale === 'de' ? 'Städte Cebu / Davao' : 'Cebu / Davao cities',                            pct: 70 },
  { area: locale === 'de' ? 'Urlaubsorte (Boracay, Palawan)' : 'Resort towns (Boracay, Palawan)',     pct: 65 },
  { area: locale === 'de' ? 'Sari-Sari-Läden / Märkte' : 'Sari-sari stores / markets',                pct: 40 },
  { area: 'Jeepneys / Tricycles',                                                                      pct: 25 },
  { area: locale === 'de' ? 'Abgelegene Inseln' : 'Remote islands',                                   pct: 20 },
];

const PAYMENT_METHODS = (locale: 'en' | 'de') => [
  {
    rank: '🥇', name: locale === 'de' ? 'Bargeld (Pesos)' : 'Cash (pesos)', stars: 5,
    points: [locale === 'de' ? 'Überall unverzichtbar — Transport, Märkte, Inseln' : 'Essential everywhere — transport, markets, islands'],
  },
  {
    rank: '🥈', name: locale === 'de' ? 'Kontaktlose Visa/Mastercard' : 'Contactless Visa/Mastercard', stars: 4,
    points: [locale === 'de' ? 'Malls, Hotels, Ketten' : 'Malls, hotels, chains'],
  },
  {
    rank: '🥉', name: 'GCash / Maya', stars: 4,
    points: [locale === 'de' ? 'Wenn du dich registrieren kannst — Voraussetzungen aktuell in der App prüfen' : 'If you can register — check current eligibility in the app'],
  },
  {
    rank: '💳', name: 'Wise / Revolut', stars: 4,
    points: [locale === 'de' ? 'Geldautomat + Karte zu guten Kursen' : 'ATM + card at good rates'],
  },
  {
    rank: '🏧', name: locale === 'de' ? 'Abhebungen am Geldautomaten' : 'ATM withdrawals', stars: 3,
    points: [locale === 'de' ? 'Gebühren für ausländische Karten einplanen' : 'Expect fees for foreign cards'],
  },
];

const APPS = (locale: 'en' | 'de') => [
  { name: 'Grab',            desc: locale === 'de' ? 'Fahrten + Essen, Karte/GCash' : 'Rides + food, card/GCash' },
  { name: 'GCash / Maya',    desc: locale === 'de' ? 'Falls berechtigt' : 'If eligible' },
  { name: 'Wise / Revolut',  desc: locale === 'de' ? 'Karte + Wechsel' : 'Card + exchange' },
  { name: 'Google Maps',     desc: locale === 'de' ? 'Navigation' : 'Navigation' },
  { name: 'Angkas',          desc: locale === 'de' ? 'Motorradtaxi, in manchen Städten' : 'Motorcycle taxi, in some cities' },
];

const GETTING_AROUND = (locale: 'en' | 'de') => [
  {
    title: '🚍 Jeepneys / Tricycles',
    items: locale === 'de'
      ? ['Bargeld — kleine Münzen und Scheine', 'Manche modernen Jeepneys nehmen beep-Karte oder QR']
      : ['Cash — small coins and notes', 'Some modern jeepneys take beep card or QR'],
  },
  {
    title: '🛵 Grab / Angkas',
    items: locale === 'de'
      ? ['Per App, Zahlung mit Karte oder GCash', 'Feste Preise vor der Fahrt']
      : ['Booked in the app, paid by card or GCash', 'Fixed fares before the ride'],
  },
  {
    title: locale === 'de' ? '⛴️ Fähren / Inlandsflüge' : '⛴️ Ferries / domestic flights',
    items: locale === 'de'
      ? ['Tickets online per Karte', 'Terminal- und Umweltgebühren oft bar']
      : ['Tickets online by card', 'Terminal and environmental fees often cash'],
  },
  {
    title: locale === 'de' ? '✈️ Flughäfen' : '✈️ Airports',
    items: locale === 'de'
      ? ['Karten in den Terminals', 'Bargeld für den Transport in die Stadt bereithalten']
      : ['Cards in the terminals', 'Keep cash for transport out'],
  },
];

const AREAS = (locale: 'en' | 'de') => [
  {
    name: 'Metro Manila',
    items: locale === 'de'
      ? ['Malls und Ketten: Karte + GCash', 'Transport: bar']
      : ['Malls/chains: card + GCash', 'Transport: cash'],
  },
  {
    name: 'Cebu',
    items: locale === 'de'
      ? ['In der Stadt ähnlich wie Manila', 'Ländlich: bar']
      : ['Similar to Manila in the city', 'Rural areas: cash'],
  },
  {
    name: 'Boracay',
    items: locale === 'de'
      ? ['Resorts und Restaurants kartenfreundlich', 'Kleine Händler: bar']
      : ['Resorts/restaurants card-friendly', 'Small vendors: cash'],
  },
  {
    name: 'Palawan (El Nido, Coron)',
    items: locale === 'de'
      ? ['Bargeld zuerst', 'Wenige Geldautomaten — Pesos mitbringen']
      : ['Cash-first', 'ATMs limited — bring pesos'],
  },
  {
    name: 'Siargao',
    items: locale === 'de'
      ? ['Karte und GCash im Kommen', 'Bargeld bleibt König — Geldautomaten können leer sein']
      : ['Card/GCash growing', 'Cash still king — ATMs can run dry'],
  },
];

const MONEY_TIPS = (locale: 'en' | 'de') => [
  { icon: '💱', text: locale === 'de' ? 'DCC ablehnen, in PHP zahlen' : 'Decline DCC, pay in PHP' },
  { icon: '🏦', text: locale === 'de' ? 'Bankautomaten nutzen (BPI, BDO, UnionBank), tagsüber' : 'Use bank ATMs (BPI, BDO, UnionBank), in daytime' },
  { icon: '🪙', text: locale === 'de' ? 'Kleine Scheine für Transport und Trinkgeld bereithalten' : 'Keep small notes for transport and tips' },
  { icon: '🍽️', text: locale === 'de' ? 'Trinkgeld ~10 %, wenn keine Servicegebühr berechnet wird' : 'Tipping ~10% if there is no service charge' },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/philippines/cashless-travel-philippines' },
};

export default function CashlessTravelPhilippinesPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-cashless-philippines-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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
  const areas = AREAS(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: de ? 'Philippinen' : 'Philippines', href: '/guides/philippines' },
          { label: de ? 'Bargeldlos reisen' : 'Cashless Travel Philippines' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Bargeldlos reisen auf den Philippinen' : 'Cashless Travel in the Philippines'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Dein 2026-Guide zum Bezahlen auf allen Inseln' : 'Your 2026 guide to paying across the islands'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Reality check */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Sind die Philippinen bargeldlos? (Reality Check)' : 'Is the Philippines Cashless? (Reality Check)'}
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
              ? 'Städte und Malls sind karten- und GCash-freundlich, aber Transport, Nachbarschaftsläden und Inseln laufen mit Bargeld. Hab immer Pesos dabei und hebe genug ab, bevor du in abgelegene Gegenden fährst.'
              : 'Cities and malls are card- and GCash-friendly, but transport, neighbourhood stores and islands run on cash. Always carry pesos, and withdraw enough before heading to remote areas.'}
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
            <Link href="/guides/philippines/gcash-for-foreigners" className="text-blue-700 font-medium hover:underline">
              {de ? 'Kann ich mich als Ausländer bei GCash registrieren? →' : 'Can I register for GCash as a foreigner? →'}
            </Link>
          </p>
          <p className="text-sm text-slate-500">
            {de
              ? 'QR-Apps aus deinem Heimatland funktionieren — wenn überhaupt — nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'QR apps from your home country work — if at all — only at participating merchants; a card is the reliable fallback.'}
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
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Unterwegs' : 'Getting Around'}</h2>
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

        {/* By area */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Bargeldlos nach Region' : 'Cashless by Area'}</h2>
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
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            🏝️ <strong>{de ? 'Bargeld-Warnung für Inseln:' : 'Island travel cash warning:'}</strong>{' '}
            {de
              ? 'Auf abgelegenen Inseln sind Geldautomaten rar und können leer oder offline sein. Hebe genug Pesos in einer Stadt ab, bevor du losfährst.'
              : 'On remote islands ATMs are scarce and may be empty or offline. Withdraw enough pesos in a city before you go.'}
          </div>
        </section>

        {/* Money & safety */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Geld- und Sicherheitstipps' : 'Money & Safety Tips'}</h2>
          <TipGrid items={MONEY_TIPS(locale)} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
            {de ? 'Der komplette Zahlungsguide für Besucher' : 'The complete payment guide for visitors'}
          </p>
          <Link
            href="/guides/philippines/philippines-tourist-payment-guide"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#0038A8' }}
          >
            {de ? 'Zum Reise-Zahlungsguide →' : 'Read the tourist payment guide →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu den Philippinen' : 'Related in the Philippines'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="🤳"
              name={de ? 'GCash für Ausländer' : 'GCash for Foreigners'}
              url="/guides/philippines/gcash-for-foreigners"
              description={de ? 'Registrierung, Verifizierung und Limits' : 'Registration, verification and limits'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🌍"
              name={de ? 'Philippinen Reise-Zahlungsguide' : 'Philippines Tourist Payment Guide'}
              url="/guides/philippines/philippines-tourist-payment-guide"
              description={de ? 'Der ehrliche Guide für Besucher' : 'The honest guide for visitors'}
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
