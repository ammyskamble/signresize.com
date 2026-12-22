// Shared data for the homepage exam directory (ExamDirectory.astro) and the
// cacheable /directory-presets.json endpoint, so the full list is not inlined in the HTML.
import { ALL_COMBINED_PRESETS } from "./examPresets";
import { EXAM_PAGES_DATA } from "./examPagesData";
import { presetMode } from "../utils/presetMode";

const links = new Map([
  ...EXAM_PAGES_DATA.map((page) => [page.presetId, `/${page.slug}/`] as const),
  ["uppsc-ro-aro-signature", "/uppsc-signature-resize/"],
  [
    "uppsc-ro-aro-photo",
    "/photo-resizer/?preset=uppsc-ro-aro-photo#tool-workspace",
  ],
  [
    "uppsc-ro-aro-thumb",
    "/thumb-impression-resize/?preset=uppsc-ro-aro-thumb#tool-workspace",
  ],
  ["appsc-photo", "/appsc-photo-signature-resize/"],
  ["sbi-sco-signature", "/sbi-sco-data-scientist-photo-signature-resize/"],
  ["sbi-sco-thumb", "/sbi-sco-data-scientist-photo-signature-resize/"],
  ["uksssc-photo", "/uksssc-si-signature-resize/"],
  ["uksssc-lti", "/uksssc-si-signature-resize/"],
  ["bpsc-aedo-220x100", "/bpsc-aedo-signature-resize/"],
  ["cou-admission-photo-bd", "/bd/cou-admission-photo-signature-resizer/"],
  ["cou-admission-sign-bd", "/bd/cou-admission-photo-signature-resizer/"],
  ["cu-admission-photo-bd", "/bd/cu-admission-photo-signature-resizer/"],
  ["cu-admission-sign-bd", "/bd/cu-admission-photo-signature-resizer/"],
  ["rrc-nr-apprentice-photo", "/rrc-nr-apprentice-photo-signature-resize/"],
  ["rrc-nr-apprentice-signature", "/rrc-nr-apprentice-photo-signature-resize/"],
  ["rrc-nr-apprentice-lti", "/rrc-nr-apprentice-photo-signature-resize/"],
  ["rrc-er-apprentice-photo", "/rrc-er-apprentice-photo-signature-resize/"],
  ["rrc-er-apprentice-signature", "/rrc-er-apprentice-photo-signature-resize/"],
  ["rrc-er-apprentice-lti", "/rrc-er-apprentice-photo-signature-resize/"],
  ["asrb-t3-t4-photo", "/asrb-technical-assistant-photo-signature-resize/"],
  ["asrb-t3-t4-signature", "/asrb-technical-assistant-photo-signature-resize/"],
  ["asrb-t3-t4-document", "/asrb-technical-assistant-photo-signature-resize/"],
  ["up-police", "/up-police-constable-photo-signature-resize/"],
  ["up-police-si-confidential", "/up-police-si-confidential-photo-signature-resize/"],
  ["otet-photo", "/otet-photo-signature-resize/"],
  ["otet-signature", "/otet-photo-signature-resize/"],
  ["up-police-photo", "/up-police-constable-photo-signature-resize/"],
  ["goa-ssc-group-c-photo", "/goa-ssc-group-c-photo-signature-resize/"],
  ["goa-ssc-group-c-signature", "/goa-ssc-group-c-photo-signature-resize/"],
  ["gst-cluster-photo-bd", "/bd/gst-admission-photo-resizer/"],
  ["gst-cluster-sign-bd", "/bd/gst-admission-photo-resizer/"],
  ["police-bd-photo", "/bd/police-si-photo-signature-resizer/"],
  ["police-bd-sign", "/bd/police-si-photo-signature-resizer/"],
  ["nsi-bd-photo", "/bd/nsi-photo-signature-resizer/"],
  ["nsi-bd-sign", "/bd/nsi-photo-signature-resizer/"],
  ["ruet-admission-photo-bd", "/bd/ruet-admission-photo-signature-resizer/"],
  ["ruet-admission-sign-bd", "/bd/ruet-admission-photo-signature-resizer/"],
  ["butex-admission-photo-bd", "/bd/butex-admission-photo-signature-resizer/"],
  ["butex-admission-sign-bd", "/bd/butex-admission-photo-signature-resizer/"],
  ["mist-admission-photo-bd", "/bd/mist-admission-photo-signature-resizer/"],
  ["mist-admission-sign-bd", "/bd/mist-admission-photo-signature-resizer/"],
  ["lged-bd-photo", "/bd/lged-photo-signature-resizer/"],
  ["lged-bd-sign", "/bd/lged-photo-signature-resizer/"],
  ["minland-surveyor-photo-bd", "/bd/minland-surveyor-photo-signature-resizer/"],
  ["minland-surveyor-sign-bd", "/bd/minland-surveyor-photo-signature-resizer/"],
  ["lk-common-exam-photo", "/lk/common-competitive-exam-photo-signature-resize/"],
  ["lk-common-exam-sign", "/lk/common-competitive-exam-photo-signature-resize/"],
  ["lk-ugc-admission-photo", "/lk/ugc-university-admission-photo-resize/"],
  ["lk-ugc-admission-sign", "/lk/ugc-university-admission-photo-resize/"],
  ["lk-ugc-admission-nic", "/lk/ugc-university-admission-photo-resize/"],
  ["lk-mso-provincial-photo", "/lk/mso-provincial-photo-signature-resize/"],
  ["lk-mso-provincial-sign", "/lk/mso-provincial-photo-signature-resize/"],
  ["pak-navy-sailor-photo", "/pk/pakistan-navy-sailor-photo-resizer/"],
  ["qau-admission-photo-pk", "/pk/qau-admission-photo-resizer/"],
  ["qau-challan-doc-pk", "/pk/qau-admission-photo-resizer/"],
  ["id-cpns", "/id/cpns-sscasn-photo-resizer/"],
  ["id-cpns-ktp", "/id/cpns-sscasn-photo-resizer/"],
  ["nepal-army-sainya-photo-np", "/np/nepali-army-sainya-photo-resize/"],
  ["nepal-army-sainya-2x2-np", "/np/nepali-army-sainya-photo-resize/"],
  ["nepal-army-sainya-sign-np", "/np/nepali-army-sainya-photo-resize/"],
  ["nepal-police-photo-np", "/np/nepal-police-inspector-constable-photo-resize/"],
  ["nepal-police-sign-np", "/np/nepal-police-inspector-constable-photo-resize/"],
  ["nepal-police-doc-np", "/np/nepal-police-inspector-constable-photo-resize/"],
]);
const featured = [
  "ssc-cgl",
  "ssc-general",
  "ssc-cgl-photo",
  "ssc-photo",
  "rrb-station-master",
  "rrb-ntpc",
  "rrb-railway",
  "upsc-civil-services",
  "ibps-sbi",
  "iit-jam",
  "gate-jam",
  "iit-jam-photo",
  "gate-photo",
  "pan-card-nsdl",
  "neet-photo",
  "pan-card-photo-nsdl",
  "uti-photo-crop",
  "handwritten-declaration",
];
const duplicateAliasIds = new Set(['teletalk-photo-bd', 'bpsc-photo-bd', 'dpe-primary-teacher-photo-bd', 'ntrca-teacher-photo-bd']);
const presets = [
  ...new Map(
    ALL_COMBINED_PRESETS.filter((p) => !duplicateAliasIds.has(p.id)).map((p) => [
      p.id,
      { ...p, targetType: presetMode(p) },
    ]),
  ).values(),
].sort((a, b) => {
  const rank = (p: typeof a) => {
    const index = featured.indexOf(p.id);
    return index >= 0
      ? index
      : 100 +
          (p.country && p.country !== "IN" ? 100 : 0) +
          (p.isPopular ? 0 : 10);
  };
  return rank(a) - rank(b);
});
const groupFor = (p: (typeof presets)[number]) =>
  p.country && p.country !== "IN"
    ? "international"
    : ["SSC", "UPSC", "Railways"].includes(p.category)
      ? "central"
      : p.category === "Banking" || /\b(IBPS|SBI)\b/.test(p.name)
        ? "banking"
        : p.category === "State PSC"
          ? "state"
          : ["Engineering", "Law", "Management"].includes(p.category) ||
              /NEET|GATE|CAT|JEE/.test(p.shortCode)
            ? "entrance"
            : "other";
export const directoryPresets = presets.map((p) => ({
  id: p.id,
  name: p.name,
  authority: p.authority,
  category: groupFor(p),
  targetType: p.targetType || "signature",
  widthPx: p.widthPx,
  heightPx: p.heightPx,
  minKb: p.minKb,
  maxKb: p.maxKb,
  format: p.format,
  dimensions:
    p.widthCm && p.heightCm
      ? `${p.widthCm} × ${p.heightCm} cm`
      : `${((p.widthPx / p.dpi) * 2.54).toFixed(2)} × ${((p.heightPx / p.dpi) * 2.54).toFixed(2)} cm at ${p.dpi} DPI`,
  search:
    `${p.country === 'BD' ? 'bangladesh bd ' : ''}${p.name} ${p.shortCode || ""} ${p.id} ${p.authority} ${p.category} ${p.targetType || "signature"} ${p.searchTerms || ""}`.toLowerCase(),
  href: ["wbpsc-west-bengal", "wbpsc-signature-138x59", "wbpsc-photo"].includes(p.id)
    ? "/wbpsc-photo-signature-resize/"
    : ["teletalk-bd", "teletalk-photo-bd", "teletalk-sign-bd"].includes(p.id)
      ? "/teletalk-photo-signature-resize/"
      : ["ju-admission-photo-bd", "ju-admission-sign-bd"].includes(p.id)
        ? "/bd/ju-admission-photo-signature-resizer/"
        : ["buet-admission-photo-bd", "buet-admission-sign-bd"].includes(p.id)
          ? "/bd/buet-admission-photo-signature-resizer/"
          : ["kuet-admission-photo-bd", "kuet-admission-sign-bd"].includes(p.id)
            ? "/bd/kuet-admission-photo-signature-resizer/"
            : ["agri-cluster-photo-bd", "agri-cluster-sign-bd"].includes(p.id)
              ? "/bd/agri-cluster-photo-resizer/"
              : links.get(p.id) ||
      (p.country && !["IN", "GLOBAL"].includes(p.country)
        ? `/${p.country.toLowerCase()}/`
        : p.targetType === "photo"
          ? "/photo-resizer/"
          : p.targetType === "document"
            ? "/document-resizer/"
            : "/resize-signature-to-10kb-20kb/"),
}));
// The APPSC photo row doubles as the entry for the combined Group 2 photo + signature page.
const appscPhotoRow = directoryPresets.find((p) => p.id === "appsc-photo");
if (appscPhotoRow) {
  appscPhotoRow.name = "APPSC Group 2 Photo & Signature (OTPR)";
  appscPhotoRow.search += " appsc group 2 group-ii 37/2026 photo signature otpr";
}

export type DirectoryPreset = (typeof directoryPresets)[number];
