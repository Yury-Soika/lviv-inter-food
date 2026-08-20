import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Lviv International Food Store — Cleveland, OH",
    description:
      "Ukrainian and Eastern European grocery and deli on State Rd in Cleveland. Imported pantry staples, a deli counter with cured meats, drinks and sweets — open six days a week.",
  },

  nav: {
    skip: "Skip to content",
    links: [
      { name: "About", href: "#about" },
      { name: "What We Carry", href: "#carry" },
      { name: "Why Shop Here", href: "#why" },
      { name: "Visit Us", href: "#visit" },
    ],
    callLabel: "Call the store",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    langLabel: "Change language",
    home: "Home",
  },

  status: {
    open: "Open now",
    closed: "Closed",
    closingSoon: "Closing soon",
    untilClose: "until {time}",
    opensAt: "Opens at {time}",
    opensTomorrow: "Opens {day} at {time}",
    loading: "Store hours",
  },

  hero: {
    eyebrow: "European & Ukrainian groceries in Cleveland",
    title: "Your neighborhood",
    titleAccent: "international food store",
    subtitle:
      "Imported groceries, a deli counter and shelves stocked with flavors from Ukraine and across Eastern Europe — on State Rd, six days a week.",
    ctaCall: "Call the store",
    ctaBrowse: "See what we carry",
  },

  quick: {
    hoursLabel: "Today",
    addressLabel: "Find us",
    phoneLabel: "Call us",
    directions: "Directions",
    callNow: "Call",
  },

  about: {
    eyebrow: "Our story",
    title: "A taste of Lviv on State Rd",
    body: [
      "Lviv International Food Store brings imported groceries, cured meats and pantry staples from Ukraine and across Eastern Europe to Cleveland — the brands and flavors a regular supermarket doesn't carry.",
      "From the deli case to the spice shelf, everything is stocked the way regulars expect, with English, Ukrainian and Russian spoken at the counter.",
    ],
    stats: [
      { value: "6", label: "Days open a week" },
      { value: "3", label: "Languages spoken" },
      { value: "1", label: "International market" },
    ],
  },

  categories: {
    eyebrow: "What we carry",
    title: "A full international pantry, under one roof",
    subtitle: "Four counters, one stop, stocked with imports from Ukraine and across Eastern Europe.",
    items: [
      {
        id: "deli",
        icon: "meat",
        name: "Deli Counter & Cured Meats",
        tagline: "Sausages, ham and cheese cut to order",
        body: "A full deli case of cured and smoked meats, kielbasa and sausages, plus cheese — weighed and wrapped while you wait.",
        items: [
          { name: "Kielbasa & smoked sausage" },
          { name: "Ham & cured meats" },
          { name: "Imported cheese" },
          { name: "Cold cuts by weight" },
        ],
      },
      {
        id: "pantry",
        icon: "basket",
        name: "Imported Pantry & Spices",
        tagline: "The shelf you can't find at the supermarket",
        body: "Seasoning blends, marinades, preserves and pantry staples from Ukraine, Poland and across Eastern Europe, plus everyday cooking essentials.",
        items: [
          { name: "Seasoning & marinade blends" },
          { name: "Preserves & sauces" },
          { name: "Bay leaf, gelatin & baking staples" },
          { name: "Canned & jarred goods" },
        ],
      },
      {
        id: "drinks",
        icon: "drink",
        name: "Beverages & Imported Drinks",
        tagline: "Sparkling water, juice and more",
        body: "A cooler of imported sparkling and mineral waters alongside juices and everyday drinks, kept cold and ready to grab.",
        items: [
          { name: "Sparkling & mineral water" },
          { name: "Imported juices" },
          { name: "Soft drinks" },
          { name: "Everyday beverages" },
        ],
      },
      {
        id: "sweets",
        icon: "sweet",
        name: "Sweets, Snacks & Chocolate",
        tagline: "Roshen, imported cookies and candy",
        body: "Shelves of Roshen and other Ukrainian and European chocolate, cookies and candy — the treats regulars look for first.",
        items: [
          { name: "Roshen & imported chocolate" },
          { name: "Cookies & wafers" },
          { name: "Candy & sweets" },
          { name: "Snacks" },
        ],
      },
    ],
  },

  feature: {
    eyebrow: "Take a look inside",
    title: "The deli case & pantry shelves",
    subtitle: "A real look at the counter and shelves — cured meats, imported seasonings and everyday staples.",
    imageAlt:
      "Deli case of cured meats and sausages beside shelves of imported seasonings, chocolate and pantry staples at Lviv International Food Store",
    caption: "The deli case and imported pantry shelves",
  },

  why: {
    eyebrow: "Why shop here",
    title: "A regular stop for the local community",
    subtitle: "Hard-to-find imports, a real deli counter and a familiar language.",
    reasons: [
      {
        title: "Hard-to-find imports",
        body: "Ukrainian and Eastern European brands and staples that a regular supermarket simply doesn't carry.",
      },
      {
        title: "Deli counter, cut to order",
        body: "Cured meats, sausages and cheese weighed and wrapped while you wait.",
      },
      {
        title: "A familiar language at the counter",
        body: "English, Ukrainian and Russian spoken — ask however's easiest for you.",
      },
    ],
  },

  visit: {
    eyebrow: "Visit us",
    title: "Come by the store",
    subtitle: "Six days a week on State Rd, closed Sundays.",
    addressLabel: "Address",
    phoneLabel: "Phone",
    hoursLabel: "Opening hours",
    directions: "Open in Google Maps",
    mapAlt: "Lviv International Food Store on State Rd, Cleveland",
  },

  faq: {
    eyebrow: "Questions",
    title: "Before you come in",
    items: [
      {
        q: "What kind of groceries do you carry?",
        a: "Ukrainian and Eastern European imports — deli meats, pantry staples, spices and marinades, imported drinks, and sweets and chocolate, alongside everyday grocery staples.",
      },
      {
        q: "Do you speak Ukrainian or Russian?",
        a: "Yes. The staff speaks English, Ukrainian and Russian, so ask however is easiest for you.",
      },
      {
        q: "Can I call ahead for a large order?",
        a: "Call (440) 887-1199 and we'll get it ready for pickup. A little notice helps for bigger orders.",
      },
      {
        q: "What are your hours?",
        a: "Monday through Thursday 9:00 AM–8:00 PM, Friday and Saturday 8:00 AM–8:00 PM. Closed Sundays.",
      },
      {
        q: "Where are you located?",
        a: "5689 State Rd, Cleveland, OH 44134.",
      },
    ],
  },

  cta: {
    title: "Stop by, or call ahead",
    body: "Tell us what you're looking for and we'll have it ready at the counter.",
    call: "Call (440) 887-1199",
    directions: "Get directions",
  },

  footer: {
    tagline: "Ukrainian and Eastern European grocery and deli on State Rd, serving Cleveland.",
    exploreTitle: "What We Carry",
    visitTitle: "Visit",
    hoursTitle: "Hours",
    langTitle: "Language",
    rights: "All rights reserved.",
  },

  hoursDisplay: [
    { days: "Mon – Thu", hours: "9:00 AM – 8:00 PM" },
    { days: "Fri – Sat", hours: "8:00 AM – 8:00 PM" },
    { days: "Sun", hours: "Closed" },
  ],

  dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
