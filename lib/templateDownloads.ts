export type TemplateKey =
  | "presentatie"
  | "offerte"
  | "gap-rapport"
  | "intake-gap-scan"
  | "actieplan-risicoregister"
  | "algemene-voorwaarden";

type TemplateEntry = {
  file: string;
  label: string;
  description: string;
  contentType: string;
};

const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

export const TEMPLATE_FILES: Record<TemplateKey, TemplateEntry> = {
  presentatie: {
    file: "NIS2_Managementbriefing_TEMPLATE.pptx",
    label: "NIS2-managementbriefing",
    description: "Presentatie voor het bestuur: wat NIS2 vraagt en welke beslissingen nodig zijn.",
    contentType: PPTX,
  },
  offerte: {
    file: "NIS2_Offerte_TEMPLATE.docx",
    label: "Offertetemplate NIS2 Ready",
    description: "Sjabloon voor een offerte Scan / Ready / Ready+, met de drie pakketten al ingevuld.",
    contentType: DOCX,
  },
  "gap-rapport": {
    file: "NIS2_Scan_-_Gap-rapport_TEMPLATE.docx",
    label: "NIS2 Scan – gap-rapport",
    description: "Rapportsjabloon voor de resultaten van een NIS2 Scan.",
    contentType: DOCX,
  },
  "intake-gap-scan": {
    file: "NIS2_Scan_-_Intake_en_Gap-scan_TEMPLATE.xlsx",
    label: "NIS2 Scan – intake en gap-scan",
    description: "Werkblad om de intake en de gap-scan van een klant in bij te houden.",
    contentType: XLSX,
  },
  "actieplan-risicoregister": {
    file: "NIS2_Ready_-_Actieplan_en_Risicoregister_TEMPLATE.xlsx",
    label: "NIS2 Ready – actieplan en risicoregister",
    description: "Werkboek met dashboard, actieplan en risicoregister voor een NIS2 Ready-traject.",
    contentType: XLSX,
  },
  "algemene-voorwaarden": {
    file: "Algemene_voorwaarden_Millecam_ONTWERP.docx",
    label: "Algemene voorwaarden Millecam (ontwerp)",
    description: "Ontwerptekst — nog te laten nakijken door een jurist vóór gebruik.",
    contentType: DOCX,
  },
};

export const TEMPLATE_KEYS = Object.keys(TEMPLATE_FILES) as TemplateKey[];
