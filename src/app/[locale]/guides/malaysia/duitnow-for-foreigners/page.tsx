import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'DuitNow for Foreigners & Expats in Malaysia 2026 – Full Guide';
const TITLE_DE = 'DuitNow für Ausländer & Expats in Malaysia 2026 – Der komplette Guide';
const DESC_EN =
  "Foreigners and expats in Malaysia can use DuitNow with a local bank account or Touch 'n Go eWallet. Which banks are foreigner-friendly and how to register.";
const DESC_DE =
  "Ausländer und Expats in Malaysia nutzen DuitNow mit einem lokalen Bankkonto oder der Touch 'n Go eWallet. Welche Banken ausländerfreundlich sind und wie die Registrierung funktioniert.";

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['duitnow foreigner', 'duitnow expat', 'malaysia bank account foreigner', 'duitnow passport', 'touch n go foreigner', 'mm2h bank account'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/malaysia/duitnow-for-foreigners'),
    openGraph: buildOpenGraph(locale, '/guides/malaysia/duitnow-for-foreigners', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const USER_TYPES = (locale: 'en' | 'de') => [
  {
    icon: '🏖️',
    title: 'Tourist',
    lines: [
      locale === 'de' ? "→ Touch 'n Go eWallet oder grenzüberschreitender QR" : "→ Touch 'n Go eWallet or cross-border QR",
      locale === 'de' ? '→ Kein malaysisches Konto nötig' : '→ No Malaysian account needed',
    ],
    link: { label: locale === 'de' ? 'DuitNow Touristen-Guide →' : 'DuitNow Tourist Guide →', href: '/guides/malaysia/duitnow-tourist-guide' },
  },
  {
    icon: '🏢',
    title: locale === 'de' ? 'Expat / Employment Pass' : 'Expat / Employment Pass',
    lines: [
      locale === 'de' ? '→ Voller DuitNow-Zugang über lokale Bank' : '→ Full DuitNow via local bank',
      locale === 'de' ? '→ Senden, empfangen, QR scannen' : '→ Send, receive, scan QR',
    ],
    link: null,
  },
  {
    icon: '🏬',
    title: locale === 'de' ? 'Unternehmer' : 'Business owner',
    lines: [
      locale === 'de' ? '→ DuitNow über die Unternehmensregistrierung' : '→ DuitNow via business registration',
      locale === 'de' ? '→ DuitNow QR für die Kasse' : '→ DuitNow QR for the counter',
    ],
    link: { label: locale === 'de' ? 'DuitNow QR erklärt →' : 'DuitNow QR Explained →', href: '/guides/malaysia/duitnow-qr-explained' },
  },
];

const EXPAT_STEPS = (locale: 'en' | 'de') => [
  {
    num: 1,
    title: locale === 'de' ? 'Malaysisches Bankkonto eröffnen' : 'Open a Malaysian bank account',
    lines: locale === 'de'
      ? ['Gültiger Pass + Reisepass + Adressnachweis', 'Oft zusätzlich ein Schreiben des Arbeitgebers', 'Meist persönlich in der Filiale']
      : ['Valid pass + passport + proof of address', 'Often an employer letter as well', 'Usually in person at a branch'],
  },
  {
    num: 2,
    title: locale === 'de' ? 'DuitNow in der Banking-App registrieren' : 'Register DuitNow in your banking app',
    lines: locale === 'de' ? ['Menüpunkt "DuitNow" → "DuitNow ID registrieren"'] : ['Menu "DuitNow" → "Register DuitNow ID"'],
  },
  {
    num: 3,
    title: locale === 'de' ? 'Handynummer oder Passnummer als DuitNow ID verknüpfen' : 'Link your mobile number or passport as DuitNow ID',
    lines: locale === 'de' ? ['Eine malaysische Handynummer ist am bequemsten zu teilen'] : ['A Malaysian mobile number is the easiest to share'],
  },
  {
    num: 4,
    title: locale === 'de' ? 'In wenigen Minuten aktiv' : 'Active within minutes',
    lines: locale === 'de' ? ['Ab sofort senden, empfangen und DuitNow QR scannen'] : ['Send, receive and scan DuitNow QR straight away'],
  },
];

const REQUIREMENTS = (locale: 'en' | 'de') => ({
  headers: locale === 'de'
    ? ['Voraussetzung', 'Tourist', 'Expat', 'Unternehmen']
    : ['Requirement', 'Tourist', 'Expat', 'Business'],
  rows: [
    { req: locale === 'de' ? 'Gültiger Pass (EP, MM2H, DP, Student Pass)' : 'Valid pass (EP, MM2H, DP, Student Pass)', t: '❌', e: '✅', b: '—' },
    { req: locale === 'de' ? 'Reisepass' : 'Passport',                                                         t: '✅', e: '✅', b: '—' },
    { req: locale === 'de' ? 'Unternehmensregistrierung (SSM)' : 'Business registration (SSM)',                 t: '❌', e: '—',  b: '✅' },
    { req: locale === 'de' ? 'Malaysisches Bankkonto' : 'Malaysian bank account',                             t: '❌', e: '✅', b: '✅' },
    { req: locale === 'de' ? 'Voller DuitNow-Zugang' : 'Full DuitNow access',                                 t: '❌', e: '✅', b: '✅' },
  ],
});

const BANKS = (locale: 'en' | 'de') => [
  {
    name: 'Maybank',
    tag: locale === 'de' ? 'Größte Bank' : 'Largest',
    ok: locale === 'de' ? '✅ Mit Pass' : '✅ With pass',
    points: locale === 'de'
      ? ['Größte Bank Malaysias', 'Maybank2u und MAE-App', 'Dichtestes Filial- und ATM-Netz']
      : ["Malaysia's largest bank", 'Maybank2u and MAE app', 'Densest branch and ATM network'],
  },
  {
    name: 'CIMB',
    tag: locale === 'de' ? 'Stark digital' : 'Strong digital',
    ok: locale === 'de' ? '✅ Ausländer' : '✅ Foreigners',
    points: locale === 'de'
      ? ['CIMB-OCTO-App', 'Auch in Singapur, Indonesien und Thailand vertreten', 'Gut für regionale Überweisungen']
      : ['CIMB OCTO app', 'Also present in Singapore, Indonesia and Thailand', 'Handy for regional transfers'],
  },
  {
    name: 'Public Bank',
    tag: locale === 'de' ? 'Weit verbreitet' : 'Widely available',
    ok: locale === 'de' ? '✅ Mit Pass' : '✅ With pass',
    points: locale === 'de'
      ? ['Großes Filialnetz im ganzen Land', 'Solide, konservative Bank', 'PB-engage-App']
      : ['Large branch network nationwide', 'Solid, conservative bank', 'PB engage app'],
  },
  {
    name: 'Hong Leong',
    tag: 'HL Connect',
    ok: locale === 'de' ? '✅ Ausländer' : '✅ Foreigners',
    points: locale === 'de'
      ? ['Hong-Leong-Connect-App', 'Gute digitale Angebote', 'In allen großen Städten vertreten']
      : ['Hong Leong Connect app', 'Good digital offering', 'Present in all major cities'],
  },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/malaysia/duitnow-for-foreigners' },
};

export default function DuitNowForForeignersPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-duitnow-foreigners-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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
          { label: 'Malaysia', href: '/guides/malaysia' },
          { label: locale === 'de' ? 'DuitNow für Ausländer' : 'DuitNow for Foreigners' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {locale === 'de' ? 'DuitNow für Ausländer und Expats in Malaysia' : 'DuitNow for Foreigners and Expats in Malaysia'}
        </h1>
        <p className="text-lg text-slate-500">
          {locale === 'de'
            ? 'Du lebst oder arbeitest in Malaysia? So bezahlst du wie ein Local'
            : "Living or working in Malaysia? Here's how to pay like a local"}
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

        {/* How expats get full DuitNow */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'So bekommen Expats vollen DuitNow-Zugang' : 'How Expats Get Full DuitNow'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            <p>
              {locale === 'de'
                ? 'Mit gültigem Pass und malaysischem Bankkonto kannst du DuitNow genauso nutzen wie Einheimische. Statt der MyKad-Nummer, die nur Staatsbürger und Permanent Residents haben, dient bei Ausländern die Passnummer als DuitNow ID. Noch bequemer ist eine malaysische Handynummer — die lässt sich leicht weitergeben und funktioniert für Überweisungen genauso wie für deinen persönlichen DuitNow-QR-Code.'
                : "With a valid pass and a Malaysian bank account you can use DuitNow exactly like locals. Instead of the MyKad number, which only citizens and permanent residents have, foreigners use their passport number as DuitNow ID. Even more convenient is a Malaysian mobile number — it's easy to share and works for transfers as well as for your personal DuitNow QR code."}
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1 text-sm">
              <p className="font-semibold text-slate-800">{locale === 'de' ? 'Voraussetzungen' : 'Requirements'}</p>
              <ul className="text-slate-600 space-y-0.5">
                <li>• {locale === 'de' ? 'Gültiger Pass: Employment Pass, MM2H, Dependant Pass oder Student Pass' : 'Valid pass: Employment Pass, MM2H, Dependant Pass or Student Pass'}</li>
                <li>• {locale === 'de' ? 'Reisepass (dient Ausländern als DuitNow ID)' : 'Passport (used as DuitNow ID for foreigners)'}</li>
                <li>• {locale === 'de' ? 'Ein malaysisches Bankkonto' : 'A Malaysian bank account'}</li>
              </ul>
            </div>
          </div>
          <div className="space-y-3">
            {steps.map((s) => (
              <div key={s.num} className="flex gap-4">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm"
                  style={{ backgroundColor: '#CC0001' }}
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
            {locale === 'de' ? 'Ausländerfreundliche Banken in Malaysia' : 'Foreigner-Friendly Malaysian Banks'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {banks.map((bank) => (
              <div key={bank.name} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900">🏦 {bank.name}</p>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: '#CC0001' }}>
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
              ? 'Die Anforderungen unterscheiden sich je nach Pass-Typ und Bank — kläre vorab mit der Filiale, welche Dokumente du brauchst.'
              : 'Requirements vary by pass type and bank — confirm with the branch which documents you need before you go.'}
          </div>
        </section>

        {/* Touch 'n Go */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? "Touch 'n Go eWallet für Ausländer" : "Touch 'n Go eWallet for Foreigners"}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            <p>
              {locale === 'de'
                ? "Die Touch 'n Go eWallet ist der einfachste Einstieg — sogar noch bevor du ein Bankkonto hast. Wo unterstützt, registrierst du dich mit Reisepass und ausländischer Handynummer und kannst sofort bei DuitNow-Händlern bezahlen, dazu Maut, Parken und Nahverkehr. Die Auflademöglichkeiten unterscheiden sich allerdings, gerade für ausländische Karten — prüfe die aktuellen Voraussetzungen, bevor du dich darauf verlässt. Sobald du ein malaysisches Konto hast, lädst du die Wallet einfach von dort auf."
                : "Touch 'n Go eWallet is the easiest entry point — even before you have a bank account. Where supported, you register with your passport and a foreign phone number and can pay at DuitNow merchants straight away, plus tolls, parking and transit. Reload options vary, though, especially for foreign cards — check the current eligibility before relying on it. Once you have a Malaysian account, you simply top up from there."}
            </p>
          </div>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {locale === 'de' ? 'Praktische Tipps für Expats' : 'Practical Expat Tips'}
          </h2>
          <ul className="space-y-2">
            {(locale === 'de' ? [
              ['📱', "MAE (Maybank) und Touch 'n Go sind die meistgenutzten Alltags-Apps"],
              ['🔑', 'Handynummer als DuitNow ID registrieren — am einfachsten zu teilen'],
              ['🛣️', "Touch 'n Go für Maut, Parken und Nahverkehr behalten"],
              ['🔒', 'Vor jeder Überweisung den angezeigten Empfängernamen prüfen'],
            ] : [
              ['📱', "MAE (Maybank) and Touch 'n Go are the most-used everyday apps"],
              ['🔑', 'Register your mobile number as your DuitNow ID — easiest to share'],
              ['🛣️', "Keep Touch 'n Go for tolls, parking and transport"],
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
            {locale === 'de' ? 'Du hast schon einen DuitNow QR von deiner Bank?' : 'Already have a DuitNow QR from your bank?'}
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
              icon="📱"
              name={locale === 'de' ? 'DuitNow QR erklärt' : 'DuitNow QR Explained'}
              url="/guides/malaysia/duitnow-qr-explained"
              description={locale === 'de' ? 'Malaysias nationaler QR-Standard' : "Malaysia's national QR standard"}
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
          </div>
        </section>

      </div>
    </div>
  );
}
