import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Paying in Cancún & Riviera Maya 2026 – Cards, Cash & Tipping Guide';
const TITLE_DE = 'Bezahlen in Cancún & Riviera Maya 2026 – Karten, Bargeld & Trinkgeld';
const DESC_EN =
  'How to pay in Cancún, Playa del Carmen and Tulum: contactless cards everywhere, when you need pesos, tipping customs, and why to always pay in pesos not USD.';
const DESC_DE =
  'So bezahlst du in Cancún, Playa del Carmen und Tulum: kontaktlose Karten fast überall, wann du Pesos brauchst, Trinkgeld-Regeln und warum du immer in Pesos statt USD zahlen solltest.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['paying in cancun', 'cancun usd or pesos', 'riviera maya tipping', 'tulum cash or card', 'playa del carmen payment', 'cancun atm tips'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico/cashless-travel-cancun'),
    openGraph: buildOpenGraph(locale, '/guides/mexico/cashless-travel-cancun', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CARD_PLACES = [
  { icon: '🏨', en: 'Resorts and hotels',                          de: 'Resorts und Hotels' },
  { icon: '🍽️', en: 'Restaurants',                                 de: 'Restaurants' },
  { icon: '🎢', en: 'Big tour operators (Xcaret, Xel-Há)',         de: 'Große Touranbieter (Xcaret, Xel-Há)' },
  { icon: '🤿', en: 'Dive shops',                                  de: 'Tauchschulen' },
  { icon: '🛍️', en: 'Malls (La Isla, Luxury Avenue)',              de: 'Einkaufszentren (La Isla, Luxury Avenue)' },
  { icon: '🛒', en: 'Supermarkets (Chedraui, Walmart)',            de: 'Supermärkte (Chedraui, Walmart)' },
  { icon: '💊', en: 'Pharmacies',                                  de: 'Apotheken' },
];

const CASH_PLACES = [
  { icon: '⛱️', en: 'Beach club loungers and beach vendors',       de: 'Liegen im Beach Club und Strandverkäufer' },
  { icon: '🚐', en: 'Colectivos (shared vans)',                    de: 'Colectivos (Sammelbusse)' },
  { icon: '🚕', en: 'Small taxis',                                 de: 'Kleine Taxis' },
  { icon: '🌮', en: 'Street food and local markets',               de: 'Streetfood und lokale Märkte' },
  { icon: '🙏', en: 'Tips',                                        de: 'Trinkgeld' },
  { icon: '💧', en: 'Some cenote entry fees',                      de: 'Manche Cenote-Eintritte' },
  { icon: '🧺', en: 'Small vendors',                               de: 'Kleine Händler' },
];

const TIPPING = [
  { en: ['Restaurants',          '10–15% (check if service is already included)'], de: ['Restaurants',            '10–15 % (prüfen, ob Service schon enthalten ist)'] },
  { en: ['Tour guides',          '~10% or 100–200 MXN'],                           de: ['Reiseleiter',            '~10 % oder 100–200 MXN'] },
  { en: ['Housekeeping',         '20–50 MXN per day'],                             de: ['Zimmerreinigung',        '20–50 MXN pro Tag'] },
  { en: ['Bellhop',              '20–50 MXN per bag'],                             de: ['Gepäckträger',           '20–50 MXN pro Gepäckstück'] },
  { en: ['Taxi',                 'Round up'],                                      de: ['Taxi',                   'Aufrunden'] },
  { en: ['Beach / pool waiter',  '20–50 MXN per round'],                           de: ['Strand- / Poolkellner',  '20–50 MXN pro Runde'] },
];

const GETTING_AROUND = (de: boolean) => [
  { title: de ? '✈️ Flughafen (CUN) → Hotel' : '✈️ Airport (CUN) → hotel', items: de ? ['Vorgebuchter Transfer (per Karte)', 'Oder offizielles Flughafentaxi'] : ['Pre-booked transfer (card)', 'Or an official airport taxi'] },
  { title: de ? '🚌 ADO-Busse' : '🚌 ADO buses',                              items: de ? ['Karte wird akzeptiert', 'Gut für Playa del Carmen, Tulum, Bacalar'] : ['Card accepted', 'Good for Playa del Carmen, Tulum, Bacalar'] },
  { title: '🚐 Colectivos',                                                     items: de ? ['Nur bar', 'Kleine Peso-Scheine bereithalten'] : ['Cash only', 'Keep small peso notes'] },
  { title: '🚗 Uber',                                                           items: de ? ['In Cancún verfügbar', 'Status kann sich ändern — Alternative einplanen'] : ['Available in Cancún', 'Status can change — have a backup'] },
  { title: de ? '🚙 Mietwagen' : '🚙 Rental car',                              items: de ? ['Zahlung per Karte', 'Bargeld für Maut und Parken'] : ['Paid by card', 'Keep cash for tolls and parking'] },
];

const AREAS = (de: boolean) => [
  { name: de ? 'Cancún Hotelzone' : 'Cancún Hotel Zone',  items: de ? ['Komplett kartenfreundlich'] : ['Fully card-friendly'] },
  { name: 'Playa del Carmen',                            items: de ? ['5th Avenue: Karten weit verbreitet', 'Straßenverkäufer: bar'] : ['5th Avenue: cards widely accepted', 'Street vendors: cash'] },
  { name: 'Tulum',                                       items: de ? ['Kartenfreundlich, aber teuer', 'Beach Clubs: Karte + etwas Bargeld'] : ['Card-friendly but pricey', 'Beach clubs: card + some cash'] },
  { name: 'Cozumel / Isla Mujeres',                      items: de ? ['Im Ort Karten', 'Bargeld für Kleinigkeiten'] : ['Cards in town', 'Cash for small things'] },
  { name: 'Puerto Morelos',                              items: de ? ['Restaurants meist Karte', 'Kleine Läden oft bar'] : ['Restaurants mostly card', 'Small shops often cash'] },
  { name: 'Bacalar',                                     items: de ? ['Stärker bargeldorientiert', 'Vorher Pesos abheben'] : ['More cash-oriented', 'Withdraw pesos beforehand'] },
];

const SAFETY_TIPS = [
  { icon: '🏦', en: 'Use ATMs inside banks — not standalone beachfront machines (higher skimming risk)', de: 'Geldautomaten in Banken nutzen — keine freistehenden Geräte am Strand (höheres Skimming-Risiko)' },
  { icon: '🚫', en: 'Decline DCC on every terminal and ATM',                                          de: 'DCC an jedem Terminal und Geldautomaten ablehnen' },
  { icon: '🪙', en: 'Keep small peso notes for tips and colectivos',                                  de: 'Kleine Peso-Scheine für Trinkgeld und Colectivos bereithalten' },
  { icon: '💱', en: 'Avoid airport money exchange counters',                                          de: 'Wechselstuben am Flughafen meiden' },
];

const FAQ_EN: AccordionItem[] = [
  { id: 'faq-1', question: 'Should I pay in USD or pesos in Cancún?', answer: 'Pesos. Many places accept USD but at poor exchange rates. Paying in pesos — by card or cash — typically saves around 5–10%. On card terminals, decline DCC and choose MXN.' },
  { id: 'faq-2', question: 'Do I need cash in Cancún and the Riviera Maya?', answer: 'Yes, some. Resorts, restaurants and big tour operators take cards, but colectivos, small taxis, beach vendors, street food, some cenotes and tips need pesos.' },
  { id: 'faq-3', question: 'How much should I tip?', answer: 'Around 10–15% in restaurants (check if service is included), ~10% or 100–200 MXN for tour guides, 20–50 MXN per day for housekeeping. Tip in pesos — USD coins can’t be exchanged.' },
  { id: 'faq-4', question: 'Are there ATM fees?', answer: 'Mexican ATMs usually charge a fee per withdrawal, and your home bank may add its own. Use ATMs inside banks, decline the conversion offer, and withdraw larger amounts less often.' },
  { id: 'faq-5', question: 'Can I use Uber in Cancún?', answer: 'Uber is available in Cancún, but its status in the region can change. Have a backup: official taxis, pre-booked transfers or ADO buses.' },
];

const FAQ_DE: AccordionItem[] = [
  { id: 'faq-1', question: 'Soll ich in Cancún in USD oder Pesos zahlen?', answer: 'In Pesos. Viele Orte akzeptieren USD, aber zu schlechten Kursen. Wer in Pesos zahlt — per Karte oder bar — spart typischerweise etwa 5–10 %. Am Kartenterminal DCC ablehnen und MXN wählen.' },
  { id: 'faq-2', question: 'Brauche ich in Cancún und an der Riviera Maya Bargeld?', answer: 'Ja, etwas. Resorts, Restaurants und große Touranbieter nehmen Karten, aber Colectivos, kleine Taxis, Strandverkäufer, Streetfood, manche Cenoten und Trinkgeld brauchen Pesos.' },
  { id: 'faq-3', question: 'Wie viel Trinkgeld ist üblich?', answer: 'Etwa 10–15 % im Restaurant (prüfen, ob Service enthalten ist), ~10 % oder 100–200 MXN für Reiseleiter, 20–50 MXN pro Tag für die Zimmerreinigung. Trinkgeld in Pesos — USD-Münzen lassen sich nicht umtauschen.' },
  { id: 'faq-4', question: 'Fallen Gebühren am Geldautomaten an?', answer: 'Mexikanische Automaten verlangen meist eine Gebühr pro Abhebung, und deine Bank kann eigene Gebühren berechnen. Automaten in Banken nutzen, Umrechnung ablehnen und seltener größere Beträge abheben.' },
  { id: 'faq-5', question: 'Kann ich in Cancún Uber nutzen?', answer: 'Uber ist in Cancún verfügbar, sein Status in der Region kann sich aber ändern. Plane eine Alternative ein: offizielle Taxis, vorgebuchte Transfers oder ADO-Busse.' },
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/mexico/cashless-travel-cancun' },
};

export default function CashlessTravelCancunPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);
  return (
    <>
      <Script id="json-ld-cancun-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-cancun-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
  );
}

function IconGrid({ items, de }: { items: { icon: string; en: string; de: string }[]; de: boolean }) {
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

function CardList({ cards }: { cards: { title: string; items: string[] }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {cards.map((c) => (
        <div key={c.title} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
          <h3 className="font-semibold text-slate-900">{c.title}</h3>
          <ul className="text-xs text-slate-600 space-y-1.5">
            {c.items.map((item) => <li key={item}>• {item}</li>)}
          </ul>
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
          { label: de ? 'Mexiko' : 'Mexico', href: '/guides/mexico' },
          { label: 'Cancún & Riviera Maya' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <div className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full border" style={{ backgroundColor: '#f0fdf4', color: '#006847', borderColor: '#bbf7d0' }}>
          🏖️ Cancún / Riviera Maya
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Bezahlen in Cancún & an der Riviera Maya' : 'Paying in Cancún & the Riviera Maya'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Karten, Bargeld und Trinkgeld — der komplette Guide für Quintana Roo' : 'Cards, cash and tipping — the complete guide for Quintana Roo'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Why different */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Warum diese Region anders ist' : 'Why This Region Is Different'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  Die Riviera Maya in Quintana Roo ist die meistbesuchte Urlaubsregion Mexikos — mit enorm
                  vielen Gästen aus den USA, Kanada und Europa. Entsprechend <strong>kartenfreundlich</strong>{' '}
                  ist sie: Resorts, Restaurants und Touranbieter nehmen fast überall kontaktlose Karten.
                </p>
                <p>
                  Viele Orte akzeptieren auch <strong>US-Dollar — aber zu schlechten Kursen</strong>. Zahl
                  deshalb immer in Pesos. Und auch hier brauchst du <strong>Bargeld</strong>: für
                  Strandverkäufer, Colectivos, kleine Taxis und Trinkgeld.
                </p>
                <p>
                  Dieser Guide gilt für Cancún, Playa del Carmen, Tulum, Isla Mujeres, Cozumel, Puerto
                  Morelos und Bacalar.
                </p>
              </>
            ) : (
              <>
                <p>
                  The Riviera Maya in Quintana Roo is Mexico&apos;s most-visited tourist zone — with huge
                  numbers of visitors from the US, Canada and Europe. That makes it very{' '}
                  <strong>card-friendly</strong>: resorts, restaurants and tour operators take contactless
                  cards almost everywhere.
                </p>
                <p>
                  Many places also accept <strong>US dollars — but at poor rates</strong>. So always pay in
                  pesos. And you still need <strong>cash</strong> here: for beach vendors, colectivos,
                  small taxis and tips.
                </p>
                <p>
                  This guide covers Cancún, Playa del Carmen, Tulum, Isla Mujeres, Cozumel, Puerto Morelos
                  and Bacalar.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Peso vs USD */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Peso vs. USD — der häufigste Fehler' : 'Peso vs USD — The #1 Tourist Mistake'}</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2 text-sm text-amber-900">
            <p className="font-bold">⚠️ {de ? 'Immer in Pesos zahlen' : 'Always pay in pesos'}</p>
            <ul className="space-y-1.5">
              <li>• {de ? 'Viele Orte nennen Preise in USD oder nehmen Dollar — zu schlechten Kursen.' : 'Many places quote or accept USD — at bad rates.'}</li>
              <li>• {de ? 'In Pesos zahlen (Karte oder bar) spart typischerweise etwa 5–10 %.' : 'Paying in pesos (card or cash) typically saves around 5–10%.'}</li>
              <li>• {de ? 'Am Terminal: DCC ablehnen, MXN wählen.' : 'On terminals: decline DCC, choose MXN.'}</li>
              <li>• {de ? 'Am Geldautomaten: Pesos abheben und die Umrechnung ablehnen.' : 'At ATMs: withdraw pesos and decline the conversion.'}</li>
            </ul>
          </div>
        </section>

        {/* Card */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Wo du mit Karte zahlen kannst' : 'Where You Can Pay by Card'}</h2>
          <IconGrid items={CARD_PLACES} de={de} />
        </section>

        {/* Cash */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Wo du Bargeld brauchst' : 'Where You Need Cash'}</h2>
          <IconGrid items={CASH_PLACES} de={de} />
        </section>

        {/* Tipping */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Trinkgeld an der Riviera Maya (Propinas)' : 'Tipping in the Riviera Maya (Propinas)'}</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {(de ? ['Wer', 'Üblich'] : ['Who', 'Typical']).map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TIPPING.map((r) => {
                  const [who, amount] = de ? r.de : r.en;
                  return (
                    <tr key={who} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-700">{who}</td>
                      <td className="px-4 py-3 text-slate-600">{amount}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            {de
              ? 'Trinkgeld in Pesos geben — USD-Münzen sind für Empfänger nutzlos, weil sie sich nicht umtauschen lassen.'
              : 'Tip in pesos — USD coins are useless to the recipient because they can’t be exchanged.'}
          </p>
        </section>

        {/* Getting around */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Unterwegs' : 'Getting Around'}</h2>
          <CardList cards={GETTING_AROUND(de)} />
        </section>

        {/* Areas */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Die Orte im Überblick' : 'Area Notes'}</h2>
          <CardList cards={AREAS(de).map((a) => ({ title: a.name, items: a.items }))} />
        </section>

        {/* Safety */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Geld- und Sicherheitstipps' : 'Money & Safety Tips'}</h2>
          <IconGrid items={SAFETY_TIPS} de={de} />
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">FAQ</h2>
          <Accordion items={de ? FAQ_DE : FAQ_EN} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <p className="font-semibold text-lg" style={{ color: '#14532d' }}>
            {de ? 'Du reist auch ins Landesinnere?' : 'Travelling beyond the coast?'}
          </p>
          <Link
            href="/guides/mexico"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#006847' }}
          >
            {de ? 'Zum Mexiko-Guide →' : 'Read the Mexico guide →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Mexiko' : 'Related in Mexico'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="✈️"
              name={de ? 'Bargeldlos reisen in Mexiko' : 'Cashless Travel Mexico'}
              url="/guides/mexico/cashless-travel-mexico"
              description={de ? 'Karten, Apps und Bargeld nach Stadt' : 'Cards, apps and cash by city'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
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
          </div>
        </section>

      </div>
    </div>
  );
}
