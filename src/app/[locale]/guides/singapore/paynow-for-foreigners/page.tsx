import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'PayNow for Foreigners & Expats in Singapore 2026 – Full Guide';
const TITLE_DE = 'PayNow für Ausländer & Expats in Singapur 2026 – Der komplette Guide';
const DESC_EN =
  'Foreigners and expats in Singapore can get full PayNow access with a local bank account via FIN or UEN. Which banks are foreigner-friendly and how to register.';
const DESC_DE =
  'Ausländer und Expats in Singapur bekommen vollen PayNow-Zugang mit einem lokalen Bankkonto über FIN oder UEN. Welche Banken ausländerfreundlich sind und wie die Registrierung funktioniert.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['paynow foreigner', 'paynow expat', 'paynow fin', 'singapore bank account foreigner', 'paynow employment pass', 'paynow corporate uen'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/singapore/paynow-for-foreigners'),
    openGraph: buildOpenGraph(locale, '/guides/singapore/paynow-for-foreigners', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const USER_TYPES = (locale: 'en' | 'de') => [
  {
    icon: '🏖️',
    title: 'Tourist',
    lines: [
      locale === 'de' ? '→ Grenzüberschreitender QR (MY, TH, ID, IN) oder Karte' : '→ Cross-border QR (MY, TH, ID, IN) or card',
      locale === 'de' ? '→ Keine PayNow-Registrierung möglich' : '→ No PayNow registration possible',
    ],
    link: { label: locale === 'de' ? 'PayNow Touristen-Guide →' : 'PayNow Tourist Guide →', href: '/guides/singapore/paynow-tourist-guide' },
  },
  {
    icon: '🏢',
    title: locale === 'de' ? 'Expat / Pass-Inhaber' : 'Expat / Work Pass holder',
    lines: [
      locale === 'de' ? '→ Voller PayNow-Zugang über FIN + lokale Bank' : '→ Full PayNow via FIN + local bank',
      locale === 'de' ? '→ Senden, empfangen, SGQR scannen' : '→ Send, receive, scan SGQR',
    ],
    link: null,
  },
  {
    icon: '🏬',
    title: locale === 'de' ? 'Unternehmer' : 'Business owner',
    lines: [
      locale === 'de' ? '→ PayNow Corporate über die UEN' : '→ PayNow Corporate via UEN',
      locale === 'de' ? '→ SGQR-Label für die Kasse' : '→ SGQR label for the counter',
    ],
    link: { label: locale === 'de' ? 'SGQR erklärt →' : 'SGQR Explained →', href: '/guides/singapore/sgqr-explained' },
  },
];

const EXPAT_STEPS = (locale: 'en' | 'de') => [
  {
    num: 1,
    title: locale === 'de' ? 'Singapurisches Bankkonto eröffnen' : 'Open a Singapore bank account',
    lines: locale === 'de'
      ? ['Mit Employment Pass / S Pass (bzw. anderem gültigen Pass) und FIN', 'Adressnachweis (z. B. Mietvertrag oder Arbeitgeberschreiben)', 'Bei vielen Banken komplett in der App, teils mit Singpass']
      : ['With your Employment Pass / S Pass (or other valid pass) and FIN', 'Proof of address (e.g. tenancy agreement or employer letter)', 'Many banks let you do it fully in-app, some via Singpass'],
  },
  {
    num: 2,
    title: locale === 'de' ? 'PayNow in der Banking-App registrieren' : 'Register PayNow in your banking app',
    lines: locale === 'de' ? ['Menüpunkt "PayNow" → "Registrieren"'] : ['Menu "PayNow" → "Register"'],
  },
  {
    num: 3,
    title: locale === 'de' ? 'Handynummer oder FIN als Proxy verknüpfen' : 'Link your mobile number or FIN as proxy',
    lines: locale === 'de' ? ['Die singapurische Handynummer ist am bequemsten zu teilen'] : ['A Singapore mobile number is the easiest to share'],
  },
  {
    num: 4,
    title: locale === 'de' ? 'In wenigen Minuten aktiv' : 'Active within minutes',
    lines: locale === 'de' ? ['Ab sofort senden, empfangen und SGQR scannen'] : ['Send, receive and scan SGQR straight away'],
  },
];

const REQUIREMENTS = (locale: 'en' | 'de') => ({
  headers: locale === 'de'
    ? ['Voraussetzung', 'Tourist', 'Expat', 'Unternehmen']
    : ['Requirement', 'Tourist', 'Expat', 'Business'],
  rows: [
    { req: locale === 'de' ? 'Gültiger Pass (EP, S Pass, DP, Student Pass)' : 'Valid pass (EP, S Pass, DP, Student Pass)', t: '❌', e: '✅', b: '—' },
    { req: 'FIN',                                                                                                  t: '❌', e: '✅', b: '—' },
    { req: 'UEN',                                                                                                  t: '❌', e: '—',  b: '✅' },
    { req: locale === 'de' ? 'Singapurisches Bankkonto' : 'Singapore bank account',                                t: '❌', e: '✅', b: '✅' },
    { req: locale === 'de' ? 'Voller PayNow-Zugang' : 'Full PayNow access',                                        t: '❌', e: '✅', b: '✅' },
  ],
});

const BANKS = (locale: 'en' | 'de') => [
  {
    name: 'DBS / POSB',
    tag: locale === 'de' ? 'Am beliebtesten' : 'Most popular',
    ok: locale === 'de' ? '✅ EP / S Pass' : '✅ EP / S Pass',
    points: locale === 'de'
      ? ['Größte Bank Singapurs', 'DBS PayLah! — die meistgenutzte P2P-App', 'Konto oft komplett digital eröffnet']
      : ["Singapore's largest bank", 'DBS PayLah! — the most-used P2P app', 'Account often opened fully digitally'],
  },
  {
    name: 'OCBC',
    tag: locale === 'de' ? 'Starker Service' : 'Strong service',
    ok: locale === 'de' ? '✅ Mit FIN' : '✅ With FIN',
    points: locale === 'de'
      ? ['Sehr guter englischsprachiger Service', 'Ausgereifte Banking-App', 'Großes Filial- und ATM-Netz']
      : ['Strong English-language service', 'Mature banking app', 'Large branch and ATM network'],
  },
  {
    name: 'UOB',
    tag: 'UOB TMRW',
    ok: locale === 'de' ? '✅ Ausländer' : '✅ Foreigners',
    points: locale === 'de'
      ? ['UOB-TMRW-App für digitales Banking', 'Viele Karten-Rabatte und Partnerangebote', 'Stark in Südostasien vertreten']
      : ['UOB TMRW app for digital banking', 'Lots of card rebates and partner deals', 'Strong presence across Southeast Asia'],
  },
  {
    name: 'Standard Chartered',
    tag: locale === 'de' ? 'Für Expats' : 'Expat-friendly',
    ok: locale === 'de' ? '✅ Expats' : '✅ Expats',
    points: locale === 'de'
      ? ['Internationale Präsenz in vielen Ländern', 'Praktisch bei Überweisungen ins Heimatland', 'Beliebt bei Expats mit Auslandsbezug']
      : ['International presence in many countries', 'Handy for transfers back home', 'Popular with globally mobile expats'],
  },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/singapore/paynow-for-foreigners' },
};

export default function PayNowForForeignersPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-paynow-foreigners-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <PageContent locale={locale} />
    </>
  );
}

function PageContent({ locale }: { locale: 'en' | 'de' }) {
  const userTypes = USER_TYPES(locale);
  const steps     = EXPAT_STEPS(locale);
  const reqs      = REQUIREMENTS(locale);
  const banks     = BANKS(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
          { label: locale === 'de' ? 'Singapur' : 'Singapore', href: '/guides/singapore' },
          { label: locale === 'de' ? 'PayNow für Ausländer' : 'PayNow for Foreigners' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'PayNow für Ausländer und Expats in Singapur' : 'PayNow for Foreigners and Expats in Singapore'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Du lebst oder arbeitest in Singapur? So bekommst du vollen PayNow-Zugang'
            : "Living or working in Singapore? Here's how to get full PayNow"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Three user types */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Drei Arten ausländischer Nutzer' : 'Three Types of Foreign Users'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {userTypes.map((ut) => (
              <div key={ut.title} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                <div className="text-3xl">{ut.icon}</div>
                <h3 className="font-semibold text-slate-900 text-sm">{ut.title}</h3>
                <ul className="text-xs text-slate-600 space-y-1">
                  {ut.lines.map((l) => <li key={l}>{l}</li>)}
                </ul>
                {ut.link && (
                  <Link href={ut.link.href as `/${string}`} className="text-xs font-medium text-blue-700 hover:underline">
                    {ut.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* How expats get full PayNow */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'So bekommen Expats vollen PayNow-Zugang' : 'How Expats Get Full PayNow'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            <p>
              {locale === 'de'
                ? 'Anders als Touristen können Ausländer mit gültigem Pass PayNow genauso nutzen wie Einheimische. Der Schlüssel ist die FIN (Foreign Identification Number) — sie steht auf deinem Pass und funktioniert bei Banken und Behörden wie die NRIC eines Staatsbürgers. Mit FIN und lokalem Bankkonto kannst du PayNow registrieren, Geld per Handynummer senden und empfangen und jeden SGQR-Code scannen.'
                : "Unlike tourists, foreigners with a valid pass can use PayNow exactly like locals. The key is your FIN (Foreign Identification Number) — it's printed on your pass and works with banks and government services the way a citizen's NRIC does. With a FIN and a local bank account you can register PayNow, send and receive money by mobile number, and scan any SGQR code."}
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1 text-sm">
              <p className="font-semibold text-slate-800">{locale === 'de' ? 'Voraussetzungen' : 'Requirements'}</p>
              <ul className="text-slate-600 space-y-0.5">
                <li>• {locale === 'de' ? 'Gültiger Pass: Employment Pass, S Pass, Dependant Pass oder Student Pass' : 'Valid pass: Employment Pass, S Pass, Dependant Pass or Student Pass'}</li>
                <li>• {locale === 'de' ? 'FIN (Foreign Identification Number) — steht auf deinem Pass' : 'FIN (Foreign Identification Number) — printed on your pass'}</li>
                <li>• {locale === 'de' ? 'Ein singapurisches Bankkonto' : 'A Singapore bank account'}</li>
              </ul>
            </div>
            <p className="text-sm text-slate-500">
              {locale === 'de'
                ? 'Hinweis: Die genauen Anforderungen unterscheiden sich je nach Bank und Pass-Typ — Dependant- und Student-Pass-Inhaber werden nicht von jeder Bank digital akzeptiert.'
                : 'Note: exact requirements vary by bank and pass type — not every bank onboards Dependant Pass or Student Pass holders digitally.'}
            </p>
          </div>
          <div className="space-y-3">
            {steps.map((s) => (
              <div key={s.num} className="flex gap-4">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
                  style={{ backgroundColor: '#EF4444' }}
                >
                  {s.num}
                </div>
                <div className="pt-1">
                  <p className="text-sm font-semibold text-slate-800">{s.title}</p>
                  <ul className="text-xs text-slate-500 mt-0.5 space-y-0.5">
                    {s.lines.map((l) => <li key={l}>— {l}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  {reqs.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reqs.rows.map((row) => (
                  <tr key={row.req} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">{row.req}</td>
                    <td className="px-4 py-3 text-center">{row.t}</td>
                    <td className="px-4 py-3 text-center">{row.e}</td>
                    <td className="px-4 py-3 text-center">{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Banks */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Ausländerfreundliche Banken in Singapur' : 'Foreigner-Friendly Singapore Banks'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {banks.map((bank) => (
              <div key={bank.name} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900">🏦 {bank.name}</p>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: '#EF4444' }}>
                    {bank.tag}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-500">
                  {locale === 'de' ? 'Ausländer: ' : 'Foreigners: '}{bank.ok}
                </p>
                <ul className="text-xs text-slate-600 space-y-0.5">
                  {bank.points.map((p) => <li key={p}>• {p}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            💡 {locale === 'de'
              ? 'Auch einige Digitalbanken wie Trust Bank oder GXS nehmen inzwischen Ausländer mit gültigem Pass auf — prüfe die aktuellen Voraussetzungen direkt beim Anbieter.'
              : 'Some digital banks such as Trust Bank and GXS also onboard foreigners with a valid pass — check the current eligibility directly with the provider.'}
          </div>
        </section>

        {/* FIN vs UEN */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'PayNow über FIN vs. UEN' : 'PayNow via FIN vs UEN'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">👤 FIN</h3>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• {locale === 'de' ? 'Für ausländische Privatpersonen' : 'For individual foreigners'}</li>
                <li>• {locale === 'de' ? 'Proxy: FIN oder singapurische Handynummer' : 'Proxy: FIN or Singapore mobile number'}</li>
                <li>• {locale === 'de' ? 'Für Privatpersonen kostenlos' : 'Free for individuals'}</li>
                <li>• {locale === 'de' ? 'Ideal für Miete teilen, Restaurantrechnungen, Freunde' : 'Ideal for splitting rent, dinner bills, friends'}</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="font-semibold text-slate-900">🏬 UEN</h3>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>• {locale === 'de' ? 'Für registrierte Unternehmen (PayNow Corporate)' : 'For registered businesses (PayNow Corporate)'}</li>
                <li>• {locale === 'de' ? 'Proxy: die UEN des Unternehmens' : "Proxy: the company's UEN"}</li>
                <li>• {locale === 'de' ? 'Basis für SGQR-Labels und Rechnungs-QRs' : 'Basis for SGQR labels and invoice QRs'}</li>
                <li>• {locale === 'de' ? 'Bankgebühren je nach Geschäftskonto' : 'Bank fees depend on your business account'}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Praktische Tipps für Expats' : 'Practical Expat Tips'}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              ['🔑', 'Singpass einrichten — damit laufen die meisten Behörden- und Banking-Dienste digital'],
              ['📱', 'Handynummer als PayNow-Proxy registrieren — am einfachsten zu teilen'],
              ['💸', 'DBS PayLah! ist die meistgenutzte P2P-App — viele Freunde und Kollegen nutzen sie'],
              ['🔒', 'Vor jeder Überweisung den angezeigten Empfängernamen prüfen'],
            ] : [
              ['🔑', 'Set up Singpass — it unlocks most government and banking services digitally'],
              ['📱', 'Register your mobile number as your PayNow proxy — easiest to share'],
              ['💸', 'DBS PayLah! is the most widely used P2P app — many friends and colleagues use it'],
              ['🔒', 'Always check the recipient name shown before confirming a transfer'],
            ]).map(([icon, tip]) => (
              <li key={tip} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm text-slate-700">
                <span>{icon}</span> {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#991b1b' }}>
            {locale === 'de' ? 'Deinen eigenen PayNow-QR-Code erstellen' : 'Create your own PayNow QR code'}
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
              icon="📱"
              name={locale === 'de' ? 'SGQR erklärt' : 'SGQR Explained'}
              url="/guides/singapore/sgqr-explained"
              description={locale === 'de' ? 'Singapurs einheitlicher QR-Standard' : "Singapore's unified QR standard"}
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
          </div>
        </section>

      </div>
    </div>
  );
}
