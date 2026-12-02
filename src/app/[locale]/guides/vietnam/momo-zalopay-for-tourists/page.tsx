import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'MoMo & ZaloPay for Tourists in Vietnam 2026 – Can You Use Them?';
const TITLE_DE = 'MoMo & ZaloPay für Touristen in Vietnam 2026 – Kann man sie nutzen?';
const DESC_EN =
  "Can tourists use MoMo or ZaloPay in Vietnam? Both need a Vietnamese bank account and verification. Here's the honest situation and what works instead.";
const DESC_DE =
  'Können Touristen MoMo oder ZaloPay in Vietnam nutzen? Beide brauchen ein vietnamesisches Bankkonto und eine Verifizierung. Die ehrliche Lage — und was stattdessen funktioniert.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['momo tourist', 'zalopay tourist', 'momo foreigner', 'can tourists use momo', 'vietnam e-wallet tourist', 'momo vs zalopay'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam/momo-zalopay-for-tourists'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam/momo-zalopay-for-tourists', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const COMPARISON = [
  { en: ['Users',          '~31M (largest)',          'Strong #2'],               de: ['Nutzer',            '~31 Mio. (am größten)',     'Starke Nr. 2'] },
  { en: ['Ecosystem',      'Standalone super-app',    'Zalo chat'],               de: ['Ökosystem',         'Eigenständige Super-App',   'Zalo-Messenger'] },
  { en: ['QR / VietQR',    '✅',                      '✅'],                       de: ['QR / VietQR',       '✅',                        '✅'] },
  { en: ['Tourist access', 'Needs VN bank + KYC',     'Needs VN bank + KYC'],     de: ['Zugang Touristen',  'Braucht VN-Bank + KYC',     'Braucht VN-Bank + KYC'] },
];

const ALTERNATIVES = [
  { icon: '💳', en: ['Contactless cards', 'Hotels, malls, chains and bigger restaurants.'],                   de: ['Kontaktlose Karten', 'Hotels, Malls, Ketten und größere Restaurants.'] },
  { icon: '💵', en: ['Cash (dong)', 'Works everywhere — street food, markets, taxis, small shops.'],          de: ['Bargeld (Đồng)', 'Funktioniert überall — Streetfood, Märkte, Taxis, kleine Läden.'] },
  { icon: '🌐', en: ['Wise / Revolut', 'Good rates for ATM withdrawals and card payments.'],                 de: ['Wise / Revolut', 'Gute Kurse für Abhebungen und Kartenzahlungen.'] },
];

const EXPAT_STEPS_EN = [
  'Get a Vietnamese SIM registered in your name (with your passport).',
  'Open a Vietnamese bank account — typically needs your passport and a valid visa or residence card.',
  'Download MoMo or ZaloPay and register with your Vietnamese number.',
  'Link your Vietnamese bank account and complete identity verification in the app.',
  'Check limits and features in the app once verified.',
];
const EXPAT_STEPS_DE = [
  'Vietnamesische SIM auf deinen Namen registrieren (mit Pass).',
  'Vietnamesisches Bankkonto eröffnen — in der Regel mit Pass und gültigem Visum bzw. Aufenthaltskarte.',
  'MoMo oder ZaloPay herunterladen und mit der vietnamesischen Nummer registrieren.',
  'Bankkonto verknüpfen und die Identitätsprüfung in der App abschließen.',
  'Nach der Verifizierung Limits und Funktionen in der App prüfen.',
];

const TIPS = [
  { icon: '🚫', en: "Don't plan your trip around registering as a tourist",      de: 'Plane deine Reise nicht darauf, dich als Tourist registrieren zu können' },
  { icon: '🍜', en: 'Keep cash for street food and markets regardless',          de: 'Bargeld für Streetfood und Märkte so oder so bereithalten' },
  { icon: '🛵', en: "Grab and Be work with cards if you can't get a wallet",      de: 'Grab und Be funktionieren mit Karte, wenn du keine Wallet bekommst' },
  { icon: '🔐', en: 'Never share OTP codes — wallet staff will never ask for them', de: 'Einmalcodes nie weitergeben — Wallet-Mitarbeiter fragen nie danach' },
];

const FAQ_EN: AccordionItem[] = [
  { id: 'faq-1', question: 'Can tourists register for MoMo?',              answer: 'Generally no — MoMo needs a Vietnamese bank account and identity verification. Check current eligibility in the app, but don’t count on it.' },
  { id: 'faq-2', question: 'Does ZaloPay accept foreign cards?',           answer: 'Don’t rely on it. ZaloPay is built around linked Vietnamese bank accounts, and foreign-card options are limited or unavailable — check current eligibility in the app.' },
  { id: 'faq-3', question: 'Do I need a Vietnamese bank account?',         answer: 'For full use of either wallet, yes — plus local verification. That’s why they’re generally not available to short-term tourists.' },
  { id: 'faq-4', question: 'What works instead for tourists?',             answer: 'Contactless cards in hotels, malls and chains; cash (dong) everywhere else; and Wise/Revolut for good ATM and card rates.' },
  { id: 'faq-5', question: 'Can expats use MoMo or ZaloPay?',              answer: 'Usually yes — with a Vietnamese SIM, a Vietnamese bank account and completed verification, expats can register fully.' },
];

const FAQ_DE: AccordionItem[] = [
  { id: 'faq-1', question: 'Können sich Touristen bei MoMo registrieren?', answer: 'Im Allgemeinen nicht — MoMo braucht ein vietnamesisches Bankkonto und eine Identitätsprüfung. Prüfe die aktuellen Voraussetzungen in der App, aber verlass dich nicht darauf.' },
  { id: 'faq-2', question: 'Akzeptiert ZaloPay ausländische Karten?',      answer: 'Verlass dich nicht darauf. ZaloPay ist auf verknüpfte vietnamesische Bankkonten ausgelegt; Optionen für ausländische Karten sind begrenzt oder nicht verfügbar — prüfe die aktuellen Voraussetzungen in der App.' },
  { id: 'faq-3', question: 'Brauche ich ein vietnamesisches Bankkonto?',   answer: 'Für die volle Nutzung beider Wallets ja — plus lokale Verifizierung. Deshalb sind sie für Kurzzeit-Touristen im Allgemeinen nicht verfügbar.' },
  { id: 'faq-4', question: 'Was funktioniert stattdessen für Touristen?',  answer: 'Kontaktlose Karten in Hotels, Malls und Ketten; Bargeld (Đồng) überall sonst; und Wise/Revolut für gute Kurse am Automaten und bei Kartenzahlung.' },
  { id: 'faq-5', question: 'Können Expats MoMo oder ZaloPay nutzen?',      answer: 'Meist ja — mit vietnamesischer SIM, vietnamesischem Bankkonto und abgeschlossener Verifizierung können sich Expats vollständig registrieren.' },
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/vietnam/momo-zalopay-for-tourists' },
};

export default function MoMoZaloPayForTouristsPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);
  return (
    <>
      <Script id="json-ld-momo-zalopay-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-momo-zalopay-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#DA251D' }}>
            {i + 1}
          </div>
          <p className="text-sm text-slate-700 pt-1">{text}</p>
        </li>
      ))}
    </ol>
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
          { label: de ? 'MoMo & ZaloPay für Touristen' : 'MoMo & ZaloPay for Tourists' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'MoMo & ZaloPay für Touristen' : 'MoMo & ZaloPay for Tourists'}
        </h1>
        <p className="text-lg text-slate-500">
          {de
            ? 'Vietnams führende E-Wallets — und warum sie für Besucher schwierig sind'
            : "Vietnam's top e-wallets — and why they're hard for visitors"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Honest situation */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Die ehrliche Lage' : 'The Honest Situation'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  <strong>MoMo</strong> ist Vietnams dominierende E-Wallet mit rund 31 Millionen Nutzern. Damit
                  zahlt man per QR, überweist Geld, begleicht Rechnungen und bucht alles Mögliche in der App —
                  von Kinotickets bis zum Handyguthaben.
                </p>
                <p>
                  <strong>ZaloPay</strong> ist die Nummer zwei und eng mit <strong>Zalo</strong> verknüpft, dem
                  in Vietnam allgegenwärtigen Messenger. Geld schicken geht dort so einfach wie eine Nachricht.
                </p>
                <p>
                  Beide brauchen ein <strong>vietnamesisches Bankkonto</strong> und eine{' '}
                  <strong>Verifizierung</strong> (Ausweis, lokale Telefonnummer). Für Kurzzeit-Touristen ist das
                  im Allgemeinen nicht erreichbar.
                </p>
                <p>
                  Prüfe die aktuellen Voraussetzungen in der App — Regeln können sich ändern —, aber plane nicht
                  damit. Und wenn es nicht klappt: <strong>Karte + Bargeld decken alles ab</strong>, was du als
                  Tourist brauchst.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>MoMo</strong> is Vietnam&apos;s dominant e-wallet with around 31 million users. People use
                  it to pay by QR, transfer money, pay bills and book all sorts of things in the app — from cinema
                  tickets to phone top-ups.
                </p>
                <p>
                  <strong>ZaloPay</strong> is number two and tightly linked to <strong>Zalo</strong>, the messenger
                  that&apos;s everywhere in Vietnam. Sending money there is as easy as sending a message.
                </p>
                <p>
                  Both require a <strong>Vietnamese bank account</strong> and <strong>verification</strong>{' '}
                  (national ID, local phone number). That&apos;s generally out of reach for short-term tourists.
                </p>
                <p>
                  Check current eligibility in the app — rules can change — but don&apos;t count on it. And if it
                  doesn&apos;t work out: <strong>cards + cash cover everything</strong> you need as a tourist.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Comparison */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">MoMo vs ZaloPay</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200"></th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">MoMo</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">ZaloPay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON.map((r) => {
                  const [feature, a, b] = de ? r.de : r.en;
                  return (
                    <tr key={feature} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-700">{feature}</td>
                      <td className="px-4 py-3 text-slate-600">{a}</td>
                      <td className="px-4 py-3 text-slate-600">{b}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400">
            {de
              ? 'Nutzerzahlen sind Schätzungen; Funktionen und Voraussetzungen ändern sich.'
              : 'User numbers are estimates; features and requirements change.'}
          </p>
          <p className="text-sm">
            <Link href="/guides/vietnam/vietqr-explained" className="text-blue-700 font-medium hover:underline">
              {de ? 'Wie VietQR funktioniert →' : 'How VietQR works →'}
            </Link>
          </p>
        </section>

        {/* What works instead */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was stattdessen zuverlässig funktioniert' : 'What Reliably Works Instead'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ALTERNATIVES.map((a) => {
              const [title, text] = de ? a.de : a.en;
              return (
                <div key={title} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-1">
                  <p className="font-semibold text-slate-900">{a.icon} {title}</p>
                  <p className="text-sm text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
          <p className="text-sm text-slate-500">
            {de
              ? 'Ausländische QR-Apps funktionieren in Vietnam — wenn überhaupt — nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'Foreign QR apps work in Vietnam — if at all — only at participating merchants; a card is the reliable fallback.'}
          </p>
        </section>

        {/* Expats */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Wenn du in Vietnam lebst (Expats)' : 'If You Live in Vietnam (Expats)'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Mit vietnamesischem Bankkonto und Aufenthaltsstatus kannst du MoMo und ZaloPay in der Regel vollständig nutzen. Der übliche Ablauf:'
              : 'With a Vietnamese bank account and residence, you can usually register MoMo and ZaloPay fully. The usual route:'}
          </p>
          <StepList steps={de ? EXPAT_STEPS_DE : EXPAT_STEPS_EN} />
          <p className="text-sm text-slate-500">
            {de
              ? 'Anforderungen der Banken und Apps unterscheiden sich und ändern sich — prüfe den aktuellen Stand bei Bank und App.'
              : 'Bank and app requirements differ and change — check the current details with the bank and in the app.'}
          </p>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Tipps' : 'Tips'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map((t) => (
              <div key={t.en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{t.icon}</span>
                <span className="text-sm text-slate-700">{de ? t.de : t.en}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Häufige Fragen' : 'FAQ'}</h2>
          <Accordion items={de ? FAQ_DE : FAQ_EN} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
            {de ? 'Was Touristen wirklich brauchen' : 'What tourists really need'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Karten, Bargeld, Geldautomaten und die Đồng-Scheine — der komplette Überblick für deine Reise.'
              : 'Cards, cash, ATMs and dong notes — the complete overview for your trip.'}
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
              icon="✈️"
              name={de ? 'Bargeldlos reisen' : 'Cashless Travel Vietnam'}
              url="/guides/vietnam/cashless-travel-vietnam"
              description={de ? 'Von Hanoi bis zum Mekong' : 'From Hanoi to the Mekong'}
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
