import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Cashless Travel in Vietnam 2026 – Cards, Cash & VietQR Guide';
const TITLE_DE = 'Bargeldlos reisen in Vietnam 2026 – Karten, Bargeld & VietQR';
const DESC_EN =
  'Travel Vietnam smartly: cards in cities and hotels, cash for street food and markets, and why VietQR and MoMo are locals-only. City and region guide for visitors.';
const DESC_DE =
  'Clever durch Vietnam reisen: Karten in Städten und Hotels, Bargeld für Streetfood und Märkte — und warum VietQR und MoMo Einheimischen vorbehalten sind. Städte- und Regionenguide für Besucher.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['cashless travel vietnam', 'vietnam cash or card', 'vietnam atm limit', 'hanoi card payment', 'vietnam street food cash', 'vietnam grab payment'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam/cashless-travel-vietnam'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam/cashless-travel-vietnam', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CASHLESS_METERS = (locale: 'en' | 'de') => [
  { area: locale === 'de' ? 'Malls in Hanoi / HCMC' : 'Hanoi / HCMC malls',                              pct: 80 },
  { area: locale === 'de' ? 'Restaurants & Cafés in Städten' : 'City restaurants & cafés',                 pct: 65 },
  { area: locale === 'de' ? 'Touristengebiete Hoi An / Da Nang' : 'Hoi An / Da Nang tourist areas',        pct: 60 },
  { area: locale === 'de' ? 'Inseln (Phu Quoc)' : 'Islands (Phu Quoc)',                                    pct: 55 },
  { area: locale === 'de' ? 'Ländlich / Sapa / Mekong' : 'Rural / Sapa / Mekong',                          pct: 25 },
  { area: locale === 'de' ? 'Streetfood & Märkte' : 'Street food & markets',                               pct: 20 },
];

const PAYMENT_METHODS = (locale: 'en' | 'de') => [
  {
    rank: '🥇', name: locale === 'de' ? 'Bargeld (Đồng)' : 'Cash (dong)', stars: 5,
    points: [locale === 'de' ? 'Überall unverzichtbar — Streetfood, Märkte, Taxis' : 'Essential everywhere — street food, markets, taxis'],
  },
  {
    rank: '🥈', name: locale === 'de' ? 'Kontaktlose Visa/Mastercard' : 'Contactless Visa/Mastercard', stars: 4,
    points: [locale === 'de' ? 'Hotels, Malls, Ketten' : 'Hotels, malls, chains'],
  },
  {
    rank: '🥉', name: 'Wise / Revolut', stars: 4,
    points: [locale === 'de' ? 'Geldautomat + Karte zu guten Kursen' : 'ATM + card at good rates'],
  },
  {
    rank: '🏧', name: locale === 'de' ? 'Abhebungen am Geldautomaten' : 'ATM withdrawals', stars: 3,
    points: [locale === 'de' ? 'Gebühren und niedrige Höchstbeträge einplanen' : 'Expect fees and low caps'],
  },
];

const DONG_TIPS = (locale: 'en' | 'de') => [
  { icon: '👀', text: locale === 'de' ? 'Viele Nullen; 500.000- und 20.000-Scheine sehen ähnlich aus — genau hinsehen' : 'Many zeros; the 500,000 and 20,000 notes look similar — double-check' },
  { icon: '🪙', text: locale === 'de' ? 'Kleine Scheine für Streetfood, Parken und Trinkgeld bereithalten' : 'Keep small notes for street food, parking and tips' },
  { icon: '💵', text: locale === 'de' ? 'USD nur an manchen Touristenorten und zu schlechten Kursen — in Đồng zahlen' : 'USD only in some tourist spots at poor rates — use dong' },
];

const ATM_TIPS = (locale: 'en' | 'de') => [
  { icon: '💱', text: locale === 'de' ? 'DCC ablehnen, in VND zahlen' : 'Decline DCC, pay in VND' },
  { icon: '🏧', text: locale === 'de' ? 'Niedrige Höchstbeträge (etwa 2–3 Mio. VND) sind üblich; Gebühren fallen an' : 'Low caps (around 2–3M VND) are common; fees apply' },
  { icon: '🏦', text: locale === 'de' ? 'TPBank wird oft für höhere Limits / niedrigere Gebühren genannt — am Bildschirm prüfen' : 'TPBank is often mentioned for higher limits / lower fees — verify on screen' },
  { icon: '☀️', text: locale === 'de' ? 'Bankautomaten nutzen, tagsüber' : 'Use bank ATMs, in daytime' },
];

const GETTING_AROUND = (locale: 'en' | 'de') => [
  {
    title: '🛵 Grab / Be / Gojek',
    items: locale === 'de'
      ? ['Fahrten + Essen per App', 'Karte, wo unterstützt — sonst bar']
      : ['Rides + food in the app', 'Card where supported — otherwise cash'],
  },
  {
    title: '🚕 Taxis',
    items: locale === 'de'
      ? ['Seriöse Firmen (Mai Linh, Vinasun) oder Grab', 'Bargeld dabeihaben']
      : ['Reputable firms (Mai Linh, Vinasun) or Grab', 'Carry cash'],
  },
  {
    title: locale === 'de' ? '🚆 Züge / Busse' : '🚆 Trains / buses',
    items: locale === 'de'
      ? ['Bar oder online buchen', 'Schlafbusse (auch zu Fähren/Inseln) oft bar']
      : ['Cash or book online', 'Sleeper buses (incl. to island ferries) often cash'],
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
    name: locale === 'de' ? 'Hanoi / Ho-Chi-Minh-Stadt' : 'Hanoi / HCMC',
    items: locale === 'de'
      ? ['Malls und Hotels: Karte', 'Streetfood in der Altstadt: bar']
      : ['Cards in malls and hotels', 'Old Quarter street food: cash'],
  },
  {
    name: 'Hoi An / Da Nang',
    items: locale === 'de'
      ? ['Touristenfreundlich, Restaurants mit Karte', 'Märkte: bar']
      : ['Tourist-friendly, cards in restaurants', 'Markets: cash'],
  },
  {
    name: 'Sapa / Ha Giang / Mekong',
    items: locale === 'de'
      ? ['Bargeld zuerst', 'Wenige Geldautomaten — Đồng mitbringen']
      : ['Cash-first', 'ATMs scarce — bring dong'],
  },
  {
    name: 'Phu Quoc',
    items: locale === 'de'
      ? ['Resorts kartenfreundlich', 'Kleine Händler: bar']
      : ['Resorts card-friendly', 'Small vendors: cash'],
  },
];

const MONEY_TIPS = (locale: 'en' | 'de') => [
  { icon: '🏧', text: locale === 'de' ? 'Vor Touren aufs Land genug Đồng abheben' : 'Withdraw enough dong before rural trips' },
  { icon: '👛', text: locale === 'de' ? 'Bargeld an zwei, drei Stellen aufbewahren' : 'Keep cash in a couple of places' },
  { icon: '🙏', text: locale === 'de' ? 'Trinkgeld ist keine Pflicht, wird aber geschätzt (aufrunden / kleine Scheine)' : 'Tipping isn’t mandatory but appreciated (round up / small notes)' },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/vietnam/cashless-travel-vietnam' },
};

export default function CashlessTravelVietnamPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-cashless-vietnam-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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
  const around = GETTING_AROUND(locale);
  const areas = AREAS(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Vietnam', href: '/guides/vietnam' },
          { label: de ? 'Bargeldlos reisen' : 'Cashless Travel Vietnam' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Bargeldlos reisen in Vietnam' : 'Cashless Travel in Vietnam'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Dein 2026-Guide zum Bezahlen in ganz Vietnam' : 'Your 2026 guide to paying across Vietnam'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Reality check */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Ist Vietnam bargeldlos? (Reality Check)' : 'Is Vietnam Cashless? (Reality Check)'}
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
              ? 'Städte und Hotels nehmen Karten, aber Streetfood, Märkte und ländliche Gegenden laufen mit Bargeld. VietQR und MoMo sind Einheimischen vorbehalten — nimm also reichlich Đồng mit.'
              : 'Cities and hotels take cards, but street food, markets and rural areas run on cash. VietQR and MoMo are locals-only, so bring plenty of dong.'}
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
            <Link href="/guides/vietnam/momo-zalopay-for-tourists" className="text-blue-700 font-medium hover:underline">
              {de ? 'Können Touristen MoMo oder ZaloPay nutzen? →' : 'Can tourists use MoMo or ZaloPay? →'}
            </Link>
          </p>
          <p className="text-sm text-slate-500">
            {de
              ? 'QR-Apps aus deinem Heimatland funktionieren — wenn überhaupt — nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'QR apps from your home country work — if at all — only at participating merchants; a card is the reliable fallback.'}
          </p>
        </section>

        {/* Dong */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Đồng verstehen (Bargeld-Tipps)' : 'Understanding Dong (Cash Tips)'}</h2>
          <TipGrid items={DONG_TIPS(locale)} />
        </section>

        {/* Cards & ATM */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Karten- und Geldautomaten-Tipps' : 'Cards & ATM Tips'}</h2>
          <TipGrid items={ATM_TIPS(locale)} />
          <p className="text-xs text-slate-400">
            {de ? 'Limits und Gebühren ändern sich und unterscheiden sich je nach Bank und Karte.' : 'Limits and fees change and differ by bank and card.'}
          </p>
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
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Regionen' : 'Region Notes'}</h2>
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

        {/* Money & safety */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Geld- und Sicherheitstipps' : 'Money & Safety Tips'}</h2>
          <TipGrid items={MONEY_TIPS(locale)} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
            {de ? 'Der komplette Zahlungsguide für Besucher' : 'The complete payment guide for visitors'}
          </p>
          <Link
            href="/guides/vietnam/vietnam-tourist-payment-guide"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#DA251D' }}
          >
            {de ? 'Zum Reise-Zahlungsguide →' : 'Read the tourist payment guide →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Vietnam' : 'Related in Vietnam'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="👛"
              name={de ? 'MoMo & ZaloPay für Touristen' : 'MoMo & ZaloPay for Tourists'}
              url="/guides/vietnam/momo-zalopay-for-tourists"
              description={de ? 'Was die E-Wallets für Besucher bedeuten' : 'What the e-wallets mean for visitors'}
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
