import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Mercado Pago for Tourists in Mexico 2026 – Setup & How to Use';
const TITLE_DE = 'Mercado Pago für Touristen in Mexiko 2026 – Einrichtung & Nutzung';
const DESC_EN =
  'Mercado Pago is the most useful payment app for tourists in Mexico. How to set it up, add an international card, and pay by QR at Mexican merchants.';
const DESC_DE =
  'Mercado Pago ist die nützlichste Bezahl-App für Touristen in Mexiko. So richtest du sie ein, hinterlegst eine internationale Karte und bezahlst per QR bei mexikanischen Händlern.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['mercado pago tourist', 'mercado pago foreign card', 'mercado pago mexico', 'mercado pago qr', 'mercado pago setup', 'mercado pago vs codi'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico/mercado-pago-for-tourists'),
    openGraph: buildOpenGraph(locale, '/guides/mexico/mercado-pago-for-tourists', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const CAN_DO = [
  { icon: '🛒', en: 'Pay by QR at Mercado Pago merchants',          de: 'Per QR bei Mercado-Pago-Händlern bezahlen' },
  { icon: '🛍️', en: 'Online checkouts (MercadoLibre and beyond)',   de: 'Online-Checkouts (MercadoLibre und mehr)' },
  { icon: '💳', en: 'Virtual / physical card (where available)',    de: 'Virtuelle / physische Karte (wo verfügbar)' },
  { icon: '💸', en: 'Transfers within the platform',                de: 'Überweisungen innerhalb der Plattform' },
];

const SETUP_STEPS_EN = [
  'Download Mercado Pago (iOS / Android)',
  'Register with email and phone — support for foreign phone numbers varies',
  'Add an international Visa/Mastercard — acceptance varies, so check in the app',
  'Verify your identity if prompted',
  'Scan a Mercado Pago QR at the counter to pay',
];
const SETUP_STEPS_DE = [
  'Mercado Pago herunterladen (iOS / Android)',
  'Mit E-Mail und Telefon registrieren — Unterstützung ausländischer Nummern variiert',
  'Internationale Visa/Mastercard hinterlegen — die Akzeptanz variiert, also in der App prüfen',
  'Identität bestätigen, falls verlangt',
  'Mercado-Pago-QR an der Kasse scannen und bezahlen',
];

const COMPARE = [
  { en: ['Tourist-usable', 'Often (varies)',               'No',          'Yes'],        de: ['Für Touristen nutzbar', 'Oft (variiert)',                 'Nein',        'Ja'] },
  { en: ['QR payments',    '✅',                            '✅ (rare)',   '—'],          de: ['QR-Zahlungen',          '✅',                              '✅ (selten)', '—'] },
  { en: ['Acceptance',     'Wide online, growing offline', 'Limited',     'Very wide'],  de: ['Akzeptanz',             'Online breit, offline wachsend',  'Begrenzt',    'Sehr breit'] },
  { en: ['Needs MX bank',  'No',                           'Yes',         'No'],         de: ['MX-Bankkonto nötig',    'Nein',                            'Ja',          'Nein'] },
];

const TIPS = [
  { icon: '💳', en: 'Keep a contactless card as your primary method — Mercado Pago is a useful extra', de: 'Kontaktlose Karte als Hauptmethode — Mercado Pago ist ein nützliches Extra' },
  { icon: '🎟️', en: 'Great for online bookings: tours, tickets, MercadoLibre orders',                 de: 'Praktisch für Online-Buchungen: Touren, Tickets, MercadoLibre-Bestellungen' },
  { icon: '💱', en: 'Decline DCC on any card payment or top-up — always pay in MXN',                  de: 'Bei jeder Kartenzahlung oder Aufladung DCC ablehnen — immer in MXN zahlen' },
  { icon: '🔐', en: 'Turn on app lock / biometrics and keep the app updated',                         de: 'App-Sperre / Biometrie aktivieren und die App aktuell halten' },
];

const FAQ_EN: AccordionItem[] = [
  { id: 'faq-1', question: 'Can tourists really use Mercado Pago in Mexico?', answer: 'Often, yes — many visitors register and pay with an international card. But support for foreign phone numbers and cards varies, so check the current eligibility in the app and keep a physical card as the reliable fallback.' },
  { id: 'faq-2', question: 'Does Mercado Pago accept foreign cards?',          answer: 'Many international Visa and Mastercard cards can be added, but acceptance varies by card, issuer and merchant. If your card is rejected, pay by card directly at the terminal instead.' },
  { id: 'faq-3', question: 'Is Mercado Pago better than CoDi for tourists?',  answer: 'Yes. CoDi requires a Mexican bank account enrolled in SPEI, so tourists can’t use it. Mercado Pago works without a Mexican bank account and is far more commonly seen at merchants.' },
  { id: 'faq-4', question: 'Can I use the same Mercado Pago account across countries?', answer: 'Mercado Pago operates separate country platforms (Mexico, Brazil, Argentina and others). An account is generally tied to the country it was created in, so don’t assume one account works everywhere — check in the app.' },
  { id: 'faq-5', question: 'Is Mercado Pago safe?',                          answer: 'Mercado Pago is a large, regulated fintech owned by MercadoLibre. Use app lock and biometrics, only scan QR codes at the counter, and check the merchant name and amount before confirming.' },
];

const FAQ_DE: AccordionItem[] = [
  { id: 'faq-1', question: 'Können Touristen Mercado Pago in Mexiko wirklich nutzen?', answer: 'Oft ja — viele Besucher registrieren sich und zahlen mit internationaler Karte. Die Unterstützung ausländischer Telefonnummern und Karten variiert aber; prüfe die aktuellen Voraussetzungen in der App und halte eine physische Karte als zuverlässigen Plan B bereit.' },
  { id: 'faq-2', question: 'Akzeptiert Mercado Pago ausländische Karten?',             answer: 'Viele internationale Visa- und Mastercard-Karten lassen sich hinterlegen, die Akzeptanz variiert aber je nach Karte, Bank und Händler. Wird deine Karte abgelehnt, bezahle direkt mit der Karte am Terminal.' },
  { id: 'faq-3', question: 'Ist Mercado Pago für Touristen besser als CoDi?',          answer: 'Ja. CoDi setzt ein mexikanisches, für SPEI registriertes Bankkonto voraus — Touristen können es nicht nutzen. Mercado Pago funktioniert ohne mexikanisches Bankkonto und ist bei Händlern deutlich häufiger zu sehen.' },
  { id: 'faq-4', question: 'Kann ich dasselbe Mercado-Pago-Konto in mehreren Ländern nutzen?', answer: 'Mercado Pago betreibt getrennte Länderplattformen (Mexiko, Brasilien, Argentinien und weitere). Ein Konto ist in der Regel an das Land gebunden, in dem es angelegt wurde — geh nicht davon aus, dass es überall funktioniert, und prüfe es in der App.' },
  { id: 'faq-5', question: 'Ist Mercado Pago sicher?',                                 answer: 'Mercado Pago ist ein großes, reguliertes Fintech von MercadoLibre. Nutze App-Sperre und Biometrie, scanne QR-Codes nur an der Kasse und prüfe Händlername und Betrag vor dem Bestätigen.' },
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/mexico/mercado-pago-for-tourists' },
};

export default function MercadoPagoForTouristsPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);
  return (
    <>
      <Script id="json-ld-mercado-pago-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-mercado-pago-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#006847' }}>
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
          { label: de ? 'Mexiko' : 'Mexico', href: '/guides/mexico' },
          { label: de ? 'Mercado Pago für Touristen' : 'Mercado Pago for Tourists' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'Mercado Pago für Touristen in Mexiko' : 'Mercado Pago for Tourists in Mexico'}
        </h1>
        <p className="text-lg text-slate-500">
          {de
            ? 'Lateinamerikas größtes Fintech — das QR-Arbeitstier für Touristen'
            : "Latin America's biggest fintech — the tourist's QR workhorse"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is Mercado Pago */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was ist Mercado Pago?' : 'What is Mercado Pago?'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  <strong>Mercado Pago</strong> ist der Fintech-Arm von <strong>MercadoLibre</strong> —
                  oft als „Amazon Lateinamerikas“ bezeichnet. Mercado Pago ist in Mexiko, Argentinien,
                  Brasilien, Kolumbien und Chile riesig.
                </p>
                <p>
                  Die App vereint digitale Wallet, QR-Zahlungen im Laden, Online-Checkout und — je nach
                  Land und Konto — eine eigene Karte. In Mexiko siehst du den hellblauen Mercado-Pago-QR
                  oder ein Mercado-Pago-Kartenterminal an vielen Kassen, vom Café bis zum kleinen Laden.
                </p>
                <p>
                  Für Touristen ist Mercado Pago die nützlichste Ergänzung zur Karte, weil die App{' '}
                  <strong>kein mexikanisches Bankkonto</strong> voraussetzt — anders als CoDi. Aber:
                  Registrierung mit ausländischer Nummer und Hinterlegen ausländischer Karten klappen nicht
                  bei jedem. Prüfe die aktuellen Voraussetzungen, bevor du dich darauf verlässt.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>Mercado Pago</strong> is the fintech arm of <strong>MercadoLibre</strong> — often
                  called &ldquo;Latin America&apos;s Amazon&rdquo;. Mercado Pago is huge in Mexico,
                  Argentina, Brazil, Colombia and Chile.
                </p>
                <p>
                  The app combines a digital wallet, in-store QR payments, online checkout and — depending
                  on country and account — its own card. In Mexico you&apos;ll see the light-blue Mercado
                  Pago QR or a Mercado Pago card terminal at many counters, from cafés to small shops.
                </p>
                <p>
                  For tourists, Mercado Pago is the most useful complement to a card because it{' '}
                  <strong>doesn&apos;t require a Mexican bank account</strong> — unlike CoDi. But
                  registering with a foreign number and adding a foreign card don&apos;t work for everyone.
                  Check the current eligibility before relying on it.
                </p>
              </>
            )}
          </div>
        </section>

        {/* What you can do */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Was du mit Mercado Pago in Mexiko machen kannst' : 'What You Can Do With Mercado Pago in Mexico'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CAN_DO.map(({ icon, en, de: deText }) => (
              <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{icon}</span>
                <span className="text-sm text-slate-700 font-medium">{de ? deText : en}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Setup */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'So richten Touristen Mercado Pago ein' : 'How Tourists Set Up Mercado Pago'}
          </h2>
          <StepList steps={de ? SETUP_STEPS_DE : SETUP_STEPS_EN} />
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Ob ausländische Telefonnummern und Karten akzeptiert werden, kann sich ändern und hängt von Karte und Bank ab. Richte die App am besten vor der Reise ein — und halte eine physische Karte als zuverlässigen Plan B bereit.'
              : 'Whether foreign phone numbers and cards are accepted can change and depends on your card and bank. Ideally set the app up before your trip — and keep a physical card as the reliable fallback.'}
          </div>
        </section>

        {/* Comparison */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Mercado Pago vs CoDi vs Karte' : 'Mercado Pago vs CoDi vs Cards'}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {['', 'Mercado Pago', 'CoDi', de ? 'Kontaktlose Karte' : 'Contactless Card'].map((h, i) => (
                    <th key={i} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARE.map((r) => {
                  const row = de ? r.de : r.en;
                  return (
                    <tr key={row[0]} className="hover:bg-slate-50">
                      {row.map((cell, i) => (
                        <td key={i} className={i === 0 ? 'px-4 py-3 font-semibold text-slate-700' : 'px-4 py-3 text-slate-600'}>{cell}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Where accepted */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Wo Mercado Pago akzeptiert wird' : 'Where Mercado Pago is Accepted'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Online sehr breit — auf MercadoLibre und bei vielen mexikanischen Shops, Ticket- und Tour-Anbietern. Offline bei vielen Geschäften und Restaurants, die den Mercado-Pago-QR zeigen. Die Akzeptanz wächst, ist aber nicht flächendeckend: Eine Karte deckt weiterhin am meisten ab, und an Straßenständen bleibt Bargeld üblich.'
              : 'Online, very widely — on MercadoLibre and at many Mexican shops, ticket and tour providers. Offline, at many shops and restaurants that display the Mercado Pago QR. Acceptance is growing but not universal: a card still covers the most ground, and cash remains the norm at street stalls.'}
          </p>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Tipps' : 'Tips'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map(({ icon, en, de: deText }) => (
              <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{icon}</span>
                <span className="text-sm text-slate-700">{de ? deText : en}</span>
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
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <p className="font-semibold text-lg" style={{ color: '#14532d' }}>
            {de ? 'Du planst deine Mexiko-Reise?' : 'Planning your trip to Mexico?'}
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
              icon="✈️"
              name={de ? 'Bargeldlos reisen in Mexiko' : 'Cashless Travel Mexico'}
              url="/guides/mexico/cashless-travel-mexico"
              description={de ? 'Karten, Apps und Bargeld nach Stadt' : 'Cards, apps and cash by city'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📱"
              name={de ? 'CoDi erklärt' : 'CoDi Explained'}
              url="/guides/mexico/codi-explained"
              description={de ? 'Mexikos offizielles QR-System' : "Mexico's official QR system"}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
