import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Tourist Payment Guides – QR Payments in Every Country | QRPayHub';
const TITLE_DE = 'Touristen-Zahlungsguides – QR-Zahlungen in jedem Land | QRPayHub';
const DESC_EN =
  'Country-by-country guides for tourists: how to use QR payment systems in Thailand, Indonesia, India, Brazil, Singapore and more.';
const DESC_DE =
  'Länderweise Guides für Touristen: Wie man QR-Zahlungssysteme in Thailand, Indonesien, Indien, Brasilien, Singapur und mehr nutzt.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title,
    description,
    keywords: ['travel payment guides', 'qr payment by country', 'tourist payment guide', 'thailand payment guide'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides'),
    openGraph: buildOpenGraph(locale, '/guides', title, description),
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

const THAILAND_GUIDES: SubPage[] = [
  { icon: '🇹🇭', title: 'Thailand Hub', description: 'Start here — everything about paying in Thailand', href: '/guides/thailand' },
  { icon: '📖', title: 'How to Use PromptPay', description: 'Step-by-step instructions', href: '/guides/thailand/how-to-use-promptpay' },
  { icon: '🗺️', title: 'Tourist Guide', description: 'Can tourists use PromptPay?', href: '/guides/thailand/promptpay-tourist-guide' },
  { icon: '📱', title: 'Thai QR Code Payment', description: 'The technical standard explained', href: '/guides/thailand/thai-qr-code-payment' },
  { icon: '🌍', title: 'PromptPay for Foreigners', description: 'Expats and long-term visitors', href: '/guides/thailand/promptpay-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel Guide', description: 'Going cash-free across Thailand', href: '/guides/thailand/cashless-travel-thailand' },
  { icon: '📷', title: 'How to Scan Thai QR', description: 'Scan with your home banking app', href: '/guides/thailand/scan-thai-qr-code' },
];

const THAILAND_GUIDES_DE: SubPage[] = [
  { ...THAILAND_GUIDES[0], title: 'Thailand Hub', description: 'Hier starten — alles über Bezahlen in Thailand' },
  { ...THAILAND_GUIDES[1], title: 'Wie man PromptPay benutzt', description: 'Schritt-für-Schritt-Anleitung' },
  { ...THAILAND_GUIDES[2], title: 'Touristen-Guide', description: 'Können Touristen PromptPay nutzen?' },
  { ...THAILAND_GUIDES[3], title: 'Thai QR-Code-Zahlung', description: 'Der technische Standard erklärt' },
  { ...THAILAND_GUIDES[4], title: 'PromptPay für Ausländer', description: 'Expats und Langzeitbesucher' },
  { ...THAILAND_GUIDES[5], title: 'Bargeldlos reisen', description: 'Bargeldlos durch Thailand' },
  { ...THAILAND_GUIDES[6], title: 'Thai QR scannen', description: 'Mit deiner heimischen Banking-App scannen' },
];

const INDONESIA_GUIDES: SubPage[] = [
  { icon: '🇮🇩', title: 'Indonesia Hub', description: 'Start here — everything about paying in Indonesia', href: '/guides/indonesia' },
  { icon: '📖', title: 'How to Use QRIS', description: 'Step-by-step instructions', href: '/guides/indonesia/how-to-use-qris' },
  { icon: '🗺️', title: 'Tourist Guide', description: 'Can tourists use QRIS?', href: '/guides/indonesia/qris-tourist-guide' },
  { icon: '📱', title: 'Indonesia QR Payment', description: 'The technical QRIS standard explained', href: '/guides/indonesia/indonesia-qr-code-payment' },
  { icon: '🌍', title: 'QRIS for Foreigners', description: 'Expats and long-term visitors', href: '/guides/indonesia/qris-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel', description: 'Going cash-free across Indonesia', href: '/guides/indonesia/cashless-travel-indonesia' },
  { icon: '🏖️', title: 'Cashless Bali Guide', description: 'Beach clubs, warungs and villas', href: '/guides/indonesia/cashless-travel-bali' },
  { icon: '📷', title: 'How to Scan QRIS', description: 'Scan with your home banking app', href: '/guides/indonesia/scan-qris-qr-code' },
];

const INDONESIA_GUIDES_DE: SubPage[] = [
  { ...INDONESIA_GUIDES[0], title: 'Indonesien Hub', description: 'Hier starten — alles über Bezahlen in Indonesien' },
  { ...INDONESIA_GUIDES[1], title: 'Wie man QRIS benutzt', description: 'Schritt-für-Schritt-Anleitung' },
  { ...INDONESIA_GUIDES[2], title: 'Touristen-Guide', description: 'Können Touristen QRIS nutzen?' },
  { ...INDONESIA_GUIDES[3], title: 'Indonesien QR-Zahlung', description: 'Der technische QRIS-Standard erklärt' },
  { ...INDONESIA_GUIDES[4], title: 'QRIS für Ausländer', description: 'Expats und Langzeitbesucher' },
  { ...INDONESIA_GUIDES[5], title: 'Bargeldlos reisen', description: 'Bargeldlos durch Indonesien' },
  { ...INDONESIA_GUIDES[6], title: 'Bargeldlos auf Bali', description: 'Beach Clubs, Warungs und Villen' },
  { ...INDONESIA_GUIDES[7], title: 'QRIS scannen', description: 'Mit deiner heimischen Banking-App scannen' },
];

const INDIA_GUIDES: SubPage[] = [
  { icon: '🇮🇳', title: 'India Hub', description: 'Start here — everything about paying in India', href: '/guides/india' },
  { icon: '📖', title: 'How to Use UPI', description: 'Step-by-step instructions', href: '/guides/india/how-to-use-upi' },
  { icon: '🌍', title: 'UPI Tourist Guide', description: 'Can foreigners use UPI?', href: '/guides/india/upi-tourist-guide' },
  { icon: '📱', title: 'India QR Payment', description: 'The technical UPI QR format explained', href: '/guides/india/india-qr-code-payment' },
  { icon: '🤳', title: 'UPI for Foreigners', description: 'Expats and NRIs', href: '/guides/india/upi-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel', description: 'Going cash-free across India', href: '/guides/india/cashless-travel-india' },
  { icon: '📷', title: 'Scan UPI QR Code', description: 'Scan with PhonePe, GPay or Paytm', href: '/guides/india/scan-upi-qr-code' },
  { icon: '📊', title: 'UPI Apps Comparison', description: 'PhonePe vs Google Pay vs Paytm vs BHIM', href: '/guides/india/upi-apps-comparison' },
];

const INDIA_GUIDES_DE: SubPage[] = [
  { ...INDIA_GUIDES[0], title: 'Indien Hub', description: 'Hier starten — alles über Bezahlen in Indien' },
  { ...INDIA_GUIDES[1], title: 'Wie man UPI benutzt', description: 'Schritt-für-Schritt-Anleitung' },
  { ...INDIA_GUIDES[2], title: 'UPI Touristen-Guide', description: 'Können Ausländer UPI nutzen?' },
  { ...INDIA_GUIDES[3], title: 'Indien QR-Zahlung', description: 'Das technische UPI-QR-Format erklärt' },
  { ...INDIA_GUIDES[4], title: 'UPI für Ausländer', description: 'Expats und NRIs' },
  { ...INDIA_GUIDES[5], title: 'Bargeldlos reisen', description: 'Bargeldlos durch Indien' },
  { ...INDIA_GUIDES[6], title: 'UPI-QR scannen', description: 'Mit PhonePe, GPay oder Paytm scannen' },
  { ...INDIA_GUIDES[7], title: 'UPI-Apps im Vergleich', description: 'PhonePe vs Google Pay vs Paytm vs BHIM' },
];

const BRAZIL_GUIDES: SubPage[] = [
  { icon: '🇧🇷', title: 'Brazil Hub',           description: 'Start here — everything about paying in Brazil',     href: '/guides/brazil' },
  { icon: '📖', title: 'How to Use PIX',        description: 'Step-by-step instructions',                          href: '/guides/brazil/how-to-use-pix' },
  { icon: '🌍', title: 'PIX Tourist Guide',     description: 'Can foreigners use PIX? Mercado Pago solution',      href: '/guides/brazil/pix-tourist-guide' },
  { icon: '📱', title: 'PIX QR Code Explained', description: 'How the PIX QR format technically works',            href: '/guides/brazil/pix-qr-code-explained' },
  { icon: '🤳', title: 'PIX for Foreigners',    description: 'Long-term visitors: how to get full PIX access',     href: '/guides/brazil/pix-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel',       description: 'Going cash-free across Brazil',                      href: '/guides/brazil/cashless-travel-brazil' },
  { icon: '📷', title: 'Scan PIX QR Code',      description: 'Scan with Nubank, Itaú or Mercado Pago',             href: '/guides/brazil/scan-pix-qr-code' },
  { icon: '🔑', title: 'PIX Keys Explained',    description: 'CPF, CNPJ, phone, email and random keys',            href: '/guides/brazil/pix-keys-explained' },
];

const BRAZIL_GUIDES_DE: SubPage[] = [
  { ...BRAZIL_GUIDES[0], title: 'Brasilien Hub',            description: 'Hier starten — alles über Bezahlen in Brasilien' },
  { ...BRAZIL_GUIDES[1], title: 'Wie man PIX benutzt',      description: 'Schritt-für-Schritt-Anleitung' },
  { ...BRAZIL_GUIDES[2], title: 'PIX Touristen-Guide',      description: 'Können Ausländer PIX nutzen? Die Mercado-Pago-Lösung' },
  { ...BRAZIL_GUIDES[3], title: 'PIX-QR-Code erklärt',      description: 'Wie das PIX-QR-Format technisch funktioniert' },
  { ...BRAZIL_GUIDES[4], title: 'PIX für Ausländer',        description: 'Langzeitbesucher: So bekommst du vollen PIX-Zugang' },
  { ...BRAZIL_GUIDES[5], title: 'Bargeldlos reisen',        description: 'Bargeldlos durch Brasilien' },
  { ...BRAZIL_GUIDES[6], title: 'PIX-QR scannen',           description: 'Mit Nubank, Itaú oder Mercado Pago scannen' },
  { ...BRAZIL_GUIDES[7], title: 'PIX-Schlüssel erklärt',    description: 'CPF, CNPJ, Telefon, E-Mail und Zufallsschlüssel' },
];

const SINGAPORE_GUIDES: SubPage[] = [
  { icon: '🇸🇬', title: 'Singapore Hub',          description: 'Start here — everything about paying in Singapore', href: '/guides/singapore' },
  { icon: '📖', title: 'How to Use PayNow',       description: 'Step-by-step instructions',                         href: '/guides/singapore/how-to-use-paynow' },
  { icon: '🌍', title: 'PayNow Tourist Guide',    description: 'Can foreigners use PayNow? Cross-border QR',        href: '/guides/singapore/paynow-tourist-guide' },
  { icon: '📱', title: 'SGQR Explained',          description: "How Singapore's unified QR label works",           href: '/guides/singapore/sgqr-explained' },
  { icon: '🤳', title: 'PayNow for Foreigners',   description: 'Expats and long-term residents',                    href: '/guides/singapore/paynow-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel',         description: 'Going cash-free across Singapore',                  href: '/guides/singapore/cashless-travel-singapore' },
  { icon: '📷', title: 'Scan SGQR Code',          description: 'Scan with your home banking app',                   href: '/guides/singapore/scan-sgqr-code' },
];

const SINGAPORE_GUIDES_DE: SubPage[] = [
  { ...SINGAPORE_GUIDES[0], title: 'Singapur Hub',            description: 'Hier starten — alles über Bezahlen in Singapur' },
  { ...SINGAPORE_GUIDES[1], title: 'Wie man PayNow benutzt',  description: 'Schritt-für-Schritt-Anleitung' },
  { ...SINGAPORE_GUIDES[2], title: 'PayNow Touristen-Guide',  description: 'Können Ausländer PayNow nutzen? Grenzüberschreitender QR' },
  { ...SINGAPORE_GUIDES[3], title: 'SGQR erklärt',            description: 'Wie Singapurs einheitliches QR-Label funktioniert' },
  { ...SINGAPORE_GUIDES[4], title: 'PayNow für Ausländer',    description: 'Expats und Langzeitbewohner' },
  { ...SINGAPORE_GUIDES[5], title: 'Bargeldlos reisen',       description: 'Bargeldlos durch Singapur' },
  { ...SINGAPORE_GUIDES[6], title: 'SGQR scannen',            description: 'Mit deiner heimischen Banking-App scannen' },
];

const MALAYSIA_GUIDES: SubPage[] = [
  { icon: '🇲🇾', title: 'Malaysia Hub',            description: 'Start here — everything about paying in Malaysia', href: '/guides/malaysia' },
  { icon: '📖', title: 'How to Use DuitNow',       description: 'Step-by-step instructions',                        href: '/guides/malaysia/how-to-use-duitnow' },
  { icon: '🌍', title: 'DuitNow Tourist Guide',    description: "Cross-border QR and Touch 'n Go for visitors",     href: '/guides/malaysia/duitnow-tourist-guide' },
  { icon: '📱', title: 'DuitNow QR Explained',     description: 'The technical DuitNow QR standard',                href: '/guides/malaysia/duitnow-qr-explained' },
  { icon: '🤳', title: 'DuitNow for Foreigners',   description: 'Expats and long-term residents',                   href: '/guides/malaysia/duitnow-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel',          description: 'Going cash-free across Malaysia',                  href: '/guides/malaysia/cashless-travel-malaysia' },
  { icon: '💙', title: "Touch 'n Go Guide",        description: "Malaysia's most popular e-wallet",                 href: '/guides/malaysia/touch-n-go-guide' },
  { icon: '📷', title: 'Scan DuitNow QR',          description: 'Scan with your home banking app',                  href: '/guides/malaysia/scan-duitnow-qr' },
];

const MALAYSIA_GUIDES_DE: SubPage[] = [
  { ...MALAYSIA_GUIDES[0], title: 'Malaysia Hub',             description: 'Hier starten — alles über Bezahlen in Malaysia' },
  { ...MALAYSIA_GUIDES[1], title: 'Wie man DuitNow benutzt',  description: 'Schritt-für-Schritt-Anleitung' },
  { ...MALAYSIA_GUIDES[2], title: 'DuitNow Touristen-Guide',  description: "Grenzüberschreitender QR und Touch 'n Go für Besucher" },
  { ...MALAYSIA_GUIDES[3], title: 'DuitNow QR erklärt',       description: 'Der technische DuitNow-QR-Standard' },
  { ...MALAYSIA_GUIDES[4], title: 'DuitNow für Ausländer',    description: 'Expats und Langzeitbewohner' },
  { ...MALAYSIA_GUIDES[5], title: 'Bargeldlos reisen',        description: 'Bargeldlos durch Malaysia' },
  { ...MALAYSIA_GUIDES[6], title: "Touch 'n Go Guide",        description: 'Malaysias beliebteste E-Wallet' },
  { ...MALAYSIA_GUIDES[7], title: 'DuitNow QR scannen',       description: 'Mit deiner heimischen Banking-App scannen' },
];

const MEXICO_GUIDES: SubPage[] = [
  { icon: '🇲🇽', title: 'Mexico Hub',                    description: 'Start here — everything about paying in Mexico', href: '/guides/mexico' },
  { icon: '📖', title: 'How to Pay in Mexico',          description: 'Cards, Mercado Pago, CoDi and cash',             href: '/guides/mexico/how-to-pay-in-mexico' },
  { icon: '🌍', title: 'Mexico Tourist Payment Guide',  description: 'The honest guide for visitors',                  href: '/guides/mexico/mexico-tourist-payment-guide' },
  { icon: '📱', title: 'CoDi Explained',                description: "Banxico's official QR system",                   href: '/guides/mexico/codi-explained', },
  { icon: '💙', title: 'Mercado Pago for Tourists',     description: 'The most useful app for visitors',               href: '/guides/mexico/mercado-pago-for-tourists', },
  { icon: '✈️', title: 'Cashless Travel',               description: 'Going (mostly) cash-free in Mexico',             href: '/guides/mexico/cashless-travel-mexico', },
  { icon: '🏖️', title: 'Cancún & Riviera Maya',         description: 'Paying in Cancún, Playa del Carmen and Tulum',   href: '/guides/mexico/cashless-travel-cancun', },
  { icon: '📷', title: 'Scan a QR Code in Mexico',      description: 'Mercado Pago and CoDi QR step by step',          href: '/guides/mexico/scan-qr-code-mexico', },
];

const MEXICO_GUIDES_DE: SubPage[] = [
  { ...MEXICO_GUIDES[0], title: 'Mexiko Hub',                   description: 'Hier starten — alles über Bezahlen in Mexiko' },
  { ...MEXICO_GUIDES[1], title: 'Wie man in Mexiko bezahlt',    description: 'Karten, Mercado Pago, CoDi und Bargeld' },
  { ...MEXICO_GUIDES[2], title: 'Mexiko Reise-Zahlungsguide',   description: 'Der ehrliche Guide für Besucher' },
  { ...MEXICO_GUIDES[3], title: 'CoDi erklärt',                 description: 'Das offizielle QR-System der Banxico' },
  { ...MEXICO_GUIDES[4], title: 'Mercado Pago für Touristen',   description: 'Die nützlichste App für Besucher' },
  { ...MEXICO_GUIDES[5], title: 'Bargeldlos reisen',            description: '(Fast) bargeldlos durch Mexiko' },
  { ...MEXICO_GUIDES[6], title: 'Cancún & Riviera Maya',        description: 'Bezahlen in Cancún, Playa del Carmen und Tulum' },
  { ...MEXICO_GUIDES[7], title: 'QR-Code in Mexiko scannen',    description: 'Mercado-Pago- und CoDi-QR Schritt für Schritt' },
];

const PHILIPPINES_GUIDES: SubPage[] = [
  { icon: '🇵🇭', title: 'Philippines Hub',                    description: 'Start here — everything about paying in the Philippines', href: '/guides/philippines' },
  { icon: '📖', title: 'How to Use GCash',                   description: 'Pay by QR Ph, send money, cash in and out',              href: '/guides/philippines/how-to-use-gcash' },
  { icon: '🌍', title: 'Philippines Tourist Payment Guide',  description: 'The honest guide for visitors',                          href: '/guides/philippines/philippines-tourist-payment-guide' },
  { icon: '📱', title: 'QR Ph Explained',                    description: 'The national QR standard',                               href: '/guides/philippines/qr-ph-explained' },
  { icon: '🤳', title: 'GCash for Foreigners',               description: 'Registration, verification and limits',                  href: '/guides/philippines/gcash-for-foreigners' },
  { icon: '⚖️', title: 'GCash vs Maya',                      description: 'The two big e-wallets compared',                         href: '/guides/philippines/gcash-vs-maya', },
  { icon: '✈️', title: 'Cashless Travel',                    description: 'Going (more) cash-free in the Philippines',              href: '/guides/philippines/cashless-travel-philippines' },
  { icon: '📷', title: 'Scan a QR Ph Code',                  description: 'Scan and pay step by step',                              href: '/guides/philippines/scan-qr-ph-code', },
];

const PHILIPPINES_GUIDES_DE: SubPage[] = [
  { ...PHILIPPINES_GUIDES[0], title: 'Philippinen Hub',                 description: 'Hier starten — alles über Bezahlen auf den Philippinen' },
  { ...PHILIPPINES_GUIDES[1], title: 'Wie man GCash benutzt',           description: 'Per QR Ph bezahlen, Geld senden, ein- und auszahlen' },
  { ...PHILIPPINES_GUIDES[2], title: 'Philippinen Reise-Zahlungsguide', description: 'Der ehrliche Guide für Besucher' },
  { ...PHILIPPINES_GUIDES[3], title: 'QR Ph erklärt',                   description: 'Der nationale QR-Standard' },
  { ...PHILIPPINES_GUIDES[4], title: 'GCash für Ausländer',             description: 'Registrierung, Verifizierung und Limits' },
  { ...PHILIPPINES_GUIDES[5], title: 'GCash vs Maya',                   description: 'Die zwei großen E-Wallets im Vergleich' },
  { ...PHILIPPINES_GUIDES[6], title: 'Bargeldlos reisen',               description: '(Mehr) bargeldlos durch die Philippinen' },
  { ...PHILIPPINES_GUIDES[7], title: 'QR-Ph-Code scannen',              description: 'Scannen und bezahlen Schritt für Schritt' },
];

const VIETNAM_GUIDES: SubPage[] = [
  { icon: '🇻🇳', title: 'Vietnam Hub',                      description: 'Start here — everything about paying in Vietnam',  href: '/guides/vietnam' },
  { icon: '📖', title: 'How to Use VietQR',                description: 'Scan to transfer, receive with your own QR',       href: '/guides/vietnam/how-to-use-vietqr' },
  { icon: '🌍', title: 'Vietnam Tourist Payment Guide',    description: 'The honest guide for visitors',                    href: '/guides/vietnam/vietnam-tourist-payment-guide' },
  { icon: '📱', title: 'VietQR Explained',                 description: 'The NAPAS QR standard',                            href: '/guides/vietnam/vietqr-explained',          comingSoon: true },
  { icon: '👛', title: 'MoMo & ZaloPay for Tourists',      description: 'What the big e-wallets mean for visitors',         href: '/guides/vietnam/momo-zalopay-for-tourists', comingSoon: true },
  { icon: '🤳', title: 'VietQR for Foreigners',            description: 'Bank accounts, requirements and alternatives',     href: '/guides/vietnam/vietqr-for-foreigners',     comingSoon: true },
  { icon: '✈️', title: 'Cashless Travel',                  description: 'Going (more) cash-free in Vietnam',                href: '/guides/vietnam/cashless-travel-vietnam',   comingSoon: true },
  { icon: '📷', title: 'Scan a VietQR Code',               description: 'Scan and pay step by step',                        href: '/guides/vietnam/scan-vietqr-code',          comingSoon: true },
];

const VIETNAM_GUIDES_DE: SubPage[] = [
  { ...VIETNAM_GUIDES[0], title: 'Vietnam Hub',                  description: 'Hier starten — alles über Bezahlen in Vietnam' },
  { ...VIETNAM_GUIDES[1], title: 'Wie man VietQR benutzt',       description: 'Scannen und überweisen, mit eigenem QR empfangen' },
  { ...VIETNAM_GUIDES[2], title: 'Vietnam Reise-Zahlungsguide',  description: 'Der ehrliche Guide für Besucher' },
  { ...VIETNAM_GUIDES[3], title: 'VietQR erklärt',               description: 'Der NAPAS-QR-Standard' },
  { ...VIETNAM_GUIDES[4], title: 'MoMo & ZaloPay für Touristen', description: 'Was die großen E-Wallets für Besucher bedeuten' },
  { ...VIETNAM_GUIDES[5], title: 'VietQR für Ausländer',         description: 'Bankkonto, Voraussetzungen und Alternativen' },
  { ...VIETNAM_GUIDES[6], title: 'Bargeldlos reisen',            description: '(Mehr) bargeldlos durch Vietnam' },
  { ...VIETNAM_GUIDES[7], title: 'VietQR-Code scannen',          description: 'Scannen und bezahlen Schritt für Schritt' },
];

const COMING_SOON = [
  { flag: 'hk', en: 'Hong Kong', de: 'Hongkong' },
  { flag: 'eu', en: 'Europe', de: 'Europa' },
  { flag: 'ch', en: 'Switzerland', de: 'Schweiz' },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: TITLE_EN,
  description: DESC_EN,
  url: 'https://qrpayhub.com/en/guides',
};

export default function GuidesHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-guides-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageContent locale={locale} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const thailandGuides = locale === 'de' ? THAILAND_GUIDES_DE : THAILAND_GUIDES;
  const indonesiaGuides = locale === 'de' ? INDONESIA_GUIDES_DE : INDONESIA_GUIDES;
  const indiaGuides     = locale === 'de' ? INDIA_GUIDES_DE    : INDIA_GUIDES;
  const brazilGuides    = locale === 'de' ? BRAZIL_GUIDES_DE   : BRAZIL_GUIDES;
  const singaporeGuides = locale === 'de' ? SINGAPORE_GUIDES_DE : SINGAPORE_GUIDES;
  const malaysiaGuides  = locale === 'de' ? MALAYSIA_GUIDES_DE  : MALAYSIA_GUIDES;
  const mexicoGuides    = locale === 'de' ? MEXICO_GUIDES_DE    : MEXICO_GUIDES;
  const philippinesGuides = locale === 'de' ? PHILIPPINES_GUIDES_DE : PHILIPPINES_GUIDES;
  const vietnamGuides   = locale === 'de' ? VIETNAM_GUIDES_DE   : VIETNAM_GUIDES;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Guides' }]} />

      {/* Hero */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          {locale === 'de' ? 'Bezahle wie ein Local – wo immer du reist 🌍' : 'Pay Like a Local – Wherever You Travel 🌍'}
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          {locale === 'de'
            ? 'Länderweise Guides für QR-Zahlungen, lokale Banking-Apps und bargeldloses Reisen.'
            : 'Country-by-country guides for QR payments, local banking apps and cashless travel.'}
        </p>
      </section>

      {/* Thailand — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="th" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {locale === 'de' ? 'Thailand' : 'Thailand'}
          </h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            {locale === 'de' ? 'Live' : 'Live'}
          </span>
        </div>
        <SubPageGrid pages={thailandGuides} />
      </section>

      {/* Indonesia — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="id" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {locale === 'de' ? 'Indonesien' : 'Indonesia'}
          </h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            {locale === 'de' ? 'Live' : 'Live'}
          </span>
        </div>
        <SubPageGrid pages={indonesiaGuides} />
      </section>

      {/* India — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="in" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {locale === 'de' ? 'Indien' : 'India'}
          </h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            {locale === 'de' ? 'Live' : 'Live'}
          </span>
        </div>
        <SubPageGrid pages={indiaGuides} />
      </section>

      {/* Brazil — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="br" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {locale === 'de' ? 'Brasilien' : 'Brazil'}
          </h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            {locale === 'de' ? 'Live' : 'Live'}
          </span>
        </div>
        <SubPageGrid pages={brazilGuides} />
      </section>

      {/* Singapore — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="sg" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {locale === 'de' ? 'Singapur' : 'Singapore'}
          </h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>
        <SubPageGrid pages={singaporeGuides} />
      </section>

      {/* Malaysia — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="my" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Malaysia</h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>
        <SubPageGrid pages={malaysiaGuides} />
      </section>

      {/* Mexico — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="mx" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {locale === 'de' ? 'Mexiko' : 'Mexico'}
          </h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>
        <SubPageGrid pages={mexicoGuides} />
      </section>

      {/* Philippines — live */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="ph" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {locale === 'de' ? 'Philippinen' : 'Philippines'}
          </h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>
        <SubPageGrid pages={philippinesGuides} />
      </section>

      {/* Vietnam — in progress (hub + 2 live, 5 coming soon) */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Flag code="vn" className="text-2xl" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Vietnam</h2>
          <span className="text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>
        <SubPageGrid pages={vietnamGuides} />
      </section>

      {/* Coming soon */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Demnächst' : 'Coming Soon'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {COMING_SOON.map(({ flag, en, de }) => (
            <div
              key={flag}
              className="relative bg-slate-50 border border-slate-100 rounded-2xl p-4 opacity-60 select-none flex items-center gap-2.5"
            >
              <Flag code={flag} className="text-xl flex-shrink-0" />
              <span className="text-sm font-medium text-slate-600">{locale === 'de' ? de : en}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
