import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'PayNow for Tourists in Singapore 2026 – Can Foreigners Use It?';
const TITLE_DE = 'PayNow für Touristen in Singapur 2026 – Können Ausländer es nutzen?';
const DESC_EN =
  'Can tourists use PayNow in Singapore? Visitors from Malaysia, Thailand, Indonesia and India can pay via cross-border QR with their home apps. Full guide.';
const DESC_DE =
  'Können Touristen PayNow in Singapur nutzen? Besucher aus Malaysia, Thailand, Indonesien und Indien bezahlen per grenzüberschreitendem QR mit ihrer heimischen App. Der komplette Guide.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['paynow tourist', 'can foreigners use paynow', 'sgqr cross-border', 'grabpay tourist singapore', 'singapore payment tourist'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/singapore/paynow-tourist-guide'),
    openGraph: buildOpenGraph(locale, '/guides/singapore/paynow-tourist-guide', title, description),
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
  { flag: 'my', en: 'Malaysia',  de: 'Malaysia',   system: 'DuitNow',   apps: 'Maybank, CIMB, Touch ’n Go', fx: 'MYR → SGD', stars: 5 },
  { flag: 'th', en: 'Thailand',  de: 'Thailand',   system: 'PromptPay', apps: 'Bangkok Bank, KBank, SCB',        fx: 'THB → SGD', stars: 5 },
  { flag: 'id', en: 'Indonesia', de: 'Indonesien', system: 'QRIS',      apps: 'GoPay, OVO, Dana',                fx: 'IDR → SGD', stars: 4 },
  { flag: 'in', en: 'India',     de: 'Indien',     system: 'UPI',       apps: 'PhonePe, GPay, Paytm',            fx: 'INR → SGD', stars: 4 },
];

const WESTERN_OPTIONS = [
  {
    icon: '💳',
    en: ['Contactless Visa/Mastercard', 'Accepted nearly everywhere — including MRT and buses via SimplyGo.'],
    de: ['Kontaktlose Visa/Mastercard', 'Fast überall akzeptiert — auch in MRT und Bussen über SimplyGo.'],
  },
  {
    icon: '📱',
    en: ['GrabPay', 'Top up with a foreign card and use it for SGQR payments and Grab rides.'],
    de: ['GrabPay', 'Mit ausländischer Karte aufladen und für SGQR-Zahlungen und Grab-Fahrten nutzen.'],
  },
  {
    icon: '💳',
    en: ['Wise / Revolut', 'Great exchange rates and widely accepted as regular cards.'],
    de: ['Wise / Revolut', 'Sehr gute Wechselkurse und als normale Karten weit verbreitet akzeptiert.'],
  },
  {
    icon: '💵',
    en: ['Cash (SGD)', 'Rarely needed — but some small hawker stalls still prefer it.'],
    de: ['Bargeld (SGD)', 'Selten nötig — manche kleine Hawker-Stände bevorzugen es aber noch.'],
  },
];

const TIPS = [
  { icon: '🚇', en: 'MRT: just tap a contactless card (SimplyGo) — no need to buy a pass', de: 'MRT: Einfach kontaktlose Karte antippen (SimplyGo) — kein Ticket oder Pass nötig' },
  { icon: '🍜', en: 'Hawker centres: some stalls are cash-only, but most accept SGQR now', de: 'Hawker Centres: Manche Stände nehmen nur Bargeld, die meisten akzeptieren inzwischen SGQR' },
  { icon: '🚗', en: 'The Grab app covers rides, food delivery and some payments',          de: 'Die Grab-App deckt Fahrten, Essenslieferung und einige Zahlungen ab' },
  { icon: '🙅', en: 'Tipping is not customary in Singapore',                              de: 'Trinkgeld ist in Singapur nicht üblich' },
];

const FAQ_EN: AccordionItem[] = [
  {
    id: 'faq-1',
    question: 'Can I register PayNow as a tourist?',
    answer: 'No. PayNow registration requires a Singapore bank account linked to an NRIC/FIN or UEN. But cross-border QR payments and international cards cover everything you need as a visitor.',
  },
  {
    id: 'faq-2',
    question: 'Which app is best for ASEAN tourists?',
    answer: 'Your own home banking app. Apps from Malaysia (DuitNow), Thailand (PromptPay), Indonesia (QRIS) and India (UPI) can scan SGQR codes directly at participating merchants, with the currency converted automatically.',
  },
  {
    id: 'faq-3',
    question: 'Do I need cash in Singapore?',
    answer: 'Rarely. Cards and QR payments are accepted almost everywhere. Carrying a small amount of SGD for the occasional cash-only hawker stall is enough.',
  },
  {
    id: 'faq-4',
    question: 'Can I use GrabPay as a foreigner?',
    answer: 'Yes. Download the Grab app, add an international Visa or Mastercard and top up your GrabPay wallet. You can then pay for rides, food and at merchants that accept GrabPay via SGQR.',
  },
  {
    id: 'faq-5',
    question: 'Does a contactless card work on the MRT?',
    answer: 'Yes. Tap any contactless Visa or Mastercard (or your phone wallet) at the gantry — the SimplyGo system charges the correct fare automatically.',
  },
];

const FAQ_DE: AccordionItem[] = [
  {
    id: 'faq-1',
    question: 'Kann ich mich als Tourist für PayNow registrieren?',
    answer: 'Nein. Für die PayNow-Registrierung brauchst du ein singapurisches Bankkonto, das mit NRIC/FIN oder UEN verknüpft ist. Grenzüberschreitende QR-Zahlungen und internationale Karten decken aber alles ab, was du als Besucher brauchst.',
  },
  {
    id: 'faq-2',
    question: 'Welche App ist für ASEAN-Touristen am besten?',
    answer: 'Deine eigene heimische Banking-App. Apps aus Malaysia (DuitNow), Thailand (PromptPay), Indonesien (QRIS) und Indien (UPI) können SGQR-Codes bei teilnehmenden Händlern direkt scannen – die Währung wird automatisch umgerechnet.',
  },
  {
    id: 'faq-3',
    question: 'Brauche ich in Singapur Bargeld?',
    answer: 'Selten. Karten und QR-Zahlungen werden fast überall akzeptiert. Ein kleiner Betrag SGD für den gelegentlichen Hawker-Stand, der nur Bargeld nimmt, reicht völlig.',
  },
  {
    id: 'faq-4',
    question: 'Kann ich GrabPay als Ausländer nutzen?',
    answer: 'Ja. Lade die Grab-App herunter, füge eine internationale Visa- oder Mastercard hinzu und lade dein GrabPay-Wallet auf. Damit bezahlst du Fahrten, Essen und bei Händlern, die GrabPay per SGQR akzeptieren.',
  },
  {
    id: 'faq-5',
    question: 'Funktioniert eine kontaktlose Karte in der MRT?',
    answer: 'Ja. Halte einfach eine kontaktlose Visa- oder Mastercard (oder dein Smartphone-Wallet) an das Drehkreuz — das SimplyGo-System berechnet den richtigen Fahrpreis automatisch.',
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/singapore/paynow-tourist-guide' },
};

export default function PayNowTouristGuidePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);

  return (
    <>
      <Script id="json-ld-paynow-tourist-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-paynow-tourist-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: locale === 'de' ? 'Singapur' : 'Singapore', href: '/guides/singapore' },
          { label: locale === 'de' ? 'PayNow Touristen-Guide' : 'PayNow Tourist Guide' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'PayNow Touristen-Guide' : 'PayNow Tourist Guide'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Die einfachsten QR-Zahlungen Asiens für internationale Besucher'
            : 'The easiest QR payments in Asia for international visitors'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Quick Answer Box */}
        <section className="bg-green-50 border border-green-200 rounded-2xl p-6 space-y-2">
          <p className="font-bold text-green-800 text-lg">
            {locale === 'de' ? 'Kurzantwort' : 'Quick Answer'}
          </p>
          <ul className="text-sm space-y-1.5">
            <li className="text-green-700">✅ {locale === 'de' ? 'Direkt per heimischer App: Malaysia, Thailand, Indonesien, Indien' : 'Directly via home app: Malaysia, Thailand, Indonesia, India'}</li>
            <li className="text-green-700">💳 {locale === 'de' ? 'Karten funktionieren überall: alle westlichen Touristen' : 'Cards work everywhere: all Western tourists'}</li>
            <li className="text-amber-700">⚙️ {locale === 'de' ? 'GrabPay: mit ausländischer Karte aufladen als Alternative' : 'GrabPay: top up with a foreign card as an alternative'}</li>
          </ul>
        </section>

        {/* Cross-Border Countries */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Grenzüberschreitende Länder im Detail' : 'Cross-Border Countries in Detail'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Singapur hat sein QR-System mit mehreren Nachbarländern verknüpft. Besucher aus diesen Ländern scannen SGQR-Codes bei teilnehmenden Händlern mit ihrer gewohnten App – der Betrag wird in SGD angezeigt und automatisch in die Heimatwährung umgerechnet.'
              : 'Singapore has linked its QR system with several neighbouring countries. Visitors from these countries scan SGQR codes at participating merchants with their usual app — the amount is shown in SGD and converted to the home currency automatically.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CROSS_BORDER.map((c) => (
              <div key={c.flag} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                    <Flag code={c.flag} className="text-xl" />
                    {locale === 'de' ? c.de : c.en} <span className="text-slate-500 font-normal">({c.system})</span>
                  </h3>
                  <span className="text-sm" aria-label={`${c.stars}/5`}>{'⭐'.repeat(c.stars)}</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li>• {locale === 'de' ? 'Apps' : 'Apps'}: {c.apps}</li>
                  <li>• {locale === 'de' ? 'Umrechnung' : 'Conversion'}: {c.fx}</li>
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500">
            {locale === 'de'
              ? 'Tipp: Nicht jeder Händler ist bereits für ausländische Apps freigeschaltet. Klappt der Scan nicht, ist eine Karte der einfachste Plan B.'
              : 'Tip: not every merchant is enabled for foreign apps yet. If a scan fails, a card is the easiest plan B.'}
          </p>
        </section>

        {/* Western Tourists */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Für westliche Touristen (USA, UK, EU, AU)' : 'For Western Tourists (US, UK, EU, AU)'}
          </h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {locale === 'de'
              ? 'Singapur ist extrem kartenfreundlich. Diese Optionen decken praktisch alles ab:'
              : 'Singapore is extremely card-friendly. These options cover practically everything:'}
          </p>
          <ol className="space-y-3">
            {WESTERN_OPTIONS.map((o, i) => {
              const [title, text] = locale === 'de' ? o.de : o.en;
              return (
                <li key={title} className="flex gap-4 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
                    style={{ backgroundColor: '#EF4444' }}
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
            {locale === 'de' ? 'Singapur-Tipps für Touristen' : 'Singapore Tips for Tourists'}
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
            {locale === 'de' ? 'Bist du Händler in Singapur?' : 'Are you a merchant in Singapore?'}
          </p>
          <Link
            href="/paynow/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#EF4444' }}
          >
            {locale === 'de' ? 'PayNow-QR-Code erstellen →' : 'Generate PayNow QR Code →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{locale === 'de' ? 'Mehr zu Singapur' : 'Related in Singapore'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={locale === 'de' ? 'Wie man PayNow benutzt' : 'How to Use PayNow'}
              url="/guides/singapore/how-to-use-paynow"
              description={locale === 'de' ? 'Schritt-für-Schritt-Anleitung' : 'Step-by-step instructions'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇸🇬"
              name={locale === 'de' ? 'Singapur Hub' : 'Singapore Hub'}
              url="/guides/singapore"
              description={locale === 'de' ? 'Alles über Bezahlen in Singapur' : 'Everything about paying in Singapore'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇹🇭"
              name={locale === 'de' ? 'Bezahlen in Thailand' : 'Paying in Thailand'}
              url="/guides/thailand"
              description={locale === 'de' ? 'PromptPay-Guide für Touristen' : 'PromptPay guide for tourists'}
              visitLabel={locale === 'de' ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
