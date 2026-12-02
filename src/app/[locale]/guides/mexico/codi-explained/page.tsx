import type { Metadata } from 'next';
import Script from 'next/script';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import RelatedToolCard from '@/components/ui/RelatedToolCard';
import { buildAlternates, buildOpenGraph, buildTwitterCard } from '@/lib/seo';

const TITLE_EN = "CoDi Explained – Mexico's Official QR Payment System 2026";
const TITLE_DE = 'CoDi erklärt – Mexikos offizielles QR-Zahlungssystem 2026';
const DESC_EN =
  "CoDi is Mexico's official QR payment system by Banxico, built on SPEI. Learn how it works technically, why adoption stayed limited, and how it compares to DiMo.";
const DESC_DE =
  'CoDi ist Mexikos offizielles QR-Zahlungssystem der Banxico, aufgebaut auf SPEI. So funktioniert es technisch, darum blieb die Nutzung begrenzt, und so schneidet es gegen DiMo ab.';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  const title = locale === 'de' ? TITLE_DE : TITLE_EN;
  const description = locale === 'de' ? DESC_DE : DESC_EN;
  return {
    title: `${title} | QRPayHub`,
    description,
    keywords: ['codi explained', 'what is codi mexico', 'cobro digital', 'codi vs dimo', 'codi spei qr', 'codi adoption'],
    robots: { index: true, follow: true },
    alternates: buildAlternates(locale, '/guides/mexico/codi-explained'),
    openGraph: buildOpenGraph(locale, '/guides/mexico/codi-explained', title, description),
    twitter: buildTwitterCard(title, description),
  };
}

// Generated with generateCoDiPayload() from src/lib/standards/codi.ts
// (CLABE 002180001234567896 passes our CLABE checksum validation).
const EXAMPLE_TEXT = `Transferencia SPEI (México)
Beneficiario: Taqueria El Sol
CLABE: 002180001234567896
Banco: BBVA México
Monto: $250.00 MXN
Concepto: Pago factura 001
Referencia: 1234567`;

const CODI_VS_DIMO = [
  { en: ['Type',      'QR / NFC payment',     'Phone-number transfer'], de: ['Typ',          'QR- / NFC-Zahlung',   'Überweisung per Handynummer'] },
  { en: ['Based on',  'SPEI',                 'SPEI'],                  de: ['Basis',        'SPEI',                'SPEI'] },
  { en: ['Use case',  'Merchant collection',  'P2P transfers'],         de: ['Einsatz',      'Händler-Inkasso',     'P2P-Überweisungen'] },
  { en: ['Amount',    'Always required',      'Entered by sender'],     de: ['Betrag',       'Immer Pflicht',       'Vom Sender eingegeben'] },
  { en: ['Adoption',  'Limited',              'Growing'],               de: ['Nutzung',      'Begrenzt',            'Wachsend'] },
];

const CODI_VS_PIX = [
  { en: ['Launched',              '2019',                                  '2020'],                                         de: ['Start',                     '2019',                                   '2020'] },
  { en: ['Operator',              'Banxico',                               'Banco Central do Brasil'],                      de: ['Betreiber',                 'Banxico',                                'Banco Central do Brasil'] },
  { en: ['Proxy keys',            'CLABE or phone',                        'CPF/CNPJ, phone, email, random key'],           de: ['Schlüssel',                 'CLABE oder Telefon',                     'CPF/CNPJ, Telefon, E-Mail, Zufallsschlüssel'] },
  { en: ['Open-amount QR',        'No — amount always required',           'Yes — static and dynamic QR'],                  de: ['QR ohne Betrag',            'Nein — Betrag immer Pflicht',            'Ja — statische und dynamische QR'] },
  { en: ['Everyday adoption',     'Limited',                               'Mass-market'],                                  de: ['Alltagsnutzung',            'Begrenzt',                               'Massenmarkt'] },
];

const LIMITS = [
  { icon: '💳', en: ['Strong card culture', 'Contactless cards already worked well in cities, so there was little reason to switch.'],                         de: ['Starke Kartenkultur', 'Kontaktlose Karten funktionierten in Städten bereits gut — es gab wenig Grund zu wechseln.'] },
  { icon: '💵', en: ['Cash habits', 'A large share of everyday spending — street food, markets, small towns — still runs on cash.'],                         de: ['Bargeld-Gewohnheit', 'Ein großer Teil der Alltagsausgaben — Streetfood, Märkte, kleine Orte — läuft weiter bar.'] },
  { icon: '🏦', en: ['Two-sided friction', 'Both payer and merchant need a Mexican bank account enrolled in SPEI and CoDi.'],                                 de: ['Hürde auf beiden Seiten', 'Zahler und Händler brauchen beide ein mexikanisches, für SPEI und CoDi registriertes Bankkonto.'] },
  { icon: '🔢', en: ['Amount always required', 'Every QR needs a fixed amount, so a simple printed QR at a stall does not work like it does with PIX or PromptPay.'], de: ['Betrag immer Pflicht', 'Jeder QR braucht einen festen Betrag — ein einfacher gedruckter QR am Stand funktioniert nicht wie bei PIX oder PromptPay.'] },
  { icon: '📱', en: ['Mercado Pago got there first', 'Mercado Pago QR spread among merchants with its own app and terminals.'],                                de: ['Mercado Pago war schneller', 'Mercado Pago QR verbreitete sich mit eigener App und eigenen Terminals bei Händlern.'] },
];

const JSON_LD_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE_EN,
  description: DESC_EN,
  author: { '@type': 'Organization', name: 'QRPayHub' },
  publisher: { '@type': 'Organization', name: 'QRPayHub', url: 'https://qrpayhub.com' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://qrpayhub.com/en/guides/mexico/codi-explained' },
};

export default function CoDiExplainedPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale === 'de' ? 'de' : 'en';
  return (
    <>
      <Script id="json-ld-codi-explained-article" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ARTICLE) }} />
      <PageContent locale={locale} />
    </>
  );
}

function CompareTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-left">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-3 font-semibold text-slate-700 border-b border-slate-200">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((r) => (
            <tr key={r[0]} className="hover:bg-slate-50">
              {r.map((cell, i) => (
                <td key={i} className={i === 0 ? 'px-4 py-3 font-semibold text-slate-700' : 'px-4 py-3 text-slate-600'}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
          { label: de ? 'CoDi erklärt' : 'CoDi Explained' },
        ]}
      />

      <header className="space-y-3 pt-4 pb-6 border-b border-slate-100">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {de ? 'CoDi erklärt' : 'CoDi Explained'}
        </h1>
        <p className="text-lg text-slate-500">
          {de
            ? 'Mexikos offizielles QR-System — wie es funktioniert und warum es eine Nische ist'
            : "Mexico's official QR system — how it works and why it's niche"}
        </p>
      </header>

      <div className="space-y-14 pt-4">

        {/* What is CoDi */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Was ist CoDi?' : 'What is CoDi?'}</h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  <strong>CoDi (Cobro Digital)</strong> ist das offizielle QR-Zahlungssystem Mexikos. Es
                  wurde 2019 von der Zentralbank <strong>Banxico</strong> gestartet und baut auf{' '}
                  <strong>SPEI</strong> auf, Mexikos Echtzeitsystem für Überweisungen zwischen Banken.
                </p>
                <p>
                  Die Idee: Ein Händler zeigt einen QR-Code (oder nutzt NFC), der Kunde scannt ihn in seiner
                  Banking-App, und es wird sofort eine SPEI-Überweisung ausgelöst — kostenlos für
                  Verbraucher und rund um die Uhr. Kein Kartenterminal, keine Kartengebühren.
                </p>
                <p>
                  Banxico hat die am SPEI teilnehmenden Banken verpflichtet, CoDi anzubieten. Deshalb ist
                  CoDi in den Apps von BBVA, Santander, Banorte und vielen weiteren Banken verfügbar.
                </p>
                <p>
                  <strong>Ehrlich gesagt:</strong> Verfügbarkeit ist nicht gleich Nutzung. Trotz breiter
                  Bankunterstützung ist die Nutzung im Alltag begrenzt geblieben. Die meisten Menschen in
                  Mexiko bezahlen mit Karte, Bargeld oder Mercado Pago, und für Überweisungen zwischen
                  Personen wächst DiMo, Banxicos neueres System per Handynummer.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>CoDi (Cobro Digital)</strong> is Mexico&apos;s official QR payment system. It was
                  launched in 2019 by the central bank, <strong>Banxico</strong>, and is built on{' '}
                  <strong>SPEI</strong>, Mexico&apos;s real-time interbank transfer system.
                </p>
                <p>
                  The idea: a merchant shows a QR code (or uses NFC), the customer scans it in their banking
                  app, and a SPEI transfer is triggered instantly — free for consumers and available
                  around the clock. No card terminal, no card fees.
                </p>
                <p>
                  Banxico required banks participating in SPEI to offer CoDi. That&apos;s why CoDi is
                  available in the apps of BBVA, Santander, Banorte and many other banks.
                </p>
                <p>
                  <strong>Honestly:</strong> availability isn&apos;t the same as usage. Despite wide bank
                  support, everyday adoption has stayed limited. Most people in Mexico pay by card, cash or
                  Mercado Pago, and for person-to-person transfers DiMo — Banxico&apos;s newer
                  phone-number system — is growing.
                </p>
              </>
            )}
          </div>
        </section>

        {/* How CoDi works */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Wie CoDi funktioniert' : 'How CoDi Works'}</h2>
          <ol className="space-y-3">
            {(de
              ? [
                  'Der Händler erstellt einen CoDi-QR mit Empfänger (CLABE oder Handynummer), Betrag, Konzept und Referenz.',
                  'Der Zahler scannt den QR in seiner mexikanischen Banking-App (oder zahlt per NFC).',
                  'Die App zeigt Empfänger und Betrag — der Betrag ist immer vorgegeben, der Zahler tippt ihn nicht ein.',
                  'Nach Bestätigung per PIN oder Biometrie wird eine SPEI-Überweisung vom Konto des Zahlers ausgelöst.',
                  'Das Geld kommt in Echtzeit beim Händler an, inklusive Konzept und Referenz für den Abgleich.',
                ]
              : [
                  'The merchant creates a CoDi QR with the recipient (CLABE or mobile number), amount, concept and reference.',
                  "The payer scans the QR in their Mexican banking app (or pays via NFC).",
                  "The app shows recipient and amount — the amount is always preset; the payer doesn't type it.",
                  "After confirming with PIN or biometrics, a SPEI transfer is triggered from the payer's account.",
                  'The money reaches the merchant in real time, including concept and reference for reconciliation.',
                ]
            ).map((text, i) => (
              <li key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-sm" style={{ backgroundColor: '#006847' }}>
                  {i + 1}
                </div>
                <p className="text-sm text-slate-700 pt-1">{text}</p>
              </li>
            ))}
          </ol>
          <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200 text-amber-800">
            ⚠️ {de
              ? 'Beide Seiten brauchen ein mexikanisches, für SPEI registriertes Bankkonto. Für Touristen ist CoDi deshalb keine Option — die Karte ist der zuverlässige Plan B.'
              : 'Both sides need a Mexican bank account enrolled in SPEI. That makes CoDi a non-option for tourists — a card is the reliable fallback.'}
          </div>
        </section>

        {/* Official CoDi vs our tool */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {de ? 'Offizielle CoDi-Codes vs. unser SPEI-/CLABE-QR' : 'Official CoDi Codes vs Our SPEI / CLABE QR'}
          </h2>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-3">
            {de ? (
              <>
                <p>
                  Offizielle CoDi-Zahlungsanforderungen („mensajes de cobro“) werden serverseitig über das
                  System der Banxico und eine authentifizierte Bankanbindung erstellt. Eine Website oder ein
                  Browser-Tool kann sie nicht erzeugen — <strong>QRPayHub erstellt keine CoDi-Codes</strong>.
                </p>
                <p>
                  Stattdessen bieten wir einen <strong>SPEI-/CLABE-Überweisungs-QR</strong>: Er enthält die
                  Überweisungsdaten als einfachen, lesbaren Text. Der Zahler scannt ihn mit einer beliebigen
                  Kamera-App, liest die Daten und führt die SPEI-Überweisung dann <strong>manuell</strong> in
                  seiner Banking-App aus. Banking-Apps lösen damit keine Zahlung automatisch aus.
                </p>
              </>
            ) : (
              <>
                <p>
                  Official CoDi payment requests (&ldquo;mensajes de cobro&rdquo;) are created server-side
                  through Banxico&apos;s system and an authenticated bank connection. A website or browser
                  tool can&apos;t produce them — <strong>QRPayHub does not generate CoDi codes</strong>.
                </p>
                <p>
                  Instead, we offer a <strong>SPEI / CLABE transfer-details QR</strong>: it contains the
                  transfer details as plain, readable text. The payer scans it with any camera app, reads the
                  details, then makes the SPEI transfer <strong>manually</strong> in their banking app.
                  Banking apps will not trigger a payment from it automatically.
                </p>
              </>
            )}
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              {de ? 'Was der QR enthält (mit unserem Generator erzeugt)' : 'What the QR contains (generated with our tool)'}
            </p>
            <pre className="bg-slate-100 text-slate-800 text-xs rounded-xl p-4 overflow-x-auto whitespace-pre-wrap break-all">{EXAMPLE_TEXT}</pre>
          </div>
          <p className="text-sm text-slate-500">
            {de
              ? 'Die Beispiel-CLABE (Bankcode 002 = BBVA México) ist fiktiv, besteht aber unsere Prüfziffer-Validierung. Das Tool prüft CLABE-Prüfziffer, Handynummer, Betrag (> 0), Verwendungszweck (max. 35 Zeichen) und Referenz (1–7 Ziffern).'
              : 'The example CLABE (bank code 002 = BBVA México) is fictitious but passes our check-digit validation. The tool validates the CLABE check digit, mobile number, amount (> 0), concept (max. 35 characters) and reference (1–7 digits).'}
          </p>
        </section>

        {/* Why adoption stayed limited */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'Warum die Nutzung begrenzt blieb' : 'Why Adoption Stayed Limited'}</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Technisch funktioniert CoDi. Dass es sich im Alltag nicht durchgesetzt hat, liegt an mehreren Faktoren, die zusammenkommen:'
              : "Technically, CoDi works. That it didn't take off in everyday life comes down to several factors combined:"}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LIMITS.map((l) => {
              const [title, text] = de ? l.de : l.en;
              return (
                <div key={title} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-sm space-y-1">
                  <p className="font-semibold text-slate-800">{l.icon} {title}</p>
                  <p className="text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
          <p className="text-slate-600 leading-relaxed text-[15px]">
            {de
              ? 'Zum Vergleich: Brasiliens PIX startete 2020 mit einfachen Schlüsseln (Telefon, E-Mail, CPF), QR-Codes mit und ohne Betrag und starkem Rückenwind für Händler — und wurde schnell zum Massenphänomen.'
              : "For comparison: Brazil's PIX launched in 2020 with simple keys (phone, email, CPF), QR codes with or without an amount, and a strong push for merchants — and quickly became mass-market."}
          </p>
        </section>

        {/* CoDi vs DiMo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">CoDi vs DiMo</h2>
          <CompareTable
            head={['', 'CoDi (2019)', 'DiMo (2023)']}
            rows={CODI_VS_DIMO.map((r) => (de ? r.de : r.en))}
          />
          <p className="text-sm text-slate-500">
            {de
              ? 'DiMo (Dinero Móvil) ergänzt CoDi: Statt QR-Code genügt die Handynummer des Empfängers. Beide laufen über SPEI.'
              : 'DiMo (Dinero Móvil) complements CoDi: instead of a QR code, the recipient’s mobile number is enough. Both run over SPEI.'}
          </p>
        </section>

        {/* CoDi vs PIX */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">{de ? 'CoDi vs PIX — warum eines funktionierte' : 'CoDi vs PIX — Why One Worked'}</h2>
          <CompareTable
            head={['', 'CoDi 🇲🇽', 'PIX 🇧🇷']}
            rows={CODI_VS_PIX.map((r) => (de ? r.de : r.en))}
          />
          <p className="text-sm">
            <Link href="/guides/brazil/pix-qr-code-explained" className="text-blue-700 font-medium hover:underline">
              {de ? 'Wie PIX-QR-Codes aufgebaut sind →' : 'How PIX QR codes are structured →'}
            </Link>
          </p>
        </section>

        {/* CTA */}
        <div className="rounded-2xl p-6 text-center space-y-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
          <p className="font-semibold text-lg" style={{ color: '#14532d' }}>
            {de ? 'Mexikanisches Konto oder Händler in Mexiko?' : 'Mexican account holder or merchant?'}
          </p>
          <p className="text-sm text-slate-600">
            {de
              ? 'Teile deine Überweisungsdaten als QR — der Zahler liest sie und überweist manuell per SPEI. Kein offizieller CoDi-Code.'
              : 'Share your transfer details as a QR — the payer reads them and transfers manually via SPEI. Not an official CoDi code.'}
          </p>
          <Link
            href="/codi/generator"
            className="inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-sm transition-colors"
            style={{ backgroundColor: '#006847' }}
          >
            {de ? 'SPEI-/CLABE-Überweisungs-QR erstellen →' : 'Create SPEI / CLABE Transfer QR →'}
          </Link>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{de ? 'Mehr zu Mexiko' : 'Related in Mexico'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <RelatedToolCard
              icon="📖"
              name={de ? 'Wie man in Mexiko bezahlt' : 'How to Pay in Mexico'}
              url="/guides/mexico/how-to-pay-in-mexico"
              description={de ? 'Karten, Mercado Pago, CoDi und Bargeld' : 'Cards, Mercado Pago, CoDi and cash'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="💙"
              name={de ? 'Mercado Pago für Touristen' : 'Mercado Pago for Tourists'}
              url="/guides/mexico/mercado-pago-for-tourists"
              description={de ? 'Die nützlichste App für Besucher' : 'The most useful app for visitors'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
            <RelatedToolCard
              icon="🇲🇽"
              name={de ? 'Mexiko Hub' : 'Mexico Hub'}
              url="/guides/mexico"
              description={de ? 'Alles über Bezahlen in Mexiko' : 'Everything about paying in Mexico'}
              visitLabel={de ? 'Lesen →' : 'Read →'}
              external={false}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
