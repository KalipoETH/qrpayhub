import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SubPageGrid from '@/components/ui/SubPageGrid';
import type { SubPage } from '@/components/ui/SubPageGrid';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'Paying in Singapore as a Tourist 2026 – PayNow & SGQR Guide';
const TITLE_DE = 'In Singapur bezahlen als Tourist 2026 – PayNow & SGQR Guide';
const DESC_EN =
  'Complete guide to cashless payments in Singapore. PayNow and SGQR work with tourists from Malaysia, Thailand, Indonesia and India via cross-border QR. Here\'s how.';
const DESC_DE =
  'Der komplette Guide für bargeldloses Bezahlen in Singapur. PayNow und SGQR funktionieren für Touristen aus Malaysia, Thailand, Indonesien und Indien per grenzüberschreitendem QR. So geht\'s.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: [
      'singapore payment tourist',
      'paynow tourist',
      'paying in singapore',
      'sgqr tourist',
      'singapore cashless travel',
      'paynow cross-border',
      'sgqr malaysia thailand indonesia india',
    ],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/singapore'),
    openGraph: buildOpenGraph(locale, '/guides/singapore', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/singapore' },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',      item: 'https://qrpayhub.com/en' },
      { '@type': 'ListItem', position: 2, name: 'Guides',    item: 'https://qrpayhub.com/en/guides' },
      { '@type': 'ListItem', position: 3, name: 'Singapore', item: 'https://qrpayhub.com/en/guides/singapore' },
    ],
  },
};

function Flag({ code, className = '' }: { code: string; className?: string }) {
  return (
    <span
      className={`fi fi-${code} ${className}`}
      style={{ width: '1.2em', height: '0.9em', display: 'inline-block', backgroundSize: 'cover', borderRadius: '2px', verticalAlign: 'middle' }}
    />
  );
}

const SUB_PAGES: SubPage[] = [
  { icon: '📖', title: 'How to Use PayNow',         description: 'Step-by-step: scan SGQR, send and receive with PayNow',  href: '/guides/singapore/how-to-use-paynow' },
  { icon: '🌍', title: 'PayNow Tourist Guide',      description: 'Can foreigners use PayNow? Cross-border QR explained',  href: '/guides/singapore/paynow-tourist-guide' },
  { icon: '📱', title: 'SGQR Explained',            description: 'How Singapore\'s unified QR label works',              href: '/guides/singapore/sgqr-explained' },
  { icon: '🤳', title: 'PayNow for Foreigners',     description: 'Expats and long-term residents with a FIN',            href: '/guides/singapore/paynow-for-foreigners' },
  { icon: '✈️', title: 'Cashless Travel Singapore', description: 'Going cash-free from hawker centres to the MRT',        href: '/guides/singapore/cashless-travel-singapore' },
  { icon: '📷', title: 'Scan SGQR Code',            description: 'Scan SGQR with your home banking app',                 href: '/guides/singapore/scan-sgqr-code' },
];

const SUB_PAGES_DE: SubPage[] = [
  { ...SUB_PAGES[0], title: 'Wie man PayNow benutzt',    description: 'Schritt für Schritt: SGQR scannen, senden und empfangen mit PayNow' },
  { ...SUB_PAGES[1], title: 'PayNow Touristen-Guide',    description: 'Können Ausländer PayNow nutzen? Grenzüberschreitender QR erklärt' },
  { ...SUB_PAGES[2], title: 'SGQR erklärt',              description: 'Wie Singapurs einheitliches QR-Label funktioniert' },
  { ...SUB_PAGES[3], title: 'PayNow für Ausländer',      description: 'Expats und Langzeitbewohner mit FIN' },
  { ...SUB_PAGES[4], title: 'Bargeldlos reisen',         description: 'Bargeldlos vom Hawker Centre bis zur MRT' },
  { ...SUB_PAGES[5], title: 'SGQR scannen',              description: 'SGQR mit deiner heimischen Banking-App scannen' },
];

const QUICK_FACTS = (locale: 'en' | 'de') => [
  { icon: '💳', value: 'PayNow / SGQR',                    label: locale === 'de' ? 'Hauptsystem' : 'Main System' },
  { icon: '📱', value: 'PayLah! · OCBC · UOB · GrabPay · Dash', label: locale === 'de' ? 'Top-Apps' : 'Top Apps' },
  { icon: '🌍', value: '🇲🇾 🇹🇭 🇮🇩 🇮🇳',                     label: locale === 'de' ? 'Grenzüberschreitend' : 'Cross-border' },
  { icon: '💰', value: 'S$ SGD',                           label: locale === 'de' ? 'Währung' : 'Currency' },
];

const CROSS_BORDER = [
  { flag: 'my', en: 'Malaysia',  de: 'Malaysia',   system: 'DuitNow',   apps: 'Maybank, CIMB, Touch ’n Go' },
  { flag: 'th', en: 'Thailand',  de: 'Thailand',   system: 'PromptPay', apps: 'Bangkok Bank, KBank, SCB' },
  { flag: 'id', en: 'Indonesia', de: 'Indonesien', system: 'QRIS',      apps: 'GoPay, OVO, Dana' },
  { flag: 'in', en: 'India',     de: 'Indien',     system: 'UPI',       apps: 'PhonePe, GPay, Paytm' },
];

const WHERE_ACCEPTED = [
  { icon: '🍜', en: 'Hawker centres (Maxwell, Lau Pa Sat, Newton)',        de: 'Hawker Centres (Maxwell, Lau Pa Sat, Newton)' },
  { icon: '🏪', en: 'Convenience stores & supermarkets (FairPrice, Cold Storage)', de: 'Convenience Stores & Supermärkte (FairPrice, Cold Storage)' },
  { icon: '🚕', en: 'Grab and ComfortDelGro taxis',                        de: 'Grab und ComfortDelGro-Taxis' },
  { icon: '🚇', en: 'MRT & buses (SimplyGo / contactless card)',           de: 'MRT & Busse (SimplyGo / kontaktlose Karte)' },
  { icon: '🛍️', en: 'Malls (ION Orchard, VivoCity, Orchard Road)',          de: 'Einkaufszentren (ION Orchard, VivoCity, Orchard Road)' },
  { icon: '🏨', en: 'Hotels and hostels',                                  de: 'Hotels und Hostels' },
  { icon: '☕', en: 'Cafes and restaurants',                               de: 'Cafés und Restaurants' },
];

export default function SingaporeGuideHubPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-singapore-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <PageContent locale={locale} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const facts = QUICK_FACTS(locale);
  const subPages = locale === 'de' ? SUB_PAGES_DE : SUB_PAGES;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: locale === 'de' ? 'Singapur' : 'Singapore' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full border" style={{ backgroundColor: '#fef2f2', color: '#EF4444', borderColor: '#fecaca' }}>
          <Flag code="sg" /> {locale === 'de' ? 'Aktualisiert Dezember 2026' : 'Updated December 2026'}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          {locale === 'de' ? 'In Singapur bezahlen als Tourist' : 'Paying in Singapore as a Tourist'}
        </h1>
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto">
          {locale === 'de'
            ? 'PayNow & SGQR – die touristenfreundlichsten QR-Zahlungen Asiens'
            : 'PayNow & SGQR – the most tourist-friendly QR payments in Asia'}
        </p>
      </section>

      {/* ── Quick Facts ──────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {facts.map(({ icon, value, label }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl p-5 text-center shadow-sm">
            <div className="text-3xl mb-2">{icon}</div>
            <div className="text-lg font-bold text-slate-900">{value}</div>
            <div className="text-sm text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </section>

      {/* ── Tourist-Friendly Banner ──────────────────────────────────────── */}
      <section className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8 text-center space-y-3">
        <p className="text-xl font-bold text-green-800">
          ✅ {locale === 'de'
            ? 'Singapur ist das EINFACHSTE Land Asiens für QR-Zahlungen als Tourist'
            : 'Singapore is the EASIEST country in Asia for QR payments as a tourist'}
        </p>
        <p className="text-green-700 max-w-2xl mx-auto">
          {locale === 'de'
            ? 'Besucher aus Malaysia, Thailand, Indonesien und Indien können SGQR-Codes direkt mit ihrer heimischen Banking-App scannen – kein singapurisches Konto nötig. Die Währung wird automatisch umgerechnet.'
            : 'Visitors from Malaysia, Thailand, Indonesia and India can scan SGQR codes directly with their home banking apps — no Singapore account needed. Currency is converted automatically.'}
        </p>
      </section>

      {/* ── In This Guide ────────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'In diesem Guide' : 'In This Guide'}
        </h2>
        <SubPageGrid pages={subPages} />
      </section>

      {/* ── PayNow & SGQR Explained ──────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'PayNow & SGQR erklärt' : 'PayNow & SGQR Explained'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {locale === 'de' ? (
            <>
              <p>
                <strong>PayNow</strong> wurde 2017 von der <strong>Association of Banks in Singapore
                (ABS)</strong> gemeinsam mit der <strong>Monetary Authority of Singapore (MAS)</strong>{' '}
                eingeführt. Es basiert auf FAST (Fast And Secure Transfers), Singapurs
                Echtzeit-Überweisungsinfrastruktur, und bewegt Geld zwischen teilnehmenden Banken in
                Sekunden — rund um die Uhr, auch an Wochenenden und Feiertagen.
              </p>
              <p>
                Statt Kontonummern nutzt PayNow sogenannte <strong>Proxys</strong>: Privatpersonen
                verknüpfen ihr Konto mit ihrer <strong>Handynummer</strong> oder ihrer{' '}
                <strong>NRIC/FIN</strong>, Unternehmen mit ihrer <strong>UEN</strong> (Unique Entity
                Number). Wer Geld sendet, gibt nur den Proxy ein — die App zeigt den Empfängernamen
                zur Kontrolle an. Für Privatpersonen ist PayNow kostenlos.
              </p>
              <p>
                <strong>SGQR</strong> kam 2018 dazu: ein einheitliches QR-Label, das PayNow, NETS,
                GrabPay und weitere Zahlungsschemata in <strong>einem einzigen QR-Code</strong>{' '}
                bündelt. Statt eines Aufkleber-Wirrwarrs an der Kasse hängt ein SGQR — und der Kunde
                scannt ihn einfach mit der App seiner Wahl.
              </p>
              <p>
                Die Akzeptanz ist enorm: Über <strong>4 Millionen</strong> Menschen nutzen PayNow — bei
                rund 5,9 Millionen Einwohnern. Gleichzeitig ist Singapur ein Knotenpunkt des{' '}
                <strong>ASEAN-Netzwerks für grenzüberschreitende QR-Zahlungen</strong>, über das
                Systeme wie DuitNow, PromptPay, QRIS und UPI miteinander verbunden sind.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>PayNow</strong> was launched in 2017 by the <strong>Association of Banks in
                Singapore (ABS)</strong> together with the <strong>Monetary Authority of Singapore
                (MAS)</strong>. It runs on FAST (Fast And Secure Transfers), Singapore&apos;s real-time
                payment infrastructure, moving money between participating banks in seconds — 24/7,
                including weekends and public holidays.
              </p>
              <p>
                Instead of account numbers, PayNow uses <strong>proxies</strong>: individuals link
                their account to their <strong>mobile number</strong> or <strong>NRIC/FIN</strong>,
                while businesses use their <strong>UEN</strong> (Unique Entity Number). The sender
                just enters the proxy and the app shows the recipient&apos;s name for confirmation.
                PayNow is free for individuals.
              </p>
              <p>
                <strong>SGQR</strong> followed in 2018: a unified QR label that combines PayNow,
                NETS, GrabPay and other payment schemes into <strong>one single QR code</strong>.
                Instead of a jumble of stickers at the till, merchants display a single SGQR — and
                customers scan it with whichever app they prefer.
              </p>
              <p>
                Adoption is remarkable: <strong>4 million+</strong> people use PayNow in a country of
                about 5.9 million. Singapore is also a hub of the <strong>ASEAN cross-border QR
                network</strong>, which links systems such as DuitNow, PromptPay, QRIS and UPI.
              </p>
            </>
          )}
        </div>
        <p className="text-sm">
          <Link href="/paynow" className="text-blue-700 font-medium hover:underline">
            {locale === 'de' ? 'Mehr über den PayNow-Standard →' : 'More about the PayNow standard →'}
          </Link>
        </p>
      </section>

      {/* ── Can Tourists Use PayNow? ─────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Können Touristen PayNow nutzen?' : 'Can Tourists Use PayNow?'}
        </h2>
        <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
          {locale === 'de' ? (
            <>
              <p>
                Für <strong>vollwertiges PayNow</strong> (Geld senden und empfangen per Proxy)
                brauchst du ein singapurisches Bankkonto, verknüpft mit NRIC/FIN oder UEN. Als Tourist
                hast du das normalerweise nicht.
              </p>
              <p>
                <strong>Aber:</strong> Das grenzüberschreitende Scannen funktioniert hervorragend.
                Bei teilnehmenden Händlern scannst du den SGQR-Code einfach mit der App, die du von
                zu Hause kennst:
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Full PayNow</strong> (sending and receiving via proxy) requires a Singapore
                bank account linked to an NRIC/FIN or UEN — something tourists usually don&apos;t have.
              </p>
              <p>
                <strong>But</strong> cross-border scanning works excellently. At participating
                merchants you simply scan the SGQR code with the app you already use at home:
              </p>
            </>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CROSS_BORDER.map((c) => (
            <div key={c.flag} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <Flag code={c.flag} className="text-2xl flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-slate-800">
                  {locale === 'de' ? c.de : c.en} → {c.system}
                </p>
                <p className="text-slate-500">{c.apps}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          {locale === 'de' ? (
            <>
              <strong>Westliche Touristen</strong> (USA, UK, EU, Australien) brauchen PayNow kaum:
              Kreditkarten werden in Singapur fast überall akzeptiert, kontaktloses Bezahlen
              funktioniert sogar in der MRT. Wer trotzdem SGQR-Codes scannen möchte, kann{' '}
              <strong>GrabPay</strong> mit einer ausländischen Karte aufladen.
            </>
          ) : (
            <>
              <strong>Western tourists</strong> (US, UK, EU, Australia) barely need PayNow: cards are
              accepted nearly everywhere in Singapore, and contactless works even on the MRT. If you
              still want to scan SGQR codes, you can top up <strong>GrabPay</strong> with a foreign
              card.
            </>
          )}
        </p>
        <p className="text-sm">
          <Link href="/guides/singapore/paynow-tourist-guide" className="text-blue-700 font-medium hover:underline">
            {locale === 'de' ? 'Vollständigen Touristen-Guide lesen →' : 'Read the full tourist guide →'}
          </Link>
        </p>
      </section>

      {/* ── Where Accepted ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Wo SGQR akzeptiert wird' : 'Where SGQR is Accepted'}
        </h2>
        <p className="text-slate-600 leading-relaxed text-[15px]">
          {locale === 'de'
            ? 'Seit der Einführung von SGQR ist das QR-Label in Singapur allgegenwärtig — vom Garküchen-Stand bis zum Luxus-Mall-Shop. Hier begegnet es dir am häufigsten:'
            : 'Since SGQR launched, the label has become ubiquitous in Singapore — from hawker stalls to luxury mall boutiques. These are the places you\'ll see it most:'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WHERE_ACCEPTED.map(({ icon, en, de }) => (
            <div key={en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
              <span className="text-2xl flex-shrink-0">{icon}</span>
              <span className="text-sm text-slate-700 font-medium">{locale === 'de' ? de : en}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-500">
          {locale === 'de'
            ? 'Hinweis: In MRT und Bussen zahlst du nicht per QR, sondern mit kontaktloser Karte oder Smartphone über SimplyGo.'
            : 'Note: on the MRT and buses you don\'t pay by QR — you tap a contactless card or phone via SimplyGo.'}
        </p>
      </section>

      {/* ── Generator CTA ────────────────────────────────────────────────── */}
      <section className="rounded-2xl p-6 sm:p-8 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
        <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
          {locale === 'de'
            ? 'Bist du Händler oder empfängst Zahlungen in Singapur?'
            : 'Are you a merchant or receiving payments in Singapore?'}
        </p>
        <Link
          href="/paynow/generator"
          className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
          style={{ backgroundColor: '#EF4444' }}
        >
          {locale === 'de' ? 'PayNow-QR-Code erstellen →' : 'Generate your PayNow QR code →'}
        </Link>
      </section>

      {/* ── Related Guides ───────────────────────────────────────────────── */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {locale === 'de' ? 'Weitere Reiseguides' : 'Related Guides'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative bg-slate-50 border border-slate-100 rounded-2xl p-5 opacity-60 select-none flex items-center gap-3">
            <Flag code="my" className="text-2xl flex-shrink-0" />
            <span className="text-sm font-medium text-slate-700">
              {locale === 'de' ? 'Bezahlen in Malaysia 🇲🇾' : 'Paying in Malaysia 🇲🇾'}
            </span>
            <span className="absolute top-2 right-2 text-[10px] font-medium bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
              {locale === 'de' ? 'Demnächst' : 'Coming Soon'}
            </span>
          </div>
          {[
            { flag: 'th', name: locale === 'de' ? 'Bezahlen in Thailand 🇹🇭' : 'Paying in Thailand 🇹🇭', href: '/guides/thailand' },
            { flag: 'id', name: locale === 'de' ? 'Bezahlen in Indonesien 🇮🇩' : 'Paying in Indonesia 🇮🇩', href: '/guides/indonesia' },
            { flag: 'in', name: locale === 'de' ? 'Bezahlen in Indien 🇮🇳' : 'Paying in India 🇮🇳', href: '/guides/india' },
          ].map(({ flag, name, href }) => (
            <Link
              key={flag}
              href={href as `/${string}`}
              className="relative bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md hover:border-blue-100 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3"
            >
              <Flag code={flag} className="text-2xl flex-shrink-0" />
              <span className="text-sm font-medium text-slate-700">{name}</span>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
