export const DEFAULT_STATUSES = [
  { name: "New", color: "#8a5a00", is_default: true, frees_slot: false },
  { name: "Contacted", color: "#2f5fa8", is_default: false, frees_slot: false },
  { name: "Confirmed", color: "#5a2d6e", is_default: false, frees_slot: false },
  { name: "Completed", color: "#1f7a4d", is_default: false, frees_slot: false },
  { name: "Cancelled", color: "#a5342b", is_default: false, frees_slot: true },
  { name: "No answer", color: "#6b6570", is_default: false, frees_slot: false },
];

export type Settings = {
  phone: string;
  phone2: string;
  whatsapp: string;
  publicEmail: string;
  leadEmail: string;
  addressLine: string;
  locality: string;
  postalCode: string;
  mapUrl: string;
  geo: string;
  instagram: string;
  facebook: string;
  /** Fees in rupees, shown on the page and copied onto each booking */
  priceClinic: number;
  priceOnline: number;
  heroImage: string;
  clinicImage: string;
  aboutImage: string;
  /** service slug -> uploaded image that replaces the stock one */
  serviceImages: Record<string, string>;
  /** One per line: "Title | detail" */
  achievements: string;
  /** Working days, 0 = Sunday */
  days: number[];
  open: string;
  close: string;
  breakStart: string;
  breakEnd: string;
  slotMinutes: number;
  gapMinutes: number;
  noticeHours: number;
  daysAhead: number;
  googleVerification: string;
  bingVerification: string;
};

/**
 * Launch values, from Mindshift's content document. Everything here can be
 * changed at /admin/settings without touching code.
 */
export const DEFAULTS: Settings = {
  phone: "+918858645219",
  phone2: "",
  whatsapp: "918858645219",
  publicEmail: "",
  leadEmail: "",
  addressLine: "9, Ground Floor, Rama Complex, Kunraghat",
  locality: "Gorakhpur",
  postalCode: "273008",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Rama+Complex+Kunraghat+Gorakhpur+273008",
  geo: "",
  instagram: "",
  facebook: "",
  priceClinic: 650,
  priceOnline: 950,
  heroImage: "",
  clinicImage: "",
  aboutImage: "",
  serviceImages: {},
  achievements: [
    "5+ years | In counselling and emotional wellness",
    "One-to-one sessions | In person in Gorakhpur, or online",
    "Relationship & marriage counselling | For the people who matter to you",
    "Group sessions | Interactive and practical",
    "Workshops | Communication, stress management and healthy workplaces",
  ].join("\n"),
  days: [1, 2, 3, 4, 5, 6],
  open: "11:00",
  close: "18:00",
  breakStart: "",
  breakEnd: "",
  slotMinutes: 60,
  gapMinutes: 0,
  noticeHours: 4,
  daysAhead: 30,
  googleVerification: "",
  bingVerification: "",
};
