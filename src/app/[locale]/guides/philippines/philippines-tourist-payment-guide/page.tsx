import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Philippines Tourist Payment Guide 2026 – GCash, Cards & Cash';
const TITLE_DE = 'Philippinen Reise-Zahlungsguide 2026 – GCash, Karten & Bargeld';
const DESC_EN =
  'What tourists really need to pay in the Philippines: cards in malls, cash for jeepneys and sari-sari stores, and GCash if you can register. Honest, practical advice.';
const DESC_DE =
  'Was Touristen zum Bezahlen auf den Philippinen wirklich brauchen: Karten in Malls, Bargeld für Jeepneys und Sari-Sari-Läden und GCash, wenn du dich registrieren kannst. Ehrliche, praktische Tipps.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['philippines tourist payment', 'gcash tourist', 'philippines cash or card', 'philippines atm fee', 'paying in the philippines'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines/philippines-tourist-payment-guide'),
    openGraph: buildOpenGraph(locale, '/guides/philippines/philippines-tourist-payment-guide', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const RANKED = [
  { icon: '🥇', stars: 4, en: ['Contactless Visa/Mastercard', 'Malls, hotels, chains and bigger restaurants.'],                  de: ['Kontaktlose Visa/Mastercard', 'Malls, Hotels, Ketten und größere Restaurants.'] },
  { icon: '🥈', stars: 5, en: ['Cash (pesos)', 'Works everywhere — essential for transport and small vendors.'],                   de: ['Bargeld (Pesos)', 'Funktioniert überall — unverzichtbar für Transport und kleine Händler.'] },
  { icon: '🥉', stars: 4, en: ['Wise / Revolut card', 'ATM and card payments at good rates.'],                                      de: ['Wise- / Revolut-Karte', 'Geldautomat und Kartenzahlung zu guten Kursen.'] },
  { icon: '📱', stars: 3, en: ['GCash / Maya', 'Very useful if you can register — eligibility varies.'],                            de: ['GCash / Maya', 'Sehr nützlich, wenn du dich registrieren kannst — Voraussetzungen variieren.'] },
  { icon: '🏧', stars: 3, en: ['ATM withdrawals', 'Use bank ATMs; expect a withdrawal fee for foreign cards.'],                     de: ['Abhebungen am Geldautomaten', 'Bankautomaten nutzen; mit einer Gebühr für ausländische Karten rechnen.'] },
];

const CASH_TIPS = [
  { icon: '🪙', en: 'Keep small notes and coins for jeepneys, tricycles and sari-sari stores', de: 'Kleine Scheine und Münzen für Jeepneys, Tricycles und Sari-Sari-Läden bereithalten' },
  { icon: '💵', en: '₱20–₱100 notes are the daily workhorses',                                 de: '₱20–₱100-Scheine sind die Alltagshelden' },
  { icon: '🚻', en: 'Many small fees (restrooms, parking) are cash',                            de: 'Viele kleine Gebühren (Toiletten, Parken) sind bar' },
  { icon: '🍽️', en: 'Tipping: ~10% in restaurants if there is no service charge',              de: 'Trinkgeld: ~10 % im Restaurant, wenn keine Servicegebühr berechnet wird' },
];

const CARD_TIPS = [
  { icon: '🏬', en: 'Malls and chains: contactless widely accepted',                           de: 'Malls und Ketten: kontaktlos breit akzeptiert' },
  { icon: '💱', en: 'Decline DCC and pay in PHP',                                              de: 'DCC ablehnen und in PHP zahlen' },
  { icon: '🏧', en: 'ATMs charge a withdrawal fee for foreign cards (often around ₱200–250)', de: 'Geldautomaten verlangen für ausländische Karten eine Gebühr (oft etwa ₱200–250)' },
  { icon: '🏦', en: 'BPI, BDO and UnionBank ATMs are reliable — withdraw larger amounts less often', de: 'BPI-, BDO- und UnionBank-Automaten sind zuverlässig — seltener größere Beträge abheben' },
];

const REGIONS = (de: boolean) => [
  { name: de ? 'Manila & Cebu' : 'Manila & Cebu',                  items: de ? ['In Malls Karte und GCash', 'Transport: bar'] : ['Card and GCash friendly in malls', 'Cash for transport'] },
  { name: 'Boracay / Palawan / Siargao',                           items: de ? ['Resorts kartenfreundlich', 'Kleine Händler: bar'] : ['Resorts card-friendly', 'Small vendors: cash'] },
  { name: de ? 'Ländlich & kleine Inseln' : 'Rural & islands',     items: de ? ['Bargeld zuerst', 'Genug Pesos mitnehmen — Geldautomaten können rar sein'] : ['Cash-first', 'Bring enough pesos — ATMs can be scarce'] },
];

const FAQ_EN: AccordionItem[] = [
  { id: 'faq-1', question: 'Can tourists use GCash in the Philippines?', answer: 'Sometimes — registration needs a Philippine number/ID and eligibility varies. Check current eligibility in the app, and have cards and cash as the reliable options.' },
  { id: 'faq-2', question: 'Do I need cash in the Philippines?',       answer: 'Yes — jeepneys, tricycles, markets and sari-sari stores are cash.' },
  { id: 'faq-3', question: 'Are cards widely accepted?',               answer: 'In malls, hotels and chains, yes; small vendors prefer cash or GCash.' },
  { id: 'faq-4', question: "Can I use my home country's QR app?",      answer: "Cross-border QR is limited here — don't rely on it. If it works at all, it's only at participating merchants; a card is the reliable fallback." },
  { id: 'faq-5', question: "What's the best card for the Philippines?", answer: 'A contactless Visa/Mastercard; Wise/Revolut for good ATM rates.' },
];

const FAQ_DE: AccordionItem[] = [
  { id: 'faq-1', question: 'Können Touristen GCash auf den Philippinen nutzen?', answer: 'Manchmal — die Registrierung braucht eine philippinische Nummer bzw. einen Ausweis, und die Voraussetzungen variieren. Prüfe sie aktuell in der App und halte Karte und Bargeld als zuverlässige Optionen bereit.' },
  { id: 'faq-2', question: 'Brauche ich auf den Philippinen Bargeld?',         answer: 'Ja — Jeepneys, Tricycles, Märkte und Sari-Sari-Läden laufen bar.' },
  { id: 'faq-3', question: 'Werden Karten breit akzeptiert?',                  answer: 'In Malls, Hotels und Ketten ja; kleine Händler bevorzugen Bargeld oder GCash.' },
  { id: 'faq-4', question: 'Kann ich die QR-App aus meinem Heimatland nutzen?', answer: 'Grenzüberschreitender QR ist hier begrenzt — verlass dich nicht darauf. Wenn überhaupt, dann nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.' },
  { id: 'faq-5', question: 'Welche Karte ist für die Philippinen am besten?',  answer: 'Eine kontaktlose Visa/Mastercard; Wise/Revolut für gute Kurse am Geldautomaten.' },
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/philippines/philippines-tourist-payment-guide' },
};

export default function PhilippinesTouristPaymentGuidePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);
  return (
    <>
      <Script id="json-ld-philippines-tourist-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-philippines-tourist-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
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
          { label: de ? 'Philippinen' : 'Philippines', href: '/guides/philippines' },
          { label: de ? 'Philippinen Reise-Zahlungsguide' : 'Philippines Tourist Payment Guide' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Philippinen Reise-Zahlungsguide' : 'Philippines Tourist Payment Guide'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Der ehrliche Guide für internationale Philippinen-Besucher' : 'The honest guide for international visitors to the Philippines'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Quick Answer */}
        <section className="bg-green-50 border border-green-200 rounded-2xl p-6 space-y-2">
          <p className="font-bold text-green-800 text-lg">{de ? 'Kurzantwort' : 'Quick Answer'}</p>
          <ul className="text-sm space-y-1.5">
            <li className="text-green-700">💳 {de ? 'Karten: in Malls, Hotels, Ketten und größeren Restaurants' : 'Cards: work in malls, hotels, chains, bigger restaurants'}</li>
            <li className="text-green-700">💵 {de ? 'Bargeld: unverzichtbar — Jeepneys, Tricycles, Märkte, Sari-Sari, Trinkgeld' : 'Cash: essential — jeepneys, tricycles, markets, sari-sari, tips'}</li>
            <li className="text-green-700">📱 {de ? 'GCash/Maya: nützlich, wenn du dich registrieren kannst (Voraussetzungen variieren)' : 'GCash/Maya: useful if you can register (eligibility varies)'}</li>
            <li className="text-green-700">🔗 {de ? 'Grenzüberschreitender QR: begrenzt — nicht auf die heimische App verlassen' : "Cross-border QR: limited — don't rely on your home app"}</li>
          </ul>
        </section>

        {/* Why different */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Warum die Philippinen anders sind' : 'Why the Philippines is Different'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  Lokal dominiert <strong>GCash</strong> — aber eine Registrierung als Tourist ist nicht
                  garantiert. Die <strong>Kartenakzeptanz</strong> ist in Städten und Malls gut, bei kleinen
                  Händlern aber lückenhaft.
                </p>
                <p>
                  Die <strong>Bargeldkultur</strong> ist stark, besonders beim Transport und in den kleinen
                  Nachbarschaftsläden. Grenzüberschreitender QR ist weniger entwickelt als in Thailand oder
                  Singapur.
                </p>
                <p>
                  Die gute Nachricht: <strong>Englisch</strong> ist weit verbreitet — Preise erfragen, nach dem
                  Kartenterminal fragen oder Wechselgeld klären ist einfach.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>GCash</strong> dominates locally — but tourist registration isn&apos;t guaranteed.{' '}
                  <strong>Card acceptance</strong> is good in cities and malls but patchy with small vendors.
                </p>
                <p>
                  <strong>Cash culture</strong> is strong, especially for transport and neighbourhood stores.
                  Cross-border QR is less developed than in Thailand or Singapore.
                </p>
                <p>
                  The good news: <strong>English</strong> is widely spoken — asking prices, asking for the
                  card terminal or sorting out change is easy.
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
          <p className="text-sm">
            <Link href="/guides/philippines/how-to-use-gcash" className="text-blue-700 font-medium hover:underline">
              {de ? 'Wie man GCash benutzt →' : 'How to use GCash →'}
            </Link>
          </p>
        </section>

        {/* Cash */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Bargeld-Tipps' : 'Cash Tips'}</h2>
          <TipGrid items={CASH_TIPS} de={de} />
        </section>

        {/* Cards & ATM */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Karten- und Geldautomaten-Tipps' : 'Cards & ATM Tips'}</h2>
          <TipGrid items={CARD_TIPS} de={de} />
        </section>

        {/* Regions */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Inseln und Regionen' : 'Island / Region Notes'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
            {de ? 'Bist du Händler auf den Philippinen?' : 'Are you a merchant in the Philippines?'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Wir erstellen keine QR-Ph-Codes von Grund auf — deine Bank oder dein E-Wallet stellt sie aus (in GCash oder Maya: „Receive“ / „My QR“). Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
              : 'We don\'t create QR Ph codes from scratch — your bank or e-wallet issues them (in GCash or Maya: "Receive" / "My QR"). Our tool adds a fixed amount to the code you already have. Test with a small amount first.'}
          </p>
          <Link
            href="/qr-ph/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#0038A8' }}
          >
            {de ? 'Betrag zu deinem QR Ph hinzufügen →' : 'Add an amount to your QR Ph →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu den Philippinen' : 'Related in the Philippines'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={de ? 'Wie man GCash benutzt' : 'How to Use GCash'}
              url="/guides/philippines/how-to-use-gcash"
              description={de ? 'Schritt-für-Schritt-Anleitung' : 'Step-by-step instructions'}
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
