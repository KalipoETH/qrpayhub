import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Vietnam Tourist Payment Guide 2026 – Cards, Cash & VietQR';
const TITLE_DE = 'Vietnam Reise-Zahlungsguide 2026 – Karten, Bargeld & VietQR';
const DESC_EN =
  'What tourists really need to pay in Vietnam: cards in cities and hotels, cash for street food and markets, and why VietQR and MoMo are hard for visitors.';
const DESC_DE =
  'Was Touristen zum Bezahlen in Vietnam wirklich brauchen: Karten in Städten und Hotels, Bargeld für Streetfood und Märkte — und warum VietQR und MoMo für Besucher schwierig sind.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['vietnam tourist payment', 'vietnam cash or card', 'vietnam atm limit', 'dong notes tips', 'vietqr tourist', 'momo tourist'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam/vietnam-tourist-payment-guide'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam/vietnam-tourist-payment-guide', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const RANKED = [
  { icon: '🥇', stars: 5, en: ['Cash (dong)', 'Essential everywhere — street food, markets, taxis, small shops.'],          de: ['Bargeld (Đồng)', 'Überall unverzichtbar — Streetfood, Märkte, Taxis, kleine Läden.'] },
  { icon: '🥈', stars: 4, en: ['Contactless Visa/Mastercard', 'Hotels, malls, chains, bigger restaurants and tours.'],       de: ['Kontaktlose Visa/Mastercard', 'Hotels, Malls, Ketten, größere Restaurants und Touren.'] },
  { icon: '🥉', stars: 4, en: ['Wise / Revolut', 'ATM and card payments at good rates.'],                                    de: ['Wise / Revolut', 'Geldautomat und Kartenzahlung zu guten Kursen.'] },
  { icon: '🏧', stars: 3, en: ['ATM withdrawals', 'Easy in cities — but expect fees and low per-withdrawal caps.'],         de: ['Abhebungen am Geldautomaten', 'In Städten einfach — aber mit Gebühren und niedrigen Höchstbeträgen rechnen.'] },
];

const CASH_TIPS = [
  { icon: '🔢', en: 'Notes run from 1,000 to 500,000 VND — lots of zeros, count carefully',           de: 'Scheine von 1.000 bis 500.000 VND — viele Nullen, sorgfältig zählen' },
  { icon: '👀', en: 'The 500,000 and 20,000 notes are both blue-ish — double-check before paying',   de: '500.000- und 20.000-Scheine sind beide bläulich — vor dem Bezahlen genau hinsehen' },
  { icon: '🪙', en: 'Keep small notes for street food, parking and tips',                             de: 'Kleine Scheine für Streetfood, Parken und Trinkgeld bereithalten' },
  { icon: '💵', en: 'USD is accepted only in some tourist spots, at poor rates — use dong',          de: 'USD nur an manchen Touristenorten und zu schlechten Kursen — in Đồng zahlen' },
];

const CARD_TIPS = [
  { icon: '💱', en: 'Decline DCC and pay in VND',                                                             de: 'DCC ablehnen und in VND zahlen' },
  { icon: '🏧', en: 'Some ATMs cap withdrawals low (around 2–3M VND) and charge a fee',                      de: 'Manche Geldautomaten haben niedrige Höchstbeträge (etwa 2–3 Mio. VND) und eine Gebühr' },
  { icon: '🏦', en: 'Some banks (TPBank is often mentioned) offer higher limits or lower fees — check on screen', de: 'Manche Banken (oft genannt: TPBank) bieten höhere Limits oder niedrigere Gebühren — am Bildschirm prüfen' },
  { icon: '☀️', en: 'Use bank ATMs, in daytime',                                                             de: 'Bankautomaten nutzen, tagsüber' },
];

const REGIONS = (de: boolean) => [
  { name: de ? 'Hanoi / Ho-Chi-Minh-Stadt' : 'Hanoi / HCMC',         items: de ? ['Malls und Hotels: Karte', 'Streetfood: bar'] : ['Cards in malls and hotels', 'Street food: cash'] },
  { name: 'Hoi An / Da Nang',                                         items: de ? ['Touristenfreundlich, Restaurants mit Karte', 'Märkte: bar'] : ['Tourist-friendly, cards in restaurants', 'Markets: cash'] },
  { name: de ? 'Sapa / Mekong / ländlich' : 'Sapa / Mekong / rural',   items: de ? ['Bargeld zuerst', 'Wenige Geldautomaten — Đồng mitbringen'] : ['Cash-first', 'ATMs scarce — bring dong'] },
  { name: de ? 'Phu Quoc / Inseln' : 'Phu Quoc / islands',             items: de ? ['Resorts kartenfreundlich', 'Kleine Händler: bar'] : ['Resorts card-friendly', 'Small vendors: cash'] },
];

const FAQ_EN: AccordionItem[] = [
  { id: 'faq-1', question: 'Can tourists use VietQR in Vietnam?', answer: 'Not really — VietQR needs a Vietnamese bank account (and banking app). Use cards and cash.' },
  { id: 'faq-2', question: 'Can tourists use MoMo?',              answer: 'Generally no — it needs a Vietnamese bank link and verification. Check current eligibility in the app in case that changes.' },
  { id: 'faq-3', question: 'Do I need cash in Vietnam?',          answer: 'Yes — street food, markets, taxis and small shops are cash.' },
  { id: 'faq-4', question: 'Are cards accepted?',                 answer: 'In hotels, malls and chains, yes; small vendors prefer cash.' },
  { id: 'faq-5', question: 'Should I pay in USD or dong?',        answer: 'Always dong — USD gets poor rates where it is accepted at all.' },
];

const FAQ_DE: AccordionItem[] = [
  { id: 'faq-1', question: 'Können Touristen VietQR in Vietnam nutzen?', answer: 'Eigentlich nicht — VietQR braucht ein vietnamesisches Bankkonto (und eine Banking-App). Nutze Karte und Bargeld.' },
  { id: 'faq-2', question: 'Können Touristen MoMo nutzen?',             answer: 'Im Allgemeinen nicht — MoMo braucht eine Verknüpfung mit einer vietnamesischen Bank und eine Verifizierung. Prüfe die aktuellen Voraussetzungen in der App, falls sich das ändert.' },
  { id: 'faq-3', question: 'Brauche ich in Vietnam Bargeld?',           answer: 'Ja — Streetfood, Märkte, Taxis und kleine Läden laufen bar.' },
  { id: 'faq-4', question: 'Werden Karten akzeptiert?',                 answer: 'In Hotels, Malls und Ketten ja; kleine Händler bevorzugen Bargeld.' },
  { id: 'faq-5', question: 'Soll ich in USD oder Đồng zahlen?',         answer: 'Immer in Đồng — USD bekommt schlechte Kurse, wo er überhaupt angenommen wird.' },
];

function buildJsonLdFaq(items: AccordionItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/vietnam/vietnam-tourist-payment-guide' },
};

export default function VietnamTouristPaymentGuidePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);
  return (
    <>
      <Script id="json-ld-vietnam-tourist-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-vietnam-tourist-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
  );
}

function TipGrid({ items, de }: { items: { icon: string; en: string; de: string }[]; de: boolean }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((it) => (
        <div key={it.en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
          <span className="text-2xl flex-shrink-0">{it.icon}</span>
          <span className="text-sm text-slate-700">{de ? it.de : it.en}</span>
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
          { label: de ? 'Vietnam Reise-Zahlungsguide' : 'Vietnam Tourist Payment Guide' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Vietnam Reise-Zahlungsguide' : 'Vietnam Tourist Payment Guide'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Der ehrliche Guide für internationale Vietnam-Besucher' : 'The honest guide for international visitors to Vietnam'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Quick Answer */}
        <section className="bg-green-50 border border-green-200 rounded-2xl p-6 space-y-2">
          <p className="font-bold text-green-800 text-lg">{de ? 'Kurzantwort' : 'Quick Answer'}</p>
          <ul className="text-sm space-y-1.5">
            <li className="text-green-700">💳 {de ? 'Karten: Hotels, Malls, Ketten, größere Restaurants, Touren' : 'Cards: hotels, malls, chains, bigger restaurants, tours'}</li>
            <li className="text-green-700">💵 {de ? 'Bargeld: unverzichtbar — Streetfood, Märkte, Taxis, kleine Läden, Trinkgeld' : 'Cash: essential — street food, markets, taxis, small shops, tips'}</li>
            <li className="text-green-700">📱 {de ? 'VietQR / MoMo: brauchen ein vietnamesisches Bankkonto — für Touristen meist nicht nutzbar' : 'VietQR / MoMo: need a Vietnamese bank account — generally not for tourists'}</li>
            <li className="text-green-700">🔗 {de ? 'Grenzüberschreitender QR: begrenzt — nicht auf die heimische App verlassen' : "Cross-border QR: limited — don't rely on your home app"}</li>
          </ul>
        </section>

        {/* Why different */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Warum Vietnam anders ist' : 'Why Vietnam is Different'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  Die beliebtesten digitalen Zahlungswege — <strong>VietQR</strong> und <strong>MoMo</strong> —
                  basieren auf einem vietnamesischen Bankkonto. Damit sind sie praktisch Einheimischen und
                  Menschen mit Wohnsitz in Vietnam vorbehalten.
                </p>
                <p>
                  Die <strong>Kartenakzeptanz</strong> ist in Städten, Hotels und Malls gut, bei kleinen Händlern
                  aber lückenhaft. Vietnam ist tief <strong>bargeldorientiert</strong> — besonders beim Streetfood
                  und auf Märkten, also genau dort, wo Reisende am liebsten essen.
                </p>
                <p>
                  Grenzüberschreitender QR ist begrenzt: Es gibt eine Verbindung mit Thailands PromptPay, aber
                  für die meisten Besucher keine verlässliche Option. Und die <strong>Đồng-Scheine</strong>{' '}
                  verwirren anfangs: Ein Kaffee kostet schnell 30.000 oder 50.000 VND, ein Abendessen mehrere
                  Hunderttausend. Die vielen Nullen sind normal — zähl einfach in Ruhe.
                </p>
              </>
            ) : (
              <>
                <p>
                  The most popular digital ways to pay — <strong>VietQR</strong> and <strong>MoMo</strong> — are
                  built on a Vietnamese bank account. That effectively locks them to locals and residents.
                </p>
                <p>
                  <strong>Card acceptance</strong> is good in cities, hotels and malls but patchy with small vendors.
                  Vietnam is deeply <strong>cash-oriented</strong> — especially for street food and markets, which is
                  exactly where travellers love to eat.
                </p>
                <p>
                  Cross-border QR is limited: a link with Thailand&apos;s PromptPay exists, but it isn&apos;t a
                  reliable option for most visitors. And the <strong>dong notes</strong> confuse newcomers at first: a
                  coffee easily costs 30,000 or 50,000 VND, dinner several hundred thousand. The many zeros are
                  normal — just count calmly.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Ranked */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Die besten Zahlungsmethoden für Touristen' : 'Best Payment Methods for Tourists'}</h2>
          <ol className="space-y-3">
            {RANKED.map((m) => {
              const [title, text] = de ? m.de : m.en;
              return (
                <li key={title} className="flex gap-4 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                  <span className="text-2xl flex-shrink-0">{m.icon}</span>
                  <div className="text-sm flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-slate-800">{title}</p>
                      <span aria-label={`${m.stars}/5`}>{'⭐'.repeat(m.stars)}</span>
                    </div>
                    <p className="text-slate-600 mt-0.5">{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="text-sm text-slate-500">
            {de
              ? 'Ausländische QR-Apps funktionieren — wenn überhaupt — nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'Foreign QR apps work — if at all — only at participating merchants; a card is the reliable fallback.'}
          </p>
          <p className="text-sm">
            <Link href="/guides/vietnam/how-to-use-vietqr" className="text-blue-700 font-medium hover:underline">
              {de ? 'Wie VietQR funktioniert →' : 'How VietQR works →'}
            </Link>
          </p>
        </section>

        {/* Cash */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Đồng verstehen (Bargeld-Tipps)' : 'Understanding Dong (Cash Tips)'}</h2>
          <TipGrid items={CASH_TIPS} de={de} />
        </section>

        {/* Cards & ATM */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Karten- und Geldautomaten-Tipps' : 'Cards & ATM Tips'}</h2>
          <TipGrid items={CARD_TIPS} de={de} />
          <p className="text-xs text-slate-400">
            {de ? 'Limits und Gebühren ändern sich und unterscheiden sich je nach Bank und Karte.' : 'Limits and fees change and differ by bank and card.'}
          </p>
        </section>

        {/* Regions */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Regionen' : 'Region Notes'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REGIONS(de).map((r) => (
              <div key={r.name} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-2">{r.name}</h3>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  {r.items.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">FAQ</h2>
          <Accordion items={de ? FAQ_DE : FAQ_EN} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
            {de ? 'Du hast ein vietnamesisches Bankkonto?' : 'Have a Vietnamese bank account?'}
          </p>
          <Link
            href="/vietqr/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#DA251D' }}
          >
            {de ? 'VietQR-Code erstellen →' : 'Generate VietQR Code →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Vietnam' : 'Related in Vietnam'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={de ? 'Wie man VietQR benutzt' : 'How to Use VietQR'}
              url="/guides/vietnam/how-to-use-vietqr"
              description={de ? 'Schritt-für-Schritt-Anleitung' : 'Step-by-step instructions'}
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
            <RelatedToolCard
              icon="🇹🇭"
              name={de ? 'Bezahlen in Thailand' : 'Paying in Thailand'}
              url="/guides/thailand"
              description={de ? 'PromptPay für Touristen' : 'PromptPay for tourists'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
