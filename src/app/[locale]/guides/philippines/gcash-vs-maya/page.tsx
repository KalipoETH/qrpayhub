import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Accordion from '@/components/ui/Accordion';
import type { AccordionItem } from '@/components/ui/Accordion';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = 'GCash vs Maya 2026 – Which Philippine E-Wallet Is Better?';
const TITLE_DE = 'GCash vs Maya 2026 – Welches philippinische E-Wallet ist besser?';
const DESC_EN =
  'GCash vs Maya compared: users, features, cash-in options, tourist access and which Philippine e-wallet to choose. An honest side-by-side for 2026.';
const DESC_DE =
  'GCash vs Maya im Vergleich: Nutzer, Funktionen, Aufladeoptionen, Zugang für Touristen und welches philippinische E-Wallet du wählen solltest. Ein ehrlicher Vergleich für 2026.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['gcash vs maya', 'gcash or maya', 'best e-wallet philippines', 'maya bank vs gcash', 'gcash maya tourist'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/philippines/gcash-vs-maya'),
    openGraph: buildOpenGraph(locale, '/guides/philippines/gcash-vs-maya', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

const COMPARISON = [
  { en: ['Users',                  'Largest (~90M+)',                 'Strong #2'],                  de: ['Nutzer',                 'Am größten (~90 Mio.+)',          'Starke Nr. 2'] },
  { en: ['QR Ph payments',         '✅',                              '✅'],                          de: ['QR-Ph-Zahlungen',        '✅',                              '✅'] },
  { en: ['Digital bank / savings', 'GSave (via partner banks)',       'Maya Bank (built-in)'],       de: ['Digitalbank / Sparen',   'GSave (über Partnerbanken)',      'Maya Bank (integriert)'] },
  { en: ['Cash-in options',        'Very wide (7-Eleven, partners)',  'Wide'],                       de: ['Aufladeoptionen',        'Sehr breit (7-Eleven, Partner)',  'Breit'] },
  { en: ['Merchant acceptance',    'Broadest',                        'Wide'],                       de: ['Händlerakzeptanz',       'Am breitesten',                   'Breit'] },
  { en: ['Tourist registration',   'PH number + KYC (varies)',        'PH number + KYC (varies)'],   de: ['Registrierung Touristen', 'PH-Nummer + KYC (variiert)',     'PH-Nummer + KYC (variiert)'] },
  { en: ['Online / bills',         '✅',                              '✅'],                          de: ['Online / Rechnungen',    '✅',                              '✅'] },
  { en: ['Investments / crypto',   'GStocks / GCrypto',               'Maya funds / crypto'],        de: ['Investments / Krypto',   'GStocks / GCrypto',               'Maya-Fonds / Krypto'] },
];

const CHOOSE = [
  { icon: '🏆', en: ['Maximum acceptance / the default', 'GCash'],                                            de: ['Maximale Akzeptanz / der Standard', 'GCash'] },
  { icon: '🏦', en: ['Built-in savings with interest, promos', 'Maya'],                                       de: ['Integriertes Sparen mit Zinsen, Aktionen', 'Maya'] },
  { icon: '✈️', en: ['Tourists', 'Whichever you can register — acceptance is similar since both use QR Ph'],   de: ['Touristen', 'Die, bei der du dich registrieren kannst — die Akzeptanz ist ähnlich, da beide QR Ph nutzen'] },
  { icon: '🤝', en: ['Many Filipinos', 'Keep both and use whichever has the better promo'],                   de: ['Viele Filipinos', 'Haben beide und nutzen die mit der besseren Aktion'] },
];

const FAQ_EN: AccordionItem[] = [
  { id: 'faq-1', question: 'Which is more widely accepted, GCash or Maya?', answer: 'GCash has the broadest merchant network. But because both support QR Ph, a QR Ph code at the counter can be paid with either app.' },
  { id: 'faq-2', question: 'Can tourists use GCash or Maya?',              answer: 'Possibly — both need a Philippine mobile number and identity verification, and eligibility varies. Check current eligibility in the app; cards and cash are the reliable fallback.' },
  { id: 'faq-3', question: 'Do GCash and Maya scan the same QR codes?',    answer: 'Yes, for QR Ph codes. Both apps read the national QR Ph standard, so the same merchant code works in either. Older app-specific codes may only work in their own app.' },
  { id: 'faq-4', question: 'Which has better rates or promos?',            answer: 'It changes. Maya is often associated with higher savings interest via Maya Bank and frequent promos, while GCash runs its own offers. Compare current rates in each app.' },
  { id: 'faq-5', question: 'Can I use both?',                              answer: 'Yes — many Filipinos keep both. You can register each with the same mobile number, subject to each app’s verification.' },
];

const FAQ_DE: AccordionItem[] = [
  { id: 'faq-1', question: 'Was wird breiter akzeptiert, GCash oder Maya?', answer: 'GCash hat das breiteste Händlernetz. Da aber beide QR Ph unterstützen, lässt sich ein QR-Ph-Code an der Kasse mit beiden Apps bezahlen.' },
  { id: 'faq-2', question: 'Können Touristen GCash oder Maya nutzen?',      answer: 'Möglicherweise — beide brauchen eine philippinische Handynummer und eine Identitätsprüfung, und die Voraussetzungen variieren. Prüfe sie aktuell in der App; Karte und Bargeld sind der zuverlässige Plan B.' },
  { id: 'faq-3', question: 'Scannen GCash und Maya dieselben QR-Codes?',    answer: 'Ja, bei QR-Ph-Codes. Beide Apps lesen den nationalen QR-Ph-Standard, derselbe Händlercode funktioniert also in beiden. Ältere App-eigene Codes funktionieren eventuell nur in ihrer eigenen App.' },
  { id: 'faq-4', question: 'Wer hat bessere Konditionen oder Aktionen?',    answer: 'Das wechselt. Maya wird oft mit höheren Sparzinsen über Maya Bank und häufigen Aktionen verbunden, GCash hat eigene Angebote. Vergleiche die aktuellen Konditionen in beiden Apps.' },
  { id: 'faq-5', question: 'Kann ich beide nutzen?',                        answer: 'Ja — viele Filipinos haben beide. Du kannst beide mit derselben Handynummer registrieren, vorbehaltlich der jeweiligen Verifizierung.' },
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
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/philippines/gcash-vs-maya' },
};

export default function GCashVsMayaPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  const jsonLdFaq = buildJsonLdFaq(locale === 'de' ? FAQ_DE : FAQ_EN);
  return (
    <>
      <Script id="json-ld-gcash-vs-maya-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <Script id="json-ld-gcash-vs-maya-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <PageContent locale={locale} />
    </>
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
          { label: 'GCash vs Maya' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">GCash vs Maya 2026</h1>
        <p className="text-lg text-slate-500">
          {de ? 'Die zwei großen E-Wallets der Philippinen im Vergleich' : "The Philippines' two big e-wallets, compared"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* Quick verdict */}
        <section className="rounded-2xl p-6 space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <h2 className="text-lg font-bold" style={{ color: '#1e3a8a' }}>{de ? 'Kurzes Fazit' : 'Quick Verdict'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="bg-white rounded-xl p-4 border border-blue-100">
              <p className="font-semibold text-slate-900">💙 GCash</p>
              <p className="text-slate-600">
                {de ? 'Am größten, am breitesten akzeptiert — die Standardwahl.' : 'Biggest, most widely accepted — the default choice.'}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-blue-100">
              <p className="font-semibold text-slate-900">💚 Maya</p>
              <p className="text-slate-600">
                {de
                  ? 'Starker Herausforderer mit integrierter Bank und Sparkonto, teils bessere Zinsen und Aktionen.'
                  : 'Strong challenger with a built-in bank and savings, sometimes better rates and promos.'}
              </p>
            </div>
          </div>
          <p className="text-sm" style={{ color: '#1e3a8a' }}>
            {de
              ? 'Beide nutzen QR Ph — sie scannen also dieselben Händlercodes.'
              : 'Both use QR Ph, so both scan the same merchant codes.'}
          </p>
        </section>

        {/* Market position */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Marktposition' : 'Market Position'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  <strong>GCash</strong> ist das dominierende E-Wallet der Philippinen. Betreiber ist Mynt (mit
                  Globe, Ant Group und Ayala im Hintergrund), die Nutzerbasis wird auf über 90 Millionen
                  geschätzt. Für viele Filipinos ist GCash schlicht „das“ Zahlungs-App — von Rechnungen über
                  Überweisungen bis zum Einkauf im Sari-Sari-Laden.
                </p>
                <p>
                  <strong>Maya</strong> (früher PayMaya) ist die klare Nummer zwei mit mehreren zehn Millionen
                  Nutzern. Ihr Alleinstellungsmerkmal ist <strong>Maya Bank</strong>, eine lizenzierte
                  Digitalbank, die direkt in der App steckt — inklusive Sparkonto mit Zinsen.
                </p>
                <p>
                  Für den Alltag ist der Unterschied kleiner, als die Zahlen vermuten lassen: Seit QR Ph
                  akzeptiert ein Händler mit einem QR-Ph-Code beide Apps. GCash punktet mit Reichweite und dem
                  dichtesten Netz an Aufladestellen, Maya mit Bankfunktionen und Aktionen.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>GCash</strong> is the Philippines&apos; dominant e-wallet. It&apos;s run by Mynt (backed by
                  Globe, Ant Group and Ayala), and its user base is estimated at over 90 million. For many
                  Filipinos, GCash simply <em>is</em> the payment app — from bills and transfers to buying at the
                  sari-sari store.
                </p>
                <p>
                  <strong>Maya</strong> (formerly PayMaya) is the clear number two, with tens of millions of
                  users. Its standout feature is <strong>Maya Bank</strong>, a licensed digital bank built right into
                  the app — including a savings account that earns interest.
                </p>
                <p>
                  Day to day, the gap is smaller than the numbers suggest: since QR Ph, a merchant with a QR Ph
                  code accepts both apps. GCash wins on reach and the densest cash-in network; Maya wins on
                  banking features and promos.
                </p>
              </>
            )}
          </div>
        </section>

        {/* Comparison table */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Vergleichstabelle' : 'Comparison Table'}</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{de ? 'Merkmal' : 'Feature'}</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">GCash</th>
                  <th className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">Maya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON.map((r) => {
                  const [feature, g, m] = de ? r.de : r.en;
                  return (
                    <tr key={feature} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-semibold text-slate-700">{feature}</td>
                      <td className="px-4 py-3 text-slate-600">{g}</td>
                      <td className="px-4 py-3 text-slate-600">{m}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400">
            {de
              ? 'Nutzerzahlen sind Schätzungen; Funktionen, Partner und Konditionen ändern sich — prüfe den aktuellen Stand in der jeweiligen App.'
              : 'User numbers are estimates; features, partners and rates change — check the current details in each app.'}
          </p>
        </section>

        {/* Which to choose */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Welches solltest du wählen?' : 'Which Should You Choose?'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CHOOSE.map((c) => {
              const [who, pick] = de ? c.de : c.en;
              return (
                <div key={who} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-sm space-y-1">
                  <p className="font-semibold text-slate-800">{c.icon} {who}</p>
                  <p className="text-slate-600">→ {pick}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* For tourists */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Für Touristen (ehrlich)' : 'For Tourists (Honest)'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Beide Apps brauchen eine philippinische Handynummer und eine Identitätsprüfung; die Voraussetzungen variieren. Wenn du dich bei einer registrieren kannst, kannst du bei QR-Ph-Händlern bezahlen — welche es ist, spielt kaum eine Rolle.'
              : "Both apps need a Philippine mobile number and verification; eligibility varies. If you can register one, you can pay at QR Ph merchants — which one hardly matters."}
          </p>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Prüfe die aktuellen Voraussetzungen in der App. Karte und Bargeld bleiben der zuverlässige Plan B; QR-Apps aus deinem Heimatland funktionieren — wenn überhaupt — nur bei teilnehmenden Händlern.'
              : 'Check current eligibility in the app. Cards and cash remain the reliable fallback; QR apps from your home country work — if at all — only at participating merchants.'}
          </div>
          <p className="text-sm">
            <Link href="/guides/philippines/gcash-for-foreigners" className="text-blue-700 font-medium hover:underline">
              {de ? 'GCash als Ausländer einrichten →' : 'Setting up GCash as a foreigner →'}
            </Link>
          </p>
        </section>

        {/* FAQ */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Häufige Fragen' : 'FAQ'}</h2>
          <Accordion items={de ? FAQ_DE : FAQ_EN} />
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <p className="font-semibold text-lg" style={{ color: '#1e3a8a' }}>
            {de ? 'Ein QR-Ph-Code für beide Apps — jetzt mit festem Betrag' : 'One QR Ph code for both apps — now with a fixed amount'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Wir erstellen keine QR-Ph-Codes von Grund auf — deine Bank oder dein E-Wallet stellt sie aus (in GCash oder Maya: „Receive“ / „My QR“). Unser Tool fügt deinem vorhandenen Code einen festen Betrag hinzu. Teste zuerst mit einem kleinen Betrag.'
              : 'We don\'t create QR Ph codes from scratch — your bank or e-wallet issues them (in GCash or Maya: "Receive" / "My QR"). Our tool adds a fixed amount to the code you already have. Test with a small amount first.'}
          </p>
          <Link
            href="/qr-ph/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#0038A8' }}
          >
            {de ? 'Betrag zu deinem QR Ph hinzufügen →' : 'Add an amount to your QR Ph →'}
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
              icon="📱"
              name={de ? 'QR Ph erklärt' : 'QR Ph Explained'}
              url="/guides/philippines/qr-ph-explained"
              description={de ? 'Wie der nationale QR-Standard funktioniert' : 'How the national QR standard works'}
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
