import type { LocalizedContent, GuideContent } from '../types'

export const qrPhGuideContent: LocalizedContent<GuideContent> = {
  en: {
    title: 'How QR Ph Works – Complete Guide to Philippines Payment Standard',
    description:
      "Everything about the Philippines' national QR payment standard by BSP: personal and merchant codes, InstaPay network, GCash, Maya, EMV payload and financial inclusion.",
    sections: [
      {
        id: 'what-is-qrph',
        heading: 'What is QR Ph?',
        content:
          "QR Ph is the Philippines' national QR code standard for financial transactions, developed and mandated by the Bangko Sentral ng Pilipinas (BSP) — the country's central bank. Launched in 2021–2022 as part of the Digital Payments Transformation Roadmap (2020–2023), QR Ph unified a fragmented payments landscape where each bank and e-wallet operated its own proprietary QR format. Under QR Ph, any consumer with a mobile banking or e-wallet app can scan a single QR code and pay instantly, regardless of which institution issued their account. The standard is built on the EMV QR Code Merchant Presented Mode (MPM) specification and settles in real time via InstaPay. There are two kinds of code: personal (P2P) codes carry the template \"com.p2pqrpay\" in EMV tag 27, merchant (P2M) codes carry \"ph.ppmi.p2m\" in tag 28. Both name the issuing bank or e-wallet by its BIC (e.g. GXCHPHM2XXX for GCash).",
      },
      {
        id: 'how-it-works',
        heading: 'How QR Ph Works – Step by Step',
        content:
          'The payee gets their QR Ph code from their own bank or e-wallet — in GCash or Maya, for example, under "Receive" / "My QR". The issuer puts its BIC and an account reference into the code; this can\'t be recreated from a phone number alone. The payer opens any QR Ph-enabled app (GCash, Maya, BDO, BPI, Metrobank, Landbank, UnionBank or any other BSP-supervised institution — full interoperability across the InstaPay network). The app reads the EMV payload, identifies the issuing institution by its BIC and routes the payment. Payment details are pre-filled for review. The payer authenticates using PIN, fingerprint, or face ID. The transaction is processed through BancNet\'s InstaPay network in real time — funds arrive within seconds, 24/7/365. Both payer and payee receive instant transaction notifications. The ₱50,000 per-transaction limit applies; larger amounts require PESONet.',
      },
      {
        id: 'proxy-types',
        heading: 'Personal (P2P) vs Merchant (P2M) Codes',
        content:
          "QR Ph codes come in two kinds. Personal (P2P) codes — the ones you download from GCash, Maya or your bank app to receive money — carry the template com.p2pqrpay in EMV tag 27. The account name in tag 59 is often masked for privacy (e.g. \"JU*N D.\"). Merchant (P2M) codes, issued to shops through their acquiring bank or payment provider, carry ph.ppmi.p2m in tag 28. In both, sub-tag 01 holds the BIC of the issuing institution — GXCHPHM2XXX (GCash), PAPHPHM1XXX (Maya), BOPIPHMMXXX (BPI) or BNORPHMMXXX (BDO), for example — and further sub-tags hold the account reference set by that institution. Because only the issuer can create that reference, a working QR Ph can't be built from a phone number; our tool only adds a fixed amount to a code you already have.",
      },
      {
        id: 'payload-emv',
        heading: 'The QR Ph EMV Payload',
        content:
          'QR Ph is based on the EMV QR Code Merchant Presented Mode specification. Tag 00 is 01. Tag 27 (P2P, sub-tag 00 = com.p2pqrpay) or tag 28 (merchant, sub-tag 00 = ph.ppmi.p2m) identifies the code, with the issuer BIC in sub-tag 01. Tag 53 contains 608 (PHP), tag 58 is PH, tag 59 the name and tag 60 the city. Tag 54 is an optional amount with 2 decimals (e.g. 150.00). Point of Initiation 11 = static (payer types the amount), 12 = with a fixed amount. All payloads end with a CRC16-CCITT checksum in tag 63.',
      },
      {
        id: 'gcash-maya',
        heading: 'GCash & Maya – The Dominant Apps',
        content:
          "The Philippine digital payment ecosystem is dominated by two super-apps: GCash (by Globe Telecom) and Maya (formerly PayMaya, by PLDT). GCash has over 94 million registered users — roughly 85% of the Philippine adult population. A GCash account is linked to a mobile number, can scan any QR Ph code and can show its own personal QR Ph code for receiving money. GCash-to-GCash transfers are instant and free within the GCash network; transfers to other banks use the QR Ph / InstaPay rail. Maya (formerly PayMaya) has 50+ million users and offers a broader financial services suite including virtual and physical Visa/Mastercard debit cards, savings accounts (Maya Bank), and crypto features. Important distinction: 'GCash QR' within the GCash app works for GCash-to-GCash merchant payments. QR Ph is the interoperable standard that works across all banks and e-wallets.",
      },
      {
        id: 'instapay-vs-pesonet',
        heading: 'InstaPay vs PESONet',
        content:
          'The Philippines operates two electronic fund transfer systems supervised by BSP. QR Ph uses InstaPay for real-time transfers. For larger amounts or batch processing, PESONet is the alternative. InstaPay (QR Ph): transfer speed real-time (seconds), max ₱50,000 per transaction, available 24/7/365, used for QR Ph and small transfers, gross real-time settlement, operated by BancNet. PESONet: same-day batch settlement (1–3 hours), higher amounts with no fixed cap, available on business days with cutoff times, used for payroll and large B2B transfers, net batch settlement, also operated by BancNet.',
      },
      {
        id: 'supported-banks',
        heading: 'Supported Banks & Wallets',
        content:
          'All BSP-supervised financial institutions are required to support QR Ph. This includes commercial banks, rural banks, thrift banks, cooperative banks, and e-money issuers (EMIs). As of 2025, this covers hundreds of institutions across the Philippines. Major participants: GCash (94M+ users, e-wallet), Maya/PayMaya (50M+ users, e-wallet), BDO Unibank (14M+ users, bank), BPI Mobile (8M+ users, bank), UnionBank (5M+ users, bank), Metrobank (4M+ users, bank), Landbank (3M+ users, bank), RCBC DiskarTech (3M+ users, app/bank).',
      },
      {
        id: 'financial-inclusion',
        heading: 'Financial Inclusion in the Philippines',
        content:
          "The Philippines has one of the largest unbanked populations in Southeast Asia — historically, over 70% of adults lacked a formal bank account. QR Ph and the broader digital payments ecosystem are central to BSP's strategy to change this. BSP's Digital Payments Transformation Roadmap targets 50% of retail payment transactions to be digital by 2023 and 70% of Filipino adults to have transaction accounts. The combination of smartphone penetration (among the highest in Southeast Asia), GCash's near-universal adoption, and mandatory BSP compliance for all financial institutions has driven rapid progress. Sari-sari (convenience) stores, market vendors, and jeepney (public transport) operators across the archipelago now display QR Ph codes. QR Ph also supports the overseas Filipino worker (OFW) remittance corridor — the Philippines receives approximately $37B annually in remittances.",
      },
    ],
  },
  de: {
    title: 'Wie QR Ph funktioniert – Vollständiger Guide zum philippinischen Zahlungsstandard',
    description:
      "Alles über den nationalen QR-Zahlungsstandard der Philippinen von BSP: Privat- und Händler-Codes, InstaPay-Netzwerk, GCash, Maya, EMV-Payload und finanzielle Inklusion.",
    sections: [
      {
        id: 'what-is-qrph',
        heading: 'Was ist QR Ph?',
        content:
          'QR Ph ist der nationale QR-Code-Standard der Philippinen für Finanztransaktionen, entwickelt und vorgeschrieben von der Bangko Sentral ng Pilipinas (BSP) – der Zentralbank des Landes. Gestartet 2021–2022 als Teil des Digital Payments Transformation Roadmap (2020–2023), vereinheitlichte QR Ph eine fragmentierte Zahlungslandschaft, in der jede Bank und E-Wallet ein eigenes proprietäres QR-Format betrieb. Mit QR Ph kann jeder Verbraucher mit einer mobilen Banking- oder E-Wallet-App einen einzigen QR-Code scannen und sofort bezahlen, unabhängig davon, welches Institut sein Konto ausgestellt hat. Der Standard basiert auf der EMV QR Code Merchant Presented Mode (MPM)-Spezifikation und wickelt in Echtzeit über InstaPay ab. Es gibt zwei Arten von Codes: Privat-Codes (P2P) tragen das Template „com.p2pqrpay“ in EMV-Tag 27, Händler-Codes (P2M) „ph.ppmi.p2m“ in Tag 28. Beide nennen die ausgebende Bank oder das E-Wallet über den BIC (z. B. GXCHPHM2XXX für GCash).',
      },
      {
        id: 'how-it-works',
        heading: 'Wie QR Ph funktioniert – Schritt für Schritt',
        content:
          'Der Zahlungsempfänger bekommt seinen QR Ph-Code von seiner eigenen Bank oder seinem E-Wallet — in GCash oder Maya etwa unter „Receive“ / „My QR“. Der Aussteller schreibt seinen BIC und eine Kontoreferenz in den Code; das lässt sich nicht allein aus einer Telefonnummer nachbauen. Der Zahler öffnet eine beliebige QR Ph-fähige App (GCash, Maya, BDO, BPI, Metrobank, Landbank, UnionBank oder ein anderes BSP-beaufsichtigtes Institut – vollständige Interoperabilität im InstaPay-Netzwerk). Die App liest den EMV-Payload, erkennt das ausgebende Institut am BIC und leitet die Zahlung weiter. Zahlungsdetails werden zur Überprüfung vorab ausgefüllt. Der Zahler authentifiziert sich per PIN, Fingerabdruck oder Gesichtserkennung. Die Transaktion wird in Echtzeit über BancNets InstaPay-Netzwerk verarbeitet – Gelder kommen innerhalb von Sekunden an, 24/7/365. Beide Parteien erhalten sofortige Transaktionsbenachrichtigungen. Das Limit von ₱50.000 pro Transaktion gilt; größere Beträge erfordern PESONet.',
      },
      {
        id: 'proxy-types',
        heading: 'Privat-Codes (P2P) vs. Händler-Codes (P2M)',
        content:
          'QR Ph-Codes gibt es in zwei Arten. Privat-Codes (P2P) — die du in GCash, Maya oder deiner Bank-App zum Empfangen von Geld herunterlädst — tragen das Template com.p2pqrpay in EMV-Tag 27. Der Kontoname in Tag 59 ist oft zum Schutz der Privatsphäre maskiert (z. B. „JU*N D.“). Händler-Codes (P2M), die Geschäfte über ihre Acquiring-Bank oder ihren Zahlungsdienstleister erhalten, tragen ph.ppmi.p2m in Tag 28. In beiden steht in Sub-Tag 01 der BIC des ausgebenden Instituts — z. B. GXCHPHM2XXX (GCash), PAPHPHM1XXX (Maya), BOPIPHMMXXX (BPI) oder BNORPHMMXXX (BDO) — und weitere Sub-Tags enthalten die Kontoreferenz dieses Instituts. Weil nur der Aussteller diese Referenz erzeugen kann, lässt sich ein funktionierender QR Ph nicht aus einer Telefonnummer bauen; unser Tool fügt nur einem vorhandenen Code einen festen Betrag hinzu.',
      },
      {
        id: 'payload-emv',
        heading: 'Der QR Ph EMV-Payload',
        content:
          'QR Ph basiert auf der EMV QR Code Merchant Presented Mode-Spezifikation. Tag 00 ist 01. Tag 27 (P2P, Sub-Tag 00 = com.p2pqrpay) oder Tag 28 (Händler, Sub-Tag 00 = ph.ppmi.p2m) kennzeichnet den Code, mit dem BIC des Ausstellers in Sub-Tag 01. Tag 53 enthält 608 (PHP), Tag 58 ist PH, Tag 59 der Name und Tag 60 die Stadt. Tag 54 ist ein optionaler Betrag mit 2 Nachkommastellen (z. B. 150.00). Point of Initiation 11 = statisch (Zahler tippt den Betrag), 12 = mit festem Betrag. Alle Payloads enden mit einer CRC16-CCITT-Prüfsumme in Tag 63.',
      },
      {
        id: 'gcash-maya',
        heading: 'GCash & Maya – Die dominierenden Apps',
        content:
          'Das philippinische digitale Zahlungsökosystem wird von zwei Super-Apps dominiert: GCash (von Globe Telecom) und Maya (früher PayMaya, von PLDT). GCash hat über 94 Millionen registrierte Nutzer – etwa 85% der philippinischen erwachsenen Bevölkerung. Ein GCash-Konto ist mit einer Mobiltelefonnummer verknüpft, kann jeden QR Ph-Code scannen und einen eigenen persönlichen QR Ph-Code zum Empfangen anzeigen. GCash-zu-GCash-Überweisungen sind sofort und kostenlos innerhalb des GCash-Netzwerks; Überweisungen an andere Banken nutzen die QR Ph/InstaPay-Infrastruktur. Maya (früher PayMaya) hat über 50 Millionen Nutzer und bietet ein breiteres Finanzdienstleistungsangebot, darunter virtuelle und physische Visa/Mastercard-Debitkarten, Sparkonten (Maya Bank) und Krypto-Funktionen. Wichtiger Unterschied: "GCash QR" innerhalb der GCash-App funktioniert für GCash-zu-GCash-Händlerzahlungen. QR Ph ist der interoperable Standard, der über alle Banken und E-Wallets hinweg funktioniert.',
      },
      {
        id: 'instapay-vs-pesonet',
        heading: 'InstaPay vs. PESONet',
        content:
          'Die Philippinen betreiben zwei elektronische Geldtransfersysteme unter BSP-Aufsicht. QR Ph nutzt InstaPay für Echtzeit-Überweisungen. Für größere Beträge oder Stapelverarbeitung ist PESONet die Alternative. InstaPay (QR Ph): Echtzeit-Überweisung (Sekunden), max. ₱50.000 pro Transaktion, 24/7/365 verfügbar, für QR Ph und kleine Überweisungen, Brutto-Echtzeit-Abwicklung, betrieben von BancNet. PESONet: Gleichtages-Stapelabwicklung (1–3 Stunden), höhere Beträge ohne festes Limit, an Werktagen mit Einsendeschluss verfügbar, für Gehaltsabrechnungen und große B2B-Überweisungen, Netto-Stapelabwicklung, ebenfalls von BancNet betrieben.',
      },
      {
        id: 'supported-banks',
        heading: 'Unterstützte Banken & Wallets',
        content:
          'Alle von BSP beaufsichtigten Finanzinstitute sind verpflichtet, QR Ph zu unterstützen. Dazu gehören Geschäftsbanken, Landbanken, Sparbanken, Genossenschaftsbanken und E-Geld-Emittenten (EMIs). Stand 2025 umfasst dies Hunderte von Instituten auf den Philippinen. Wichtige Teilnehmer: GCash (94M+ Nutzer, E-Wallet), Maya/PayMaya (50M+ Nutzer, E-Wallet), BDO Unibank (14M+ Nutzer, Bank), BPI Mobile (8M+ Nutzer, Bank), UnionBank (5M+ Nutzer, Bank), Metrobank (4M+ Nutzer, Bank), Landbank (3M+ Nutzer, Bank), RCBC DiskarTech (3M+ Nutzer, App/Bank).',
      },
      {
        id: 'financial-inclusion',
        heading: 'Finanzielle Inklusion auf den Philippinen',
        content:
          'Die Philippinen haben eine der größten unbankierten Bevölkerungsgruppen in Südostasien – historisch gesehen hatten über 70% der Erwachsenen kein formelles Bankkonto. QR Ph und das breitere digitale Zahlungsökosystem sind zentral für BSPs Strategie, dies zu ändern. BSPs Digital Payments Transformation Roadmap zielt darauf ab, dass 50% der Einzelhandels-Zahlungstransaktionen bis 2023 digital sind und 70% der philippinischen Erwachsenen Transaktionskonten haben. Die Kombination aus Smartphone-Verbreitung (eine der höchsten in Südostasien), GCashs nahezu universeller Adoption und obligatorischer BSP-Compliance für alle Finanzinstitute hat rasante Fortschritte vorangetrieben. Sari-sari-Läden (Tante-Emma-Läden), Marktverkäufer und Jeepney-Betreiber im gesamten Archipel zeigen jetzt QR Ph-Codes. QR Ph unterstützt auch den Überweisungskorridor für Auslandsphilippiner (OFW) – die Philippinen erhalten jährlich etwa 37 Milliarden USD an Überweisungen.',
      },
    ],
  },
}
