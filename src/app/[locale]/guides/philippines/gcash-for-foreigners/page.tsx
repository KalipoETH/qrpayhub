import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'GCash for Foreigners & Tourists in the Philippines 2026 – Can You Register?';
const TITLE_DE = 'GCash für Ausländer & Touristen auf den Philippinen 2026 – Kann man sich registrieren?';
const DESC_EN =
  "Can foreigners use GCash in the Philippines? Registration needs a local number and ID, and eligibility varies. Here's what works for tourists, expats and OFWs' families.";
const DESC_DE =
  'Können Ausländer GCash auf den Philippinen nutzen? Die Registrierung braucht eine lokale Nummer und einen Ausweis, und die Voraussetzungen variieren. Das funktioniert für Touristen, Expats und Familien von OFWs.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['gcash for foreigners', 'gcash tourist registration', 'can foreigners use gcash', 'gcash foreign passport', 'gcash expat', 'maya for foreigners'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines/gcash-for-foreigners'),
    openGraph: buildOpenGraph(locale, '/guides/philippines/gcash-for-foreigners', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const USER_TYPES = [
  {
    icon: '🏖️',
    en: ['Tourist (short visit)', 'You may be able to register with a local SIM — eligibility varies. If it doesn’t work, cards + cash cover your trip.'],
    de: ['Tourist (kurzer Besuch)', 'Eine Registrierung mit lokaler SIM kann klappen — die Voraussetzungen variieren. Wenn nicht, decken Karte + Bargeld deine Reise ab.'],
  },
  {
    icon: '🏢',
    en: ['Expat / long-term resident', 'Local SIM plus ID (e.g. passport, residence documents). Fuller access once verified.'],
    de: ['Expat / Langzeitaufenthalt', 'Lokale SIM plus Ausweis (z. B. Pass, Aufenthaltsdokumente). Nach Verifizierung umfassenderer Zugang.'],
  },
  {
    icon: '👨‍👩‍👧',
    en: ['Foreign spouse / OFW family', 'Often use a local number + ID; handy for receiving money from family abroad.'],
    de: ['Ausländische Ehepartner / OFW-Familie', 'Nutzen oft eine lokale Nummer + Ausweis; praktisch, um Geld von Familie im Ausland zu empfangen.'],
  },
];

const SETUP_STEPS_EN = [
  'Get a Philippine SIM (Globe, Smart or DITO) — SIM registration with your passport is required.',
  'Download GCash and register with your local number (you’ll receive an OTP by SMS).',
  'Complete identity verification (passport or other ID, plus a selfie) if prompted.',
  'Check your verification tier and limits in the app.',
  'Cash in via a partner outlet or a linked card (where supported) — start small.',
];
const SETUP_STEPS_DE = [
  'Philippinische SIM besorgen (Globe, Smart oder DITO) — die SIM-Registrierung mit deinem Pass ist Pflicht.',
  'GCash herunterladen und mit der lokalen Nummer registrieren (du bekommst einen Code per SMS).',
  'Identitätsprüfung abschließen (Pass oder anderer Ausweis plus Selfie), falls verlangt.',
  'Verifizierungsstufe und Limits in der App prüfen.',
  'Über eine Partnerfiliale oder eine verknüpfte Karte (wo unterstützt) Guthaben aufladen — klein anfangen.',
];

const ALTERNATIVES = [
  { icon: '💳', en: ['Contactless cards', 'Malls, hotels, chains and bigger restaurants.'],              de: ['Kontaktlose Karten', 'Malls, Hotels, Ketten und größere Restaurants.'] },
  { icon: '💵', en: ['Cash (pesos)', 'Works everywhere — jeepneys, tricycles, markets, sari-sari stores.'], de: ['Bargeld (Pesos)', 'Funktioniert überall — Jeepneys, Tricycles, Märkte, Sari-Sari-Läden.'] },
  { icon: '🌐', en: ['Wise / Revolut', 'Good rates for ATM withdrawals and card payments.'],            de: ['Wise / Revolut', 'Gute Kurse für Abhebungen und Kartenzahlungen.'] },
];

const TIPS = [
  { icon: '📶', en: 'Buy a SIM at the airport (Globe / Smart counters in arrivals)',  de: 'SIM am Flughafen kaufen (Globe-/Smart-Schalter in der Ankunftshalle)' },
  { icon: '🛂', en: 'Keep your passport handy — you need it for SIM and app KYC',     de: 'Pass griffbereit halten — du brauchst ihn für SIM- und App-Verifizierung' },
  { icon: '🪙', en: 'Start with a small cash-in to test limits and acceptance',      de: 'Mit einer kleinen Aufladung starten, um Limits und Akzeptanz zu testen' },
  { icon: '🔐', en: 'Never share your MPIN or OTP — GCash staff will never ask for it', de: 'MPIN oder Einmalcode nie weitergeben — GCash-Mitarbeiter fragen nie danach' },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/philippines/gcash-for-foreigners' },
};

export default function GCashForForeignersPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-gcash-foreigners-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <PageContent locale={locale} />
    </>
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((text, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#0038A8' }}>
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
          { label: de ? 'Philippinen' : 'Philippines', href: '/guides/philippines' },
          { label: de ? 'GCash für Ausländer' : 'GCash for Foreigners' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'GCash für Ausländer auf den Philippinen' : 'GCash for Foreigners in the Philippines'}
        </h1>
        <p className="text-lg text-slate-500">
          {de
            ? 'Können sich Touristen und Expats registrieren? Die ehrliche Antwort'
            : 'Can tourists and expats register? The honest answer'}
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
                  GCash ist die wichtigste Zahlungs-App der Philippinen — aber sie wurde für Filipinos gebaut.
                  Die Registrierung verlangt bisher eine <strong>philippinische Handynummer</strong> und eine{' '}
                  <strong>Identitätsprüfung (KYC)</strong>.
                </p>
                <p>
                  Der Zugang für Ausländer und Touristen hat sich erweitert, doch Voraussetzungen und
                  Prüfregeln ändern sich. Welche ausländischen Ausweise akzeptiert werden und welche Funktionen
                  du danach nutzen kannst, kann sich von Monat zu Monat unterscheiden.{' '}
                  <strong>Prüfe die aktuellen Voraussetzungen immer direkt in der App.</strong>
                </p>
                <p>
                  Praktisch beginnt fast alles mit einer <strong>philippinischen SIM-Karte</strong> von Globe,
                  Smart oder DITO. Ohne lokale Nummer kommst du in der Regel nicht weit.
                </p>
                <p>
                  Ein vollständig verifiziertes Konto schaltet höhere Limits und mehr Funktionen frei — etwa
                  Überweisungen an Banken oder höhere Aufladebeträge. Unverifizierte Konten sind stark
                  eingeschränkt.
                </p>
                <p>
                  Und wenn es nicht klappt: kein Drama. <strong>Karte + Bargeld decken alles ab</strong>, was
                  du als Tourist brauchst.
                </p>
              </>
            ) : (
              <>
                <p>
                  GCash is the Philippines&apos; most important payment app — but it was built for Filipinos.
                  Registration has historically required a <strong>Philippine mobile number</strong> and{' '}
                  <strong>identity verification (KYC)</strong>.
                </p>
                <p>
                  Access for foreigners and tourists has been expanding, but eligibility and verification rules
                  change. Which foreign IDs are accepted, and which features you can use afterwards, can differ
                  from one month to the next.{' '}
                  <strong>Always check current requirements in the app.</strong>
                </p>
                <p>
                  In practice, almost everything starts with a <strong>Philippine SIM card</strong> from Globe,
                  Smart or DITO. Without a local number you usually won&apos;t get far.
                </p>
                <p>
                  A fully verified account unlocks higher limits and more features — such as transfers to banks
                  or larger cash-ins. Unverified accounts are heavily restricted.
                </p>
                <p>
                  And if it doesn&apos;t work out: no drama. <strong>Cards + cash cover everything</strong> you
                  need as a tourist.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Three types */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Drei Arten ausländischer Nutzer' : 'Three Types of Foreign Users'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {USER_TYPES.map((u) => {
              const [title, text] = de ? u.de : u.en;
              return (
                <div key={title} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                  <p className="text-3xl">{u.icon}</p>
                  <h3 className="font-semibold text-slate-900">{title}</h3>
                  <p className="text-sm text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Setup */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'So kannst du GCash als Ausländer einrichten' : 'How a Foreigner Can Try to Set Up GCash'}
          </h2>
          <StepList steps={de ? SETUP_STEPS_DE : SETUP_STEPS_EN} />
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Ablauf und Akzeptanz ausländischer Ausweise ändern sich — prüfe die aktuellen Voraussetzungen in der App. Eine Freischaltung ist nicht garantiert. Plane deine Reise so, dass du GCash nicht zwingend brauchst.'
              : "Steps and acceptance of foreign IDs change — check current eligibility in the app. There's no guarantee of approval. Plan your trip so you don't depend on GCash."}
          </div>
          <p className="text-sm">
            <Link href="/guides/philippines/how-to-use-gcash" className="text-blue-700 font-medium hover:underline">
              {de ? 'Eingerichtet? So bezahlst du mit GCash →' : 'Set up? Here’s how to pay with GCash →'}
            </Link>
          </p>
        </section>

        {/* Maya */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Maya als Alternative' : 'Maya as an Alternative'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Maya ist das zweitgrößte E-Wallet der Philippinen und funktioniert ebenfalls mit QR Ph. Die Voraussetzungen sind ähnlich: lokale Nummer und Identitätsprüfung. Manche Reisende kommen zu einem bestimmten Zeitpunkt bei der einen App leichter durch als bei der anderen — wenn GCash nicht klappt, probiere Maya (und umgekehrt). Auch hier gilt: Voraussetzungen aktuell in der App prüfen.'
              : "Maya is the Philippines' second-largest e-wallet and also works with QR Ph. Requirements are similar: a local number and identity verification. Some travellers find one app easier to get through than the other at a given time — if GCash doesn't work, try Maya (and vice versa). Again: check current eligibility in the app."}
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
              ? 'Ausländische QR-Apps funktionieren auf den Philippinen — wenn überhaupt — nur bei teilnehmenden Händlern; eine Karte ist der zuverlässige Plan B.'
              : 'Foreign QR apps work in the Philippines — if at all — only at participating merchants; a card is the reliable fallback.'}
          </p>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Praktische Tipps' : 'Practical Tips'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map((t) => (
              <div key={t.en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{t.icon}</span>
                <span className="text-sm text-slate-700">{de ? t.de : t.en}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
            {de ? 'Was Touristen wirklich brauchen' : 'What tourists really need'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Karten, Bargeld, GCash und Geldautomaten — der komplette Überblick für deine Reise.'
              : 'Cards, cash, GCash and ATMs — the complete overview for your trip.'}
          </p>
          <Link
            href="/guides/philippines/philippines-tourist-payment-guide"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#0038A8' }}
          >
            {de ? 'Zum Reise-Zahlungsguide →' : 'Read the tourist payment guide →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu den Philippinen' : 'Related in the Philippines'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={de ? 'Wie man GCash benutzt' : 'How to Use GCash'}
              url="/guides/philippines/how-to-use-gcash"
              description={de ? 'Per QR Ph bezahlen, senden, ein- und auszahlen' : 'Pay by QR Ph, send, cash in and out'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="✈️"
              name={de ? 'Bargeldlos reisen' : 'Cashless Travel Philippines'}
              url="/guides/philippines/cashless-travel-philippines"
              description={de ? 'Von Manila bis Palawan' : 'From Manila to Palawan'}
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
          </div>
        </section>

      </div>
    </div>
  );
}
