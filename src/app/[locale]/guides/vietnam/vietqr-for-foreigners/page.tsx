import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'VietQR for Foreigners & Expats in Vietnam 2026 – Bank Account Guide';
const TITLE_DE = 'VietQR für Ausländer und Expats in Vietnam 2026 – Bankkonto-Guide';
const DESC_EN =
  'Foreigners can use VietQR once they have a Vietnamese bank account. Which banks open accounts for expats, what documents you need, and what tourists can do instead.';
const DESC_DE =
  'Ausländer können VietQR nutzen, sobald sie ein vietnamesisches Bankkonto haben. Welche Banken Konten für Expats eröffnen, welche Unterlagen du brauchst — und was Touristen stattdessen tun können.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['vietqr for foreigners', 'vietnam bank account foreigner', 'expat bank account vietnam', 'vietqr expat', 'open bank account vietnam passport'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/vietnam/vietqr-for-foreigners'),
    openGraph: buildOpenGraph(locale, '/guides/vietnam/vietqr-for-foreigners', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const USER_TYPES = [
  {
    icon: '🏖️',
    en: ['Tourist (short visit)', 'No Vietnamese bank account, so no VietQR. Cards + cash cover your trip.'],
    de: ['Tourist (kurzer Besuch)', 'Kein vietnamesisches Bankkonto, also kein VietQR. Karte + Bargeld decken deine Reise ab.'],
  },
  {
    icon: '🏢',
    en: ['Expat with residence / work permit', 'Open an account at a local bank and you get full VietQR — send, receive and show your own code.'],
    de: ['Expat mit Aufenthalts- / Arbeitserlaubnis', 'Mit einem Konto bei einer lokalen Bank hast du vollen VietQR-Zugang — senden, empfangen, eigenen Code zeigen.'],
  },
  {
    icon: '🧳',
    en: ['Long-stay visitor', 'Possible at some banks, depending on visa type and length — it varies by bank and branch.'],
    de: ['Langzeit-Besucher', 'Bei manchen Banken möglich, abhängig von Visumtyp und -dauer — das variiert je nach Bank und Filiale.'],
  },
];

const REQUIREMENTS = [
  { icon: '🛂', en: 'Passport',                                          de: 'Reisepass' },
  { icon: '📄', en: 'Valid visa or temporary residence card (TRC)',     de: 'Gültiges Visum oder Temporary Residence Card (TRC)' },
  { icon: '📱', en: 'Vietnamese phone number registered in your name',  de: 'Vietnamesische Telefonnummer auf deinen Namen' },
  { icon: '💼', en: 'Sometimes a work permit or employer letter',       de: 'Manchmal Arbeitserlaubnis oder Arbeitgeberschreiben' },
];

const BANKS = ['Vietcombank', 'Techcombank', 'VPBank', 'TPBank', 'HSBC Vietnam', 'Shinhan Vietnam'];

const STEPS_EN = [
  'Activate your bank’s mobile app with the login details from the branch.',
  'Find "My QR" / "Receive" in the app — it shows your personal VietQR code.',
  'Share or show the code; payers scan it and the transfer lands in your account.',
  'Scan other people’s VietQR codes to pay or transfer.',
  'Optionally link your account to MoMo or ZaloPay and complete verification there.',
];
const STEPS_DE = [
  'Mobile App der Bank mit den Zugangsdaten aus der Filiale aktivieren.',
  '„My QR“ / „Empfangen“ in der App öffnen — dort steht dein persönlicher VietQR-Code.',
  'Code teilen oder zeigen; Zahler scannen ihn und die Überweisung landet auf deinem Konto.',
  'VietQR-Codes anderer scannen, um zu bezahlen oder zu überweisen.',
  'Optional das Konto mit MoMo oder ZaloPay verknüpfen und dort die Verifizierung abschließen.',
];

const ALTERNATIVES = [
  { icon: '💳', en: ['Contactless cards', 'Hotels, malls, chains and bigger restaurants.'],                 de: ['Kontaktlose Karten', 'Hotels, Malls, Ketten und größere Restaurants.'] },
  { icon: '💵', en: ['Cash (dong)', 'Works everywhere — street food, markets, taxis, small shops.'],        de: ['Bargeld (Đồng)', 'Funktioniert überall — Streetfood, Märkte, Taxis, kleine Läden.'] },
  { icon: '🌐', en: ['Wise / Revolut', 'Good rates for ATM withdrawals and card payments.'],               de: ['Wise / Revolut', 'Gute Kurse für Abhebungen und Kartenzahlungen.'] },
];

const TIPS = [
  { icon: '📶', en: 'Get a local SIM in your name first — banks need the number',      de: 'Zuerst eine lokale SIM auf deinen Namen — die Bank braucht die Nummer' },
  { icon: '🛂', en: 'Bring passport and visa / TRC to the branch',                     de: 'Pass und Visum / TRC in die Filiale mitbringen' },
  { icon: '🇬🇧', en: 'Ask whether the app has an English version',                      de: 'Fragen, ob es die App auf Englisch gibt' },
  { icon: '🏦', en: 'If one branch says no, another branch or bank may say yes',       de: 'Sagt eine Filiale nein, klappt es vielleicht bei einer anderen Filiale oder Bank' },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/vietnam/vietqr-for-foreigners' },
};

export default function VietQRForForeignersPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-vietqr-foreigners-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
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
          { label: de ? 'VietQR für Ausländer' : 'VietQR for Foreigners' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'VietQR für Ausländer und Expats' : 'VietQR for Foreigners & Expats'}
        </h1>
        <p className="text-lg text-slate-500">
          {de ? 'Mit vietnamesischem Bankkonto geht es — so kommst du dahin' : 'It works once you have a Vietnamese bank account — here’s how to get there'}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Intro */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Die ehrliche Lage' : 'The Honest Situation'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'VietQR ist eine Banküberweisung — wer ein vietnamesisches Bankkonto hat, kann es voll nutzen, egal welche Staatsangehörigkeit. Die eigentliche Hürde ist also das Konto. Für Expats mit Aufenthalts- oder Arbeitserlaubnis ist das meist machbar; für Kurzzeit-Touristen in der Regel nicht.'
              : "VietQR is a bank transfer — anyone with a Vietnamese bank account can use it fully, whatever their nationality. So the real hurdle is the account. For expats with residence or a work permit that's usually doable; for short-term tourists it generally isn't."}
          </p>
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

        {/* Requirements */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was du für ein Konto brauchst' : 'What You Need for an Account'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {REQUIREMENTS.map((r) => (
              <div key={r.en} className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                <span className="text-2xl flex-shrink-0">{r.icon}</span>
                <span className="text-sm text-slate-700">{de ? r.de : r.en}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Die Anforderungen unterscheiden sich je nach Bank und sogar Filiale — bestätige sie vor Ort. Eine Kontoeröffnung ist nicht garantiert.'
              : "Requirements differ by bank and even by branch — confirm them in person. Account approval isn't guaranteed."}
          </div>
        </section>

        {/* Banks */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Oft genannte ausländerfreundliche Banken' : 'Banks Often Mentioned as Foreigner-Friendly'}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {BANKS.map((b) => (
              <div key={b} className="bg-white border border-slate-100 rounded-xl p-3 shadow-sm text-sm font-semibold text-slate-800 text-center">
                🏦 {b}
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500">
            {de
              ? 'Erfahrungsberichte, keine Garantie — bestätige Unterlagen und Bedingungen bei der Filiale.'
              : 'Based on common reports, not a guarantee — confirm documents and conditions with the branch.'}
          </p>
        </section>

        {/* Steps */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Sobald du ein Konto hast' : 'Once You Have an Account'}</h2>
          <StepList steps={de ? STEPS_DE : STEPS_EN} />
          <p className="text-sm">
            <Link href="/guides/vietnam/how-to-use-vietqr" className="text-blue-700 font-medium hover:underline">
              {de ? 'VietQR Schritt für Schritt →' : 'VietQR step by step →'}
            </Link>
          </p>
        </section>

        {/* Tourists instead */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was Touristen stattdessen tun können' : 'What Tourists Can Do Instead'}</h2>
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
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
          <p className="font-semibold text-lg" style={{ color: '#7f1d1d' }}>
            {de ? 'Konto eröffnet?' : 'Got your account?'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Erstelle einen VietQR-Code, damit andere dir direkt überweisen können.'
              : 'Create a VietQR code so others can transfer to you directly.'}
          </p>
          <Link
            href="/vietqr/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#DA251D' }}
          >
            {de ? 'VietQR-Code erstellen →' : 'Create VietQR Code →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Vietnam' : 'Related in Vietnam'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="👛"
              name={de ? 'MoMo & ZaloPay für Touristen' : 'MoMo & ZaloPay for Tourists'}
              url="/guides/vietnam/momo-zalopay-for-tourists"
              description={de ? 'Was die E-Wallets für Besucher bedeuten' : 'What the e-wallets mean for visitors'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="📱"
              name={de ? 'VietQR erklärt' : 'VietQR Explained'}
              url="/guides/vietnam/vietqr-explained"
              description={de ? 'Wie der NAPAS-QR-Standard funktioniert' : 'How the NAPAS QR standard works'}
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
