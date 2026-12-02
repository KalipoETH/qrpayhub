import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Mexico Tourist Payment Guide 2026 – Cards, Apps & Cash Explained';
const TITLE_DE = 'Mexiko Reise-Zahlungsguide 2026 – Karten, Apps & Bargeld erklärt';
const DESC_EN =
  'What tourists really need to pay in Mexico: contactless cards everywhere, Mercado Pago for QR and online, and cash for street food. Honest, practical advice.';
const DESC_DE =
  'Was Touristen zum Bezahlen in Mexiko wirklich brauchen: kontaktlose Karten fast überall, Mercado Pago für QR und online, Bargeld für Streetfood. Ehrliche, praktische Tipps.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['mexico tourist payment', 'paying in mexico tourist', 'mercado pago tourist', 'mexico cash or card', 'codi tourist', 'mexico tipping'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico/mexico-tourist-payment-guide'),
    openGraph: buildOpenGraph(locale, '/guides/mexico/mexico-tourist-payment-guide', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const RANKED = [
  { icon: '🥇', stars: 5, en: ['Contactless Visa/Mastercard', 'Accepted almost everywhere in cities and tourist areas.'],                       de: ['Kontaktlose Visa/Mastercard', 'In Städten und Urlaubsregionen fast überall akzeptiert.'] },
  { icon: '🥈', stars: 5, en: ['Wise / Revolut card', 'Great MXN rates and low fees — for card payments and ATM withdrawals.'],                  de: ['Wise- / Revolut-Karte', 'Sehr gute MXN-Kurse und niedrige Gebühren — für Kartenzahlungen und Geldautomaten.'] },
  { icon: '🥉', stars: 4, en: ['Mercado Pago', 'QR payments and online checkout; foreign-card acceptance varies.'],                               de: ['Mercado Pago', 'QR-Zahlungen und Online-Checkout; Akzeptanz ausländischer Karten variiert.'] },
  { icon: '💵', stars: 4, en: ['Cash (pesos)', 'Street food, markets and tips.'],                                                                de: ['Bargeld (Pesos)', 'Streetfood, Märkte und Trinkgeld.'] },
  { icon: '🏧', stars: 3, en: ['ATM withdrawals', 'Use bank ATMs and decline DCC.'],                                                             de: ['Abhebungen am Geldautomaten', 'Bankautomaten nutzen und DCC ablehnen.'] },
];

const CARD_TIPS = [
  { icon: '💱', en: 'Always pay in MXN — decline Dynamic Currency Conversion (DCC)', de: 'Immer in MXN bezahlen — Dynamic Currency Conversion (DCC) ablehnen' },
  { icon: '🗣️', en: '"¿Crédito o débito?" — tell them which card type you have',     de: '"¿Crédito o débito?" — sag, welche Kartenart du hast' },
  { icon: '📶', en: 'Contactless is widely supported in cities',                     de: 'Kontaktlos wird in Städten breit unterstützt' },
  { icon: '🏷️', en: 'Most places add no card fee; a few small vendors are cash-only', de: 'Die meisten verlangen keine Kartengebühr; einige kleine Händler nehmen nur bar' },
];

const CASH_TIPS = [
  { icon: '🏦', en: "Withdraw or exchange pesos — don't rely on USD (only accepted in some tourist zones, at poor rates)", de: 'Pesos abheben oder tauschen — nicht auf USD verlassen (nur in manchen Touristenzonen akzeptiert, zu schlechten Kursen)' },
  { icon: '🪙', en: 'Keep small notes and coins for tacos, tips and taxis',                                                de: 'Kleine Scheine und Münzen für Tacos, Trinkgeld und Taxis bereithalten' },
  { icon: '🍽️', en: 'Tipping (propina): around 10–15% in restaurants',                                                    de: 'Trinkgeld (Propina): etwa 10–15 % im Restaurant' },
];

const SAFETY_TIPS = [
  { icon: '🏧', en: 'Use ATMs inside banks or malls, in daylight',                       de: 'Geldautomaten in Banken oder Einkaufszentren nutzen, bei Tageslicht' },
  { icon: '🚗', en: 'Prefer Uber/DiDi over hailing cabs — card-based and fair prices',    de: 'Uber/DiDi statt Straßentaxi — Kartenzahlung und faire Preise' },
  { icon: '🔍', en: 'Watch for card skimming — use contactless where possible',           de: 'Auf Skimming achten — wo möglich kontaktlos zahlen' },
  { icon: '🚫', en: 'Decline DCC every time',                                             de: 'DCC jedes Mal ablehnen' },
];

const FAQ_EN: AccordionItem[] = [
  { id: 'faq-1', question: 'Can tourists use CoDi in Mexico?', answer: 'Not really — CoDi needs a Mexican bank account. Use cards, Mercado Pago, or cash.' },
  { id: 'faq-2', question: 'Is Mexico cashless-friendly?',     answer: 'Cities and tourist areas are card-friendly; street vendors and small towns still prefer cash.' },
  { id: 'faq-3', question: "What's the best app for tourists?", answer: 'Mercado Pago for QR and online; otherwise a contactless card covers most things.' },
  { id: 'faq-4', question: 'Should I pay in USD or pesos?',    answer: 'Always pesos. Paying in USD or accepting DCC gives you a worse rate.' },
  { id: 'faq-5', question: 'Do I need cash in Mexico?',        answer: 'Yes — for street food, markets, taxis and tips. Cards for the rest.' },
];

const FAQ_DE: AccordionItem[] = [
  { id: 'faq-1', question: 'Können Touristen CoDi in Mexiko nutzen?',   answer: 'Eigentlich nicht — CoDi braucht ein mexikanisches Bankkonto. Nutze Karten, Mercado Pago oder Bargeld.' },
  { id: 'faq-2', question: 'Ist Mexiko bargeldlos-freundlich?',         answer: 'Städte und Urlaubsregionen sind kartenfreundlich; Straßenhändler und kleine Orte bevorzugen weiterhin Bargeld.' },
  { id: 'faq-3', question: 'Was ist die beste App für Touristen?',      answer: 'Mercado Pago für QR und online; ansonsten deckt eine kontaktlose Karte das meiste ab.' },
  { id: 'faq-4', question: 'Soll ich in USD oder Pesos bezahlen?',      answer: 'Immer in Pesos. Wer in USD zahlt oder DCC akzeptiert, bekommt einen schlechteren Kurs.' },
  { id: 'faq-5', question: 'Brauche ich in Mexiko Bargeld?',            answer: 'Ja — für Streetfood, Märkte, Taxis und Trinkgeld. Für den Rest die Karte.' },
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/mexico/mexico-tourist-payment-guide' },
};

export default function MexicoTouristPaymentGuidePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);

  return (
    <>
      <Script id="json-ld-mexico-tourist-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-mexico-tourist-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
  );
}

function TipGrid({ items, locale }: { items: { icon: string; en: string; de: string }[]; locale: 'en' | 'de' }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map(({ icon, en, de }) => (
        <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
          <span className="text-2xl flex-shrink-0">{icon}</span>
          <span className="text-sm text-slate-700">{locale === 'de' ? de : en}</span>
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
          { label: de ? 'Mexiko Reise-Zahlungsguide' : 'Mexico Tourist Payment Guide' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Mexiko Reise-Zahlungsguide' : 'Mexico Tourist Payment Guide'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Der ehrliche Guide für internationale Mexiko-Besucher' : 'The honest guide for international visitors to Mexico'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Quick Answer Box */}
        <section className="bg-green-50 border border-green-200 rounded-2xl p-6 space-y-2">
          <p className="font-bold text-green-800 text-lg">{de ? 'Kurzantwort' : 'Quick Answer'}</p>
          <ul className="text-sm space-y-1.5">
            <li className="text-green-700">💳 {de ? 'Karten: funktionieren fast überall — nimm eine kontaktlose Visa/Mastercard mit' : 'Cards: work almost everywhere — bring a contactless Visa/Mastercard'}</li>
            <li className="text-green-700">📱 {de ? 'Mercado Pago: die nützlichste App (QR + online), ausländische Karten variieren' : 'Mercado Pago: most useful app (QR + online), foreign cards vary'}</li>
            <li className="text-green-700">💵 {de ? 'Bargeld: unverzichtbar für Streetfood, Märkte, Taxis und Trinkgeld' : 'Cash: essential for street food, markets, taxis, tips'}</li>
            <li className="text-green-700">🔗 {de ? 'Grenzüberschreitender QR: in Mexiko praktisch kein Thema (anders als in Asien)' : 'Cross-border QR: not really a thing in Mexico (unlike Asia)'}</li>
          </ul>
        </section>

        {/* Why Mexico is Different */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Warum Mexiko anders ist' : 'Why Mexico is Different'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  Wer aus Thailand, Singapur oder Malaysia kommt, ist an QR-Codes an jeder Ecke gewöhnt —
                  und an die Möglichkeit, sie bei teilnehmenden Händlern mit der heimischen Banking-App zu
                  scannen. In Mexiko gibt es <strong>kein vergleichbares grenzüberschreitendes
                  QR-Netzwerk</strong>.
                </p>
                <p>
                  Dafür ist die <strong>Kartenakzeptanz hoch</strong>, besonders in Städten und
                  Urlaubsregionen. Das offizielle QR-System <strong>CoDi</strong> wird wenig genutzt und
                  setzt ohnehin ein mexikanisches Bankkonto voraus — als Tourist solltest du dich nicht
                  darauf verlassen.
                </p>
                <p>
                  Die QR-Lücke füllt <strong>Mercado Pago</strong>: online und bei vielen Händlern, die
                  einen Mercado-Pago-QR oder ein Mercado-Pago-Terminal haben. Und außerhalb von Malls und
                  Ketten bleibt <strong>Bargeld</strong> wichtig — vom Taco-Stand bis zum Colectivo.
                </p>
              </>
            ) : (
              <>
                <p>
                  If you&apos;re coming from Thailand, Singapore or Malaysia, you&apos;re used to QR codes
                  on every corner — and to scanning them with your home banking app at participating
                  merchants. Mexico has <strong>no comparable cross-border QR network</strong>.
                </p>
                <p>
                  Instead, <strong>card acceptance is high</strong>, especially in cities and tourist
                  areas. The official QR system, <strong>CoDi</strong>, is underused and requires a
                  Mexican bank account anyway — as a tourist, don&apos;t rely on it.
                </p>
                <p>
                  <strong>Mercado Pago</strong> fills the QR gap: online and at many merchants that have
                  a Mercado Pago QR or terminal. And outside malls and chains, <strong>cash</strong>{' '}
                  remains important — from taco stands to colectivos.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Ranked methods */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Die besten Zahlungsmethoden für Touristen' : 'Best Payment Methods for Tourists'}
          </h2>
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
        </section>

        {/* Cards */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Karten in Mexiko — was du wissen solltest' : 'Cards in Mexico — What to Know'}
          </h2>
          <TipGrid items={CARD_TIPS} locale={locale} />
        </section>

        {/* Cash */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Bargeld-Tipps' : 'Cash Tips'}
          </h2>
          <TipGrid items={CASH_TIPS} locale={locale} />
        </section>

        {/* Safety */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Sicherheits- und Zahlungstipps' : 'Safety & Payment Tips'}
          </h2>
          <TipGrid items={SAFETY_TIPS} locale={locale} />
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">FAQ</h2>
          <Accordion items={de ? FAQ_DE : FAQ_EN} />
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
              icon="📖"
              name={de ? 'Wie man in Mexiko bezahlt' : 'How to Pay in Mexico'}
              url="/guides/mexico/how-to-pay-in-mexico"
              description={de ? 'Schritt-für-Schritt-Anleitung' : 'Step-by-step instructions'}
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
              icon="🇧🇷"
              name={de ? 'Bezahlen in Brasilien' : 'Paying in Brazil'}
              url="/guides/brazil"
              description={de ? 'PIX für Touristen' : 'PIX for tourists'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
