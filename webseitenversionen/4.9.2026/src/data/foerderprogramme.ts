export type Zielgruppe =
  | "privat"
  | "selbststaendig"
  | "unternehmen"
  | "gruendung"
  | "familie";

export type Thema =
  | "altersvorsorge"
  | "wohnen_energie"
  | "gruendung_wachstum"
  | "digitalisierung"
  | "bildung"
  | "familie"
  | "innovation";

export type FoerderArt = "Zuschuss" | "Darlehen" | "Steuerbonus" | "Zulage" | "Beratungszuschuss";

export interface FoerderProgramm {
  id: string;
  titel: string;
  traeger: string;
  art: FoerderArt;
  zielgruppen: Zielgruppe[];
  themen: Thema[];
  kurzbeschreibung: string;
  eckdaten: string[];
  vorBeginnPrinzip: boolean;
  hinweis: string;
  quelleLabel: string;
  quelleUrl: string;
  stand: string;
  status: "aktiv" | "ab_2027";
}

export interface Landesbank {
  code: string;
  name: string;
  bank: string;
  url: string;
}

export const ZIELGRUPPEN: { id: Zielgruppe; label: string }[] = [
  { id: "privat", label: "Privat / Angestellt" },
  { id: "familie", label: "Familie mit Kind(ern)" },
  { id: "selbststaendig", label: "Selbstständig / Freiberuflich" },
  { id: "gruendung", label: "Gründung / Start-up" },
  { id: "unternehmen", label: "Unternehmen (GmbH / UG / KMU)" },
];

export const THEMEN: { id: Thema; label: string }[] = [
  { id: "altersvorsorge", label: "Altersvorsorge" },
  { id: "wohnen_energie", label: "Wohnen & Energie" },
  { id: "gruendung_wachstum", label: "Gründung & Kapital" },
  { id: "digitalisierung", label: "Digitalisierung" },
  { id: "innovation", label: "Forschung & Innovation" },
  { id: "bildung", label: "Bildung & Weiterbildung" },
  { id: "familie", label: "Familie & Kinder" },
];

export const LANDESBANKEN: Landesbank[] = [
  { code: "DE", name: "Bundesweit (alle Länder)", bank: "Förderdatenbank des Bundes (BMWK)", url: "https://www.foerderdatenbank.de" },
  { code: "BW", name: "Baden-Württemberg", bank: "L-Bank", url: "https://www.l-bank.de" },
  { code: "BY", name: "Bayern", bank: "LfA Förderbank Bayern", url: "https://lfa.de" },
  { code: "BE", name: "Berlin", bank: "IBB – Investitionsbank Berlin", url: "https://www.ibb.de" },
  { code: "BB", name: "Brandenburg", bank: "ILB – Investitionsbank des Landes Brandenburg", url: "https://www.ilb.de" },
  { code: "HB", name: "Bremen", bank: "BAB – Bremer Aufbau-Bank", url: "https://www.bab-bremen.de" },
  { code: "HH", name: "Hamburg", bank: "IFB Hamburg", url: "https://www.ifbhh.de" },
  { code: "HE", name: "Hessen", bank: "WIBank", url: "https://www.wibank.de" },
  { code: "MV", name: "Mecklenburg-Vorpommern", bank: "LFI M-V", url: "https://www.lfi-mv.de" },
  { code: "NI", name: "Niedersachsen", bank: "NBank", url: "https://www.nbank.de" },
  { code: "NW", name: "Nordrhein-Westfalen", bank: "NRW.BANK", url: "https://www.nrwbank.de" },
  { code: "RP", name: "Rheinland-Pfalz", bank: "ISB", url: "https://isb.rlp.de" },
  { code: "SL", name: "Saarland", bank: "SIKB", url: "https://www.sikb.de" },
  { code: "SN", name: "Sachsen", bank: "SAB – Sächsische Aufbaubank", url: "https://www.sab.sachsen.de" },
  { code: "ST", name: "Sachsen-Anhalt", bank: "IB Sachsen-Anhalt", url: "https://www.ib-sachsen-anhalt.de" },
  { code: "SH", name: "Schleswig-Holstein", bank: "IB.SH", url: "https://www.ib-sh.de" },
  { code: "TH", name: "Thüringen", bank: "Thüringer Aufbaubank", url: "https://www.aufbaubank.de" },
];

export const OFFIZIELLE_PORTALE: { name: string; traeger: string; bereich: string; url: string }[] = [
  { name: "foerderdatenbank.de", traeger: "BMWK", bereich: "Bund, Länder & EU gesamt", url: "https://www.foerderdatenbank.de" },
  { name: "kfw.de", traeger: "KfW", bereich: "Energie, Wohnen, Gründung, Bildung", url: "https://www.kfw.de" },
  { name: "bafa.de", traeger: "BAFA", bereich: "Energieeffizienz & KMU-Beratung", url: "https://www.bafa.de" },
  { name: "deutsche-rentenversicherung.de", traeger: "DRV", bereich: "Gesetzliche & geförderte Vorsorge", url: "https://www.deutsche-rentenversicherung.de" },
  { name: "bundesfinanzministerium.de", traeger: "BMF", bereich: "Steuer- & Altersvorsorgereform", url: "https://www.bundesfinanzministerium.de" },
  { name: "familienportal.de", traeger: "BMFSFJ", bereich: "Familienleistungen & Kindergeld", url: "https://familienportal.de" },
  { name: "arbeitsagentur.de", traeger: "BA", bereich: "Gründungszuschuss & Weiterbildung", url: "https://www.arbeitsagentur.de" },
  { name: "bescheinigung-forschungszulage.de", traeger: "BSFZ / BMF", bereich: "Steuerliche Forschungszulage (FZulG)", url: "https://www.bescheinigung-forschungszulage.de" },
];

export const FOERDERPROGRAMME: FoerderProgramm[] = [
  {
    id: "altersvorsorgedepot-2027",
    titel: "Altersvorsorgedepot (Reform ab 2027)",
    traeger: "Bundesfinanzministerium / ZfA",
    art: "Zulage",
    zielgruppen: ["privat", "familie", "selbststaendig"],
    themen: ["altersvorsorge", "familie"],
    kurzbeschreibung:
      "Geplantes staatlich gefördertes Vorsorgedepot für Neuverträge ab 01.01.2027 als Ablösung der klassischen Riester-Förderung.",
    eckdaten: [
      "Grundzulage: bis zu 540 € pro Jahr bei 1.800 € Eigenbeitrag (50 % auf erste 360 €, 25 % auf 360–1.800 €)",
      "Kinderzulage: bis zu 300 € pro kindergeldberechtigtem Kind (1:1 auf die ersten 300 € Eigenbeitrag)",
      "Mindest-Eigenbeitrag: 120 € / Jahr · Startbonus unter 25 Jahren: einmalig 200 € (laut Reformeckpunkten)",
      "Kapitalmarktanlage ohne gesetzliche Bruttobeitragsgarantie möglich (Verlustrisiko bleibt beim Sparer)",
    ],
    vorBeginnPrinzip: false,
    hinweis:
      "Kontolage vergibt selbst keine Förderungen oder Boni. Vorzeitige Auszahlung vor Rentenbeginn kann zur vollständigen Rückforderung staatlicher Zulagen und Steuervorteile führen. Einzelne Banken oder Anbieter werben teilweise zusätzlich mit eigenen Aktionen (z. B. Neukunden-Boni bis zu rund 150 € oder zeitlich befristeten Gebührenerlassen) — dabei handelt es sich um rein privatwirtschaftliche Angebote der jeweiligen Anbieter, getrennt von der staatlichen Förderung.",
    quelleLabel: "BMF / Deutsche Rentenversicherung",
    quelleUrl: "https://www.bundesfinanzministerium.de",
    stand: "12/2026 (Reformstand)",
    status: "ab_2027",
  },
  {
    id: "bav-entgeltumwandlung",
    titel: "Betriebliche Altersvorsorge (bAV / § 3 Nr. 63 EStG)",
    traeger: "Gesetzlicher Rahmen / Arbeitgeber",
    art: "Steuerbonus",
    zielgruppen: ["privat", "unternehmen"],
    themen: ["altersvorsorge"],
    kurzbeschreibung:
      "Steuer- und sozialabgabenbegünstigte Einzahlung aus dem Bruttoeinkommen in einen betrieblichen Durchführungsweg.",
    eckdaten: [
      "Steuerfrei bis 8 % der Beitragsbemessungsgrenze (BBG) in der Rentenversicherung",
      "Sozialabgabenfrei bis 4 % der BBG",
      "Bei Ersparnis von Sozialabgaben gilt für Arbeitgeber ein verpflichtender Zuschuss von i. d. R. 15 %",
    ],
    vorBeginnPrinzip: false,
    hinweis:
      "Auszahlungen im Ruhestand sind nachgelagert steuerpflichtig und für gesetzlich Krankenversicherte ggf. beitragspflichtig. Vertragskonditionen & Kostenquote neutral vergleichen.",
    quelleLabel: "Deutsche Rentenversicherung",
    quelleUrl: "https://www.deutsche-rentenversicherung.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "vl-arbeitnehmersparzulage",
    titel: "Vermögenswirksame Leistungen & Arbeitnehmersparzulage",
    traeger: "Finanzamt / Arbeitgeber (§ 13 VermBG)",
    art: "Zulage",
    zielgruppen: ["privat", "familie"],
    themen: ["altersvorsorge"],
    kurzbeschreibung:
      "Staatliche Zulage auf vermögenswirksame Leistungen (VL) bis zu bestimmten Einkommensgrenzen.",
    eckdaten: [
      "Anwendbar u. a. auf Wertpapiersparpläne (Aktienfonds) oder Bausparverträge",
      "Beantragung jährlich im Rahmen der Einkommensteuererklärung",
      "Einkommensgrenzen prüfen (z. B. zu versteuerndes Einkommen laut § 13 VermBG)",
    ],
    vorBeginnPrinzip: false,
    hinweis:
      "Sperrfrist (i. d. R. 7 Jahre) beachten; vorzeitige Verfügung kann zum Verlust der Zulage führen.",
    quelleLabel: "Förderdatenbank des Bundes",
    quelleUrl: "https://www.foerderdatenbank.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "kfw-458-heizung",
    titel: "KfW 458 – Heizungsförderung (Wohngebäude)",
    traeger: "KfW Bankengruppe",
    art: "Zuschuss",
    zielgruppen: ["privat", "familie"],
    themen: ["wohnen_energie"],
    kurzbeschreibung:
      "Investitionszuschuss für den Umstieg auf klimafreundliche Heizungen (z. B. Wärmepumpe) in bestehenden Wohngebäuden.",
    eckdaten: [
      "Grundförderung 30 % · Effizienzbonus +5 % (natürliches Kältemittel / Erd- oder Wasserwärme)",
      "Ggf. Klimageschwindigkeits-Bonus oder Einkommens-Bonus (kombinierbar bis zum gesetzlichen Deckel)",
      "Förderrichtlinie und förderfähige Kostenhöchstgrenze vorab im KfW-Portal prüfen",
    ],
    vorBeginnPrinzip: true,
    hinweis:
      "Liefer- und Leistungsverträge regelmäßig nur mit aufschiebender Bedingung bzw. erst nach Antragstellung abschließen (Vor-Beginn-Prinzip).",
    quelleLabel: "KfW (Programm 458)",
    quelleUrl: "https://www.kfw.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "bafa-energieberatung",
    titel: "BAFA – Energieberatung & Einzelmaßnahmen Gebäudehülle",
    traeger: "BAFA",
    art: "Zuschuss",
    zielgruppen: ["privat", "unternehmen", "selbststaendig"],
    themen: ["wohnen_energie"],
    kurzbeschreibung:
      "Zuschüsse für zertifizierte Energieberatung (z. B. iSFP) sowie energetische Einzelmaßnahmen an der Gebäudehülle.",
    eckdaten: [
      "Einbindung eines zugelassenen Energieeffizienz-Experten (EEE) meist Voraussetzung",
      "Mit gültigem iSFP kann ein zusätzlicher Bonus auf Einzelmaßnahmen möglich sein",
      "Unternehmens- und Privatprogramme getrennt im BAFA-Portal abrufbar",
    ],
    vorBeginnPrinzip: true,
    hinweis:
      "Vor Beauftragung der Maßnahme stets aktuelle Förderquote, Budgetstatus und Sperrfristen direkt beim BAFA prüfen.",
    quelleLabel: "BAFA",
    quelleUrl: "https://www.bafa.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "kfw-300-wohneigentum",
    titel: "KfW 300 – Wohneigentum für Familien",
    traeger: "KfW Bankengruppe",
    art: "Darlehen",
    zielgruppen: ["familie", "privat"],
    themen: ["wohnen_energie", "familie"],
    kurzbeschreibung:
      "Zinsvergünstigter Kredit für Familien mit minderjährigen Kindern beim Neubau oder Ersterwerb klimafreundlicher Wohngebäude.",
    eckdaten: [
      "Gebunden an Haushalts-Einkommensgrenzen (abhängig von Kinderanzahl)",
      "Gebäude muss definierte Effizienz- und Nachhaltigkeitsstandards erfüllen",
      "Antragstellung erfolgt über die finanzierende Hausbank",
    ],
    vorBeginnPrinzip: true,
    hinweis:
      "Kreditantrag vor Vertragsunterzeichnung über den Finanzierungspartner prüfen und einreichen.",
    quelleLabel: "KfW (Programm 300)",
    quelleUrl: "https://www.kfw.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "gruendungszuschuss-ba",
    titel: "Gründungszuschuss (Arbeitslosengeld-I-Empfänger)",
    traeger: "Bundesagentur für Arbeit",
    art: "Zuschuss",
    zielgruppen: ["gruendung", "selbststaendig"],
    themen: ["gruendung_wachstum"],
    kurzbeschreibung:
      "Zeitlich befristeter Zuschuss zur Sicherung des Lebensunterhalts und der sozialen Absicherung bei Gründung aus ALG I.",
    eckdaten: [
      "Restanspruch auf ALG I von i. d. R. mindestens 150 Tagen erforderlich",
      "Tragfähigkeitsbescheinigung (z. B. IHK, HWK, Steuerberater) & Businessplan nötig",
      "Ermessensleistung der zuständigen Agentur für Arbeit",
    ],
    vorBeginnPrinzip: true,
    hinweis:
      "Vor Aufnahme der hauptberuflichen Selbstständigkeit schriftlich mit der zuständigen Arbeitsagentur abstimmen.",
    quelleLabel: "Bundesagentur für Arbeit",
    quelleUrl: "https://www.arbeitsagentur.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "kfw-erp-gruenderkredit",
    titel: "KfW 067 / 058 – ERP-Gründerkredit (StartGeld / Universell)",
    traeger: "KfW / ERP-Sondervermögen",
    art: "Darlehen",
    zielgruppen: ["gruendung", "selbststaendig", "unternehmen"],
    themen: ["gruendung_wachstum", "digitalisierung"],
    kurzbeschreibung:
      "Förderkredite für Existenzgründungen, Unternehmensnachfolgen und junge Unternehmen (inkl. Betriebsmittel und Investitionen).",
    eckdaten: [
      "Antragstellung ausschließlich über eine durchleitende Hausbank",
      "Je nach Programmteil ggf. Haftungsfreistellung für die Hausbank möglich",
      "Aktuelle Konditionen & Höchstbeträge direkt im KfW-Programmblatt abrufen",
    ],
    vorBeginnPrinzip: true,
    hinweis:
      "Finanzierungsgespräch und Antrag vor verbindlichen Investitionen starten.",
    quelleLabel: "KfW Förderprogramme",
    quelleUrl: "https://www.kfw.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "bafa-unternehmensberatung",
    titel: "BAFA – Förderung von Unternehmensberatungen für KMU",
    traeger: "BAFA",
    art: "Beratungszuschuss",
    zielgruppen: ["selbststaendig", "unternehmen", "gruendung"],
    themen: ["gruendung_wachstum", "digitalisierung"],
    kurzbeschreibung:
      "Zuschuss zu Beratungskosten für wirtschaftliche, finanzielle, personelle und organisatorische Fragen in kleinen und mittleren Unternehmen.",
    eckdaten: [
      "Beratung durch beim BAFA gelistete Beratungsunternehmen erforderlich",
      "Regionale Förderquoten unterscheiden sich nach Bundesland / Strukturgebiet",
      "Nicht kombinierbar mit anderen öffentlichen Zuschüssen für dieselbe Beratungsleistung",
    ],
    vorBeginnPrinzip: true,
    hinweis:
      "Beratungsvertrag erst nach Erhalt des unverbindlichen Informationsschreibens der Leitstelle schließen.",
    quelleLabel: "BAFA KMU-Beratung",
    quelleUrl: "https://www.bafa.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "forschungszulage-fzulg",
    titel: "Steuerliche Forschungszulage (FZulG)",
    traeger: "BSFZ / Finanzamt",
    art: "Steuerbonus",
    zielgruppen: ["unternehmen", "gruendung"],
    themen: ["innovation", "digitalisierung"],
    kurzbeschreibung:
      "Rechtsanspruchsbasierte steuerliche Förderung für förderfähige Forschungs- und Entwicklungsprojekte (FuE) in Deutschland.",
    eckdaten: [
      "Technologische Neuartigkeit / Risiko wird durch die Bescheinigungsstelle (BSFZ) geprüft",
      "Anrechnung über die Einkommen- bzw. Körperschaftsteuererklärung",
      "Auch für kleine GmbHs, UGs und Einzelunternehmen bei echten FuE-Vorhaben relevant",
    ],
    vorBeginnPrinzip: false,
    hinweis:
      "Projektbeschreibung, Zeiterfassung und Kostenabgrenzung sauber dokumentieren; steuerliche Geltendmachung mit Steuerberatung abstimmen.",
    quelleLabel: "Bescheinigungsstelle Forschungszulage",
    quelleUrl: "https://www.bescheinigung-forschungszulage.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "aufstiegs-bafoeg",
    titel: "Aufstiegs-BAföG & Weiterbildungsförderung (QCG)",
    traeger: "BMBF / Bundesländer / BA",
    art: "Zuschuss",
    zielgruppen: ["privat", "unternehmen"],
    themen: ["bildung"],
    kurzbeschreibung:
      "Zuschuss- und Darlehensbausteine für berufliche Aufstiegsfortbildungen (Meister, Techniker, Fachwirt) bzw. betriebliche Weiterbildung.",
    eckdaten: [
      "Kombination aus nicht rückzahlbarem Zuschuss und optionalem KfW-Darlehensteil",
      "Zusätzlicher Erlass bei bestandener Abschlussprüfung möglich",
      "Weiterbildungsangebote müssen anerkannte Lehrgangs- und Trägerkriterien erfüllen",
    ],
    vorBeginnPrinzip: true,
    hinweis:
      "Antrag rechtzeitig vor bzw. zu Lehrgangsbeginn bei der zuständigen Landesstelle einreichen.",
    quelleLabel: "Förderdatenbank des Bundes",
    quelleUrl: "https://www.foerderdatenbank.de",
    stand: "12/2026",
    status: "aktiv",
  },
  {
    id: "kinderzuschlag-elterngeld",
    titel: "Familienleistungen (Kindergeld, Kinderzuschlag, Elterngeld)",
    traeger: "Familienkasse / Elterngeldstellen",
    art: "Zulage",
    zielgruppen: ["familie", "privat"],
    themen: ["familie"],
    kurzbeschreibung:
      "Überblick über gesetzliche laufende Unterstützungen für Familien mit Kindern — abhängig von Einkommen, Haushaltsgröße und Wohnkosten.",
    eckdaten: [
      "Kindergeld grundsätzlich unabhängig vom Einkommen beantragbar",
      "Kinderzuschlag für Eltern mit geringem bis mittlerem Erwerbseinkommen",
      "Elterngeld / ElterngeldPlus als Lohnersatzleistung nach der Geburt",
    ],
    vorBeginnPrinzip: false,
    hinweis:
      "Offizielle Prüfrechner und Antragsfristen (z. B. rückwirkende Grenzen beim Elterngeld) auf familienportal.de beachten.",
    quelleLabel: "Familienportal des Bundes",
    quelleUrl: "https://familienportal.de",
    stand: "12/2026",
    status: "aktiv",
  },
];

export interface AltersvorsorgeCalcResult {
  eigenbeitrag: number;
  mindestBeitragErreicht: boolean;
  grundzulage: number;
  kinderzulage: number;
  startbonus: number;
  gesamtFoerderungJahr: number;
  effektiveQuoteProzent: number;
}

/**
 * Rein rechnerische Darstellung der oeffentlich kommunizierten Reform-Eckpunkte
 * fuer das Altersvorsorgedepot ab 2027 (KEINE Produktempfehlung, KEINE Steuerberatung).
 */
export function calcAltersvorsorgeDepot2027(
  jahresEigenbeitrag: number,
  anzahlKinder: number,
  unter25: boolean,
): AltersvorsorgeCalcResult {
  const eigen = Math.max(0, Math.min(6840, jahresEigenbeitrag));
  const kinder = Math.max(0, Math.min(10, Math.floor(anzahlKinder)));
  const mindest = eigen >= 120;

  if (!mindest) {
    return {
      eigenbeitrag: eigen,
      mindestBeitragErreicht: false,
      grundzulage: 0,
      kinderzulage: 0,
      startbonus: 0,
      gesamtFoerderungJahr: 0,
      effektiveQuoteProzent: 0,
    };
  }

  // 50 % auf erste 360 EUR (max. 180 EUR) + 25 % auf 360..1.800 EUR (max. 360 EUR) = max. 540 EUR
  const teil1 = Math.min(eigen, 360) * 0.5;
  const teil2 = Math.max(0, Math.min(eigen, 1800) - 360) * 0.25;
  const grundzulage = Math.round(teil1 + teil2);

  // Kinderzulage: 1:1 auf die ersten 300 EUR Eigenbeitrag, max. 300 EUR je Kind
  const kinderBasis = Math.min(eigen, 300);
  const kinderzulage = Math.round(kinderBasis * kinder);

  // Einmaliger Berufseinsteiger-/Startbonus laut Reformeckpunkten (< 25 J.)
  const startbonus = unter25 ? 200 : 0;

  const gesamt = grundzulage + kinderzulage;
  const quote = eigen > 0 ? Math.round((gesamt / eigen) * 100) : 0;

  return {
    eigenbeitrag: eigen,
    mindestBeitragErreicht: true,
    grundzulage,
    kinderzulage,
    startbonus,
    gesamtFoerderungJahr: gesamt,
    effektiveQuoteProzent: quote,
  };
}
