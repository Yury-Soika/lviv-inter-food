// Language-independent business facts. Single source of truth for NAP data,
// opening hours and outbound links, used by the UI and the JSON-LD payload.

// The Plex demo hub hosts this project below /lviv-inter-food. Next's basePath
// handles framework assets and <Link>, but public/ assets referenced by raw
// URL (next/image src, OG images) need the prefix applied explicitly.
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export const publicPath = (path: string) =>
  `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;

export const BUSINESS = {
  name: "Lviv International Food Store",
  shortName: "LIF",
  street: "5689 State Rd",
  city: "Cleveland",
  region: "OH",
  postalCode: "44134",
  country: "US",
  phoneDisplay: "(440) 887-1199",
  phoneHref: "tel:+14408871199",
  phoneE164: "+1-440-887-1199",
  siteUrl: "https://lvivinternationalfood.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Lviv+International+Food+Store%2C+5689+State+Rd%2C+Cleveland%2C+OH+44134",
  // Keyless embed (no Maps API key required) for the inline map preview on
  // the Visit section — the classic `output=embed` iframe form.
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Lviv+International+Food+Store%2C+5689+State+Rd%2C+Cleveland%2C+OH+44134&output=embed",
  timeZone: "America/New_York",
} as const;

export const ADDRESS_LINES = [
  BUSINESS.street,
  `${BUSINESS.city}, ${BUSINESS.region} ${BUSINESS.postalCode}`,
];

// Opening hours in minutes from midnight, indexed 0 = Sunday to match getDay().
export type DayHours = { open: number; close: number } | null;

const h = (hour: number, minute = 0) => hour * 60 + minute;

export const OPENING_HOURS: DayHours[] = [
  null, // Sunday — closed
  { open: h(9), close: h(20) }, // Monday
  { open: h(9), close: h(20) }, // Tuesday
  { open: h(9), close: h(20) }, // Wednesday
  { open: h(9), close: h(20) }, // Thursday
  { open: h(8), close: h(20) }, // Friday
  { open: h(8), close: h(20) }, // Saturday
];

// Minutes before closing at which the status chip switches to "closing soon".
export const CLOSING_SOON_MINUTES = 60;

// schema.org openingHours strings, derived from OPENING_HOURS above.
export const SCHEMA_HOURS = [
  {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "09:00",
    closes: "20:00",
  },
  { days: ["Friday", "Saturday"], opens: "08:00", closes: "20:00" },
];
