/**
 * Safe Referral directory — language-neutral contact data.
 *
 * RULE: every phone number, hour, cost, and location here was read on the official page
 * listed in `sourceIds` on the date in VERIFIED_ON. Never add a contact that is not shown
 * on an official source page. Descriptions and labels live in the dictionaries
 * (referral.services.<id>), and must only restate what the source says.
 */

export const VERIFIED_ON = "2026-11-24";

export type ServiceGroup = "emergency" | "university" | "health" | "protection";

export type ReferralSourceId = "psdPhones" | "zujDepartments" | "zujContact" | "mohHome" | "mohNcmhNews" | "whoNcmh";

export interface Phone {
  /** Number exactly as it should be displayed. */
  display: string;
  /** E.164 / dialable form for the tel: link. */
  tel: string;
  /** Optional dictionary key under referral.phoneLabels describing this line. */
  labelKey?: "main" | "hotline" | "emergency" | "extensions";
  /** Extension numbers, if the source lists them. */
  extensions?: string;
}

export interface ReferralService {
  id: "emergency911" | "familyProtection" | "zujCounseling" | "mohHotline" | "ncmhClinics";
  group: ServiceGroup;
  phones: Phone[];
  sourceIds: ReferralSourceId[];
  /** Highlight as urgent. */
  urgent?: boolean;
}

export const referralServices: ReferralService[] = [
  {
    id: "emergency911",
    group: "emergency",
    urgent: true,
    phones: [{ display: "911", tel: "911", labelKey: "emergency" }],
    sourceIds: ["psdPhones"],
  },
  {
    id: "zujCounseling",
    group: "university",
    phones: [{ display: "06 4291511", tel: "+96264291511", labelKey: "extensions", extensions: "361 / 153 / 233" }],
    sourceIds: ["zujDepartments", "zujContact"],
  },
  {
    id: "mohHotline",
    group: "health",
    phones: [
      { display: "06 5004545", tel: "+96265004545", labelKey: "hotline" },
      { display: "06 5200230", tel: "+96265200230", labelKey: "main" },
    ],
    sourceIds: ["mohHome", "mohNcmhNews"],
  },
  {
    id: "ncmhClinics",
    group: "health",
    phones: [],
    sourceIds: ["mohNcmhNews", "whoNcmh"],
  },
  {
    id: "familyProtection",
    group: "protection",
    phones: [{ display: "06 5800500", tel: "+96265800500" }],
    sourceIds: ["psdPhones"],
  },
];

export const GROUP_ORDER: ServiceGroup[] = ["emergency", "university", "health", "protection"];

export interface ReferralSource {
  id: ReferralSourceId;
  /** Official page title, in its original language. */
  title: string;
  url: string;
  lang: "en" | "ar";
}

export const referralSources: ReferralSource[] = [
  {
    id: "psdPhones",
    title: "مديرية الأمن العام - هواتف ضرورية",
    url: "https://www.psd.gov.jo/ar-jo/%D9%87%D9%88%D8%A7%D8%AA%D9%81-%D8%B6%D8%B1%D9%88%D8%B1%D9%8A%D8%A9/",
    lang: "ar",
  },
  {
    id: "zujDepartments",
    title: "جامعة الزيتونة الأردنية - عمادة شؤون الطلبة - دوائر العمادة",
    url: "https://www.zuj.edu.jo/Ar/Students_Affairs/Departments.aspx",
    lang: "ar",
  },
  {
    id: "zujContact",
    title: "جامعة الزيتونة الأردنية - عمادة شؤون الطلبة - اتصل بنا",
    url: "https://www.zuj.edu.jo/Ar/Students_Affairs/ContactUs.aspx",
    lang: "ar",
  },
  {
    id: "mohHome",
    title: "وزارة الصحة الأردنية - الصفحة الرئيسية",
    url: "https://www.moh.gov.jo/Default/Ar",
    lang: "ar",
  },
  {
    id: "mohNcmhNews",
    title: "البدور: نقل عيادات عمان النفسية الاستشارية وإيجاد مكان جديد ملائم (وزارة الصحة، 22 آب 2026)",
    url: "https://www.moh.gov.jo/AR//NewsDetails/%D8%A7%D9%84%D8%A8%D8%AF%D9%88%D8%B1_%D9%86%D9%82%D9%84_%D8%B9%D9%8A%D8%A7%D8%AF%D8%A7%D8%AA_%D8%B9%D9%85%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D9%81%D8%B3%D9%8A%D8%A9_%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D9%8A%D8%A9_%D9%88%D8%A5%D9%8A%D8%AC%D8%A7%D8%AF_%D9%85%D9%83%D8%A7%D9%86_%D8%AC%D8%AF%D9%8A%D8%AF_%D9%85%D9%84%D8%A7%D8%A6%D9%85%E2%80%A6",
    lang: "ar",
  },
  {
    id: "whoNcmh",
    title:
      "Upgrading the care environment and safeguarding human rights through enhancing the efficiency of the National Center for Mental Health in Jordan (WHO)",
    url: "https://www.who.int/about/accountability/results/who-results-report-2020-mtr/country-story/2023/upgrading-the-care-environment-and-safeguarding-human-rights-through-enhancing-the-efficiency-of-the-national-center-for-mental-health-in-jordan",
    lang: "en",
  },
];
