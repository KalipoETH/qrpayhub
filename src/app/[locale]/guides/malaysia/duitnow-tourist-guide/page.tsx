import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'DuitNow for Tourists in Malaysia 2026 – Can Foreigners Use It?';
const TITLE_DE = 'DuitNow für Touristen in Malaysia 2026 – Können Ausländer es nutzen?';
const DESC_EN =
  "Can tourists use DuitNow in Malaysia? Visitors from Singapore, Thailand and Indonesia can pay via cross-border QR. Touch 'n Go eWallet works for everyone else.";
const DESC_DE =
  "Können Touristen DuitNow in Malaysia nutzen? Besucher aus Singapur, Thailand und Indonesien bezahlen per grenzüberschreitendem QR. Für alle anderen gibt es die Touch 'n Go eWallet.";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['duitnow tourist', 'can foreigners use duitnow', 'touch n go tourist', 'duitnow cross-border', 'malaysia payment tourist'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia/duitnow-tourist-guide'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia/duitnow-tourist-guide', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

function Flag({ code, className = '' }: { code: string; className?: string }) {
  return (
    <span
      className={`fi fi-${code} ${className}`}
      style={{ width: '1.2em', height: '0.9em', display: 'inline-block', backgroundSize: 'cover', borderRadius: '2px', verticalAlign: 'middle' }}
    />
  );
}

const CROSS_BORDER = [
  { flag: 'sg', en: 'Singapore', de: 'Singapur',   system: 'PayNow',    apps: 'DBS PayLah!, OCBC, UOB',   fx: 'SGD → MYR', stars: 5 },
  { flag: 'th', en: 'Thailand',  de: 'Thailand',   system: 'PromptPay', apps: 'Bangkok Bank, KBank, SCB', fx: 'THB → MYR', stars: 4 },
  { flag: 'id', en: 'Indonesia', de: 'Indonesien', system: 'QRIS',      apps: 'GoPay, OVO, Dana',         fx: 'IDR → MYR', stars: 4 },
];

const TNG_SETUP_EN = [
  "Download the Touch 'n Go eWallet app (iOS or Android)",
  'Register with your phone number and complete verification',
  'Top up — check which reload methods currently work for you',
  'Scan DuitNow QR codes or pay tolls, parking and transit',
];
const TNG_SETUP_DE = [
  "Touch-'n-Go-eWallet-App herunterladen (iOS oder Android)",
  'Mit deiner Handynummer registrieren und die Verifizierung abschließen',
  'Aufladen — prüfen, welche Auflademethoden aktuell für dich funktionieren',
  'DuitNow-QR-Codes scannen oder Maut, Parken und Nahverkehr bezahlen',
];

const WESTERN_OPTIONS = [
  {
    icon: '📱',
    en: ["Touch 'n Go eWallet", 'Best all-round option — works at DuitNow merchants.'],
    de: ["Touch 'n Go eWallet", 'Beste Allround-Option — funktioniert bei DuitNow-Händlern.'],
  },
  {
    icon: '💳',
    en: ['Contactless Visa/Mastercard', 'Widely accepted in malls, hotels and chains.'],
    de: ['Kontaktlose Visa/Mastercard', 'In Einkaufszentren, Hotels und Ketten breit akzeptiert.'],
  },
  {
    icon: '💳',
    en: ['Wise / Revolut', 'Great exchange rates — for card payments and ATM withdrawals.'],
    de: ['Wise / Revolut', 'Sehr gute Wechselkurse — für Kartenzahlungen und Geldautomaten.'],
  },
  {
    icon: '💵',
    en: ['Cash (MYR)', 'Useful for mamak stalls, markets and small vendors.'],
    de: ['Bargeld (MYR)', 'Praktisch für Mamak-Stände, Märkte und kleine Händler.'],
  },
];

const TIPS = [
  { icon: '🚗', en: 'Grab covers rides and food delivery — and accepts cards',                          de: 'Grab deckt Fahrten und Essenslieferung ab — und akzeptiert Karten' },
  { icon: '🍢', en: "Mamak stalls and night markets (pasar malam) often prefer cash or Touch 'n Go",   de: "Mamak-Stände und Nachtmärkte (Pasar Malam) bevorzugen oft Bargeld oder Touch 'n Go" },
  { icon: '🛣️', en: "Tolls and parking: Touch 'n Go is the standard",                                  de: "Maut und Parken: Touch 'n Go ist der Standard" },
  { icon: '💵', en: 'Keep some small cash for rural areas',                                            de: 'Etwas Kleingeld für ländliche Gegenden bereithalten' },
];

const FAQ_EN: AccordionItem[] = [
  {
    id: 'faq-1',
    question: 'Can I register DuitNow as a tourist?',
    answer: "Full DuitNow needs a Malaysian bank account. But cross-border QR, Touch 'n Go eWallet and cards cover everything you need as a visitor.",
  },
  {
    id: 'faq-2',
    question: 'Which app is best for tourists in Malaysia?',
    answer: "Touch 'n Go eWallet — it is widely accepted and usable by tourists. Check the current reload options for foreign cards before you rely on it.",
  },
  {
    id: 'faq-3',
    question: 'Can ASEAN tourists use their home app?',
    answer: 'Yes. Apps from Singapore (PayNow), Thailand (PromptPay) and Indonesia (QRIS) can scan DuitNow QR codes at participating merchants; a card is the reliable fallback.',
  },
  {
    id: 'faq-4',
    question: 'Do I need cash in Malaysia?',
    answer: "Some. Mamak stalls, night markets and small vendors often prefer cash or Touch 'n Go, especially outside the big cities.",
  },
  {
    id: 'faq-5',
    question: 'Do contactless cards work widely?',
    answer: 'Yes, in malls, hotels and chains. Smaller vendors usually prefer QR payments or cash.',
  },
];

const FAQ_DE: AccordionItem[] = [
  {
    id: 'faq-1',
    question: 'Kann ich mich als Tourist für DuitNow registrieren?',
    answer: "Vollwertiges DuitNow braucht ein malaysisches Bankkonto. Grenzüberschreitender QR, die Touch 'n Go eWallet und Karten decken aber alles ab, was du als Besucher brauchst.",
  },
  {
    id: 'faq-2',
    question: 'Welche App ist für Touristen in Malaysia am besten?',
    answer: "Die Touch 'n Go eWallet — sie wird breit akzeptiert und ist für Touristen nutzbar. Prüfe vorher die aktuellen Auflademöglichkeiten mit ausländischen Karten.",
  },
  {
    id: 'faq-3',
    question: 'Können ASEAN-Touristen ihre heimische App nutzen?',
    answer: 'Ja. Apps aus Singapur (PayNow), Thailand (PromptPay) und Indonesien (QRIS) können DuitNow-QR-Codes bei teilnehmenden Händlern scannen; eine Karte ist der zuverlässige Plan B.',
  },
  {
    id: 'faq-4',
    question: 'Brauche ich in Malaysia Bargeld?',
    answer: "Etwas. Mamak-Stände, Nachtmärkte und kleine Händler bevorzugen oft Bargeld oder Touch 'n Go — besonders außerhalb der großen Städte.",
  },
  {
    id: 'faq-5',
    question: 'Funktionieren kontaktlose Karten überall?',
    answer: 'In Einkaufszentren, Hotels und Ketten ja. Kleinere Händler bevorzugen meist QR-Zahlungen oder Bargeld.',
  },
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/malaysia/duitnow-tourist-guide' },
};

export default function DuitNowTouristGuidePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);

  return (
    <>
      <Script id="json-ld-duitnow-tourist-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-duitnow-tourist-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div
            className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: '#CC0001' }}
          >
            {i + 1}
          </div>
          <p className="text-sm text-slate-700 pt-1">{text}</p>
        </li>
      ))}
    </ol>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: 'Malaysia', href: '/guides/malaysia' },
          { label: locale === 'de' ? 'DuitNow Touristen-Guide' : 'DuitNow Tourist Guide' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'DuitNow Touristen-Guide' : 'DuitNow Tourist Guide'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Der ehrliche Guide für internationale Malaysia-Besucher'
            : 'The honest guide for international visitors to Malaysia'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Quick Answer Box */}
        <section className="bg-green-50 border border-green-200 rounded-2xl p-6 space-y-2">
          <p className="font-bold text-green-800 text-lg">
            {locale === 'de' ? 'Kurzantwort' : 'Quick Answer'}
          </p>
          <ul className="text-sm space-y-1.5">
            <li className="text-green-700">✅ {locale === 'de' ? 'Direkt per heimischer App: Singapur, Thailand, Indonesien (teilnehmende Händler)' : 'Directly via home app: Singapore, Thailand, Indonesia (participating merchants)'}</li>
            <li className="text-green-700">📱 {locale === 'de' ? "Touch 'n Go eWallet: die erste Wahl für alle anderen Touristen" : "Touch 'n Go eWallet: the go-to app for other tourists"}</li>
            <li className="text-green-700">💳 {locale === 'de' ? 'Karten: in Einkaufszentren, Hotels und Ketten breit akzeptiert' : 'Cards: widely accepted in malls, hotels and chains'}</li>
          </ul>
        </section>

        {/* Cross-Border Countries */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Grenzüberschreitende Länder im Detail' : 'Cross-Border Countries in Detail'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Malaysia hat DuitNow QR mit mehreren Nachbarländern verknüpft. Besucher aus diesen Ländern scannen DuitNow-QR-Codes bei teilnehmenden Händlern mit ihrer gewohnten App – der Betrag wird in MYR angezeigt und automatisch umgerechnet.'
              : 'Malaysia has linked DuitNow QR with several neighbouring countries. Visitors from these countries scan DuitNow QR codes at participating merchants with their usual app — the amount is shown in MYR and converted automatically.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CROSS_BORDER.map((c) => (
              <div key={c.flag} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                  <Flag code={c.flag} className="text-xl" />
                  {locale === 'de' ? c.de : c.en} <span className="text-slate-500 font-normal">({c.system})</span>
                </h3>
                <span className="text-sm block" aria-label={`${c.stars}/5`}>{'⭐'.repeat(c.stars)}</span>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li>• Apps: {c.apps}</li>
                  <li>• {locale === 'de' ? 'Umrechnung' : 'Conversion'}: {c.fx}</li>
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500">
            {locale === 'de'
              ? 'Tipp: Nicht jeder Händler ist bereits für ausländische Apps freigeschaltet. Klappt der Scan nicht, ist eine Karte der zuverlässige Plan B.'
              : 'Tip: not every merchant is enabled for foreign apps yet. If a scan fails, a card is the reliable fallback.'}
          </p>
        </section>

        {/* Touch 'n Go */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "Touch 'n Go eWallet — das Arbeitstier für Touristen" : "Touch 'n Go eWallet — The Tourist Workhorse"}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {locale === 'de' ? (
              <>
                <p>
                  Die <strong>Touch &apos;n Go eWallet</strong> ist Malaysias beliebteste E-Wallet mit
                  über 18 Millionen Nutzern. Weil sie an DuitNow angeschlossen ist, funktioniert sie
                  praktisch überall, wo ein DuitNow-QR-Code hängt — vom Mamak-Stand bis zur Mall.
                </p>
                <p>
                  Dazu kommt, was Malaysia besonders macht: Mit Touch &apos;n Go bezahlst du auch{' '}
                  <strong>Maut, Parken und öffentliche Verkehrsmittel</strong>. Für Mietwagen-Fahrer
                  ist das fast unverzichtbar.
                </p>
                <p>
                  <strong>Aufladen:</strong> über ein malaysisches Bankkonto, über einige Methoden mit
                  ausländischer Karte oder bar an der Kasse bei 7-Eleven oder 99 Speedmart. Die
                  Möglichkeiten für ausländische Karten ändern sich — prüfe die aktuellen
                  Voraussetzungen, bevor du dich darauf verlässt.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>Touch &apos;n Go eWallet</strong> is Malaysia&apos;s most popular e-wallet with
                  18M+ users. Because it is connected to DuitNow, it works virtually everywhere a
                  DuitNow QR code is shown — from mamak stalls to malls.
                </p>
                <p>
                  On top of that comes what makes Malaysia special: Touch &apos;n Go also pays for{' '}
                  <strong>tolls, parking and public transport</strong>. For anyone driving a rental car
                  it&apos;s almost essential.
                </p>
                <p>
                  <strong>Reloading:</strong> via a Malaysian bank account, through some foreign-card
                  methods, or with cash at the counter in 7-Eleven or 99 Speedmart. Options for foreign
                  cards change over time — check the current eligibility before relying on it.
                </p>
              </>
            )}
          </div>
          <h3 className="text-lg font-semibold text-slate-800 pt-2">
            {locale === 'de' ? 'Einrichtung' : 'Setup'}
          </h3>
          <StepList steps={locale === 'de' ? TNG_SETUP_DE : TNG_SETUP_EN} />
        </section>

        {/* Western Tourists */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Für westliche Touristen (USA, UK, EU, AU)' : 'For Western Tourists (US, UK, EU, AU)'}
          </h2>
          <ol className="space-y-3">
            {WESTERN_OPTIONS.map((o, i) => {
              const [title, text] = locale === 'de' ? o.de : o.en;
              return (
                <li key={title} className="flex gap-4 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
                    style={{ backgroundColor: '#CC0001' }}
                  >
                    {i + 1}
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-slate-800">{o.icon} {title}</p>
                    <p className="text-slate-600 mt-0.5">{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Malaysia-Tipps für Touristen' : 'Malaysia Tips for Tourists'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map(({ icon, en, de }) => (
              <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{icon}</span>
                <span className="text-sm text-slate-700">{locale === 'de' ? de : en}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">FAQ</h2>
          <Accordion items={locale === 'de' ? FAQ_DE : FAQ_EN} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Bist du Händler in Malaysia?' : 'Are you a merchant in Malaysia?'}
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
              icon="📖"
              name={locale === 'de' ? 'Wie man DuitNow benutzt' : 'How to Use DuitNow'}
              url="/guides/malaysia/how-to-use-duitnow"
              description={locale === 'de' ? 'Schritt-für-Schritt-Anleitung' : 'Step-by-step instructions'}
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
            <RelatedToolCard
              icon="🇸🇬"
              name={locale === 'de' ? 'Bezahlen in Singapur' : 'Paying in Singapore'}
              url="/guides/singapore"
              description={locale === 'de' ? 'PayNow & SGQR für Touristen' : 'PayNow & SGQR for tourists'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
