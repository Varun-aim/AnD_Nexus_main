/* Everything in this file is placeholder content until the real details are supplied. */

export const BRAND = {
  name: "Sorrel Coffee Co.",
  shortName: "Sorrel",
  tagline: "Cold coffee, crafted slowly.",
};

export const CONTACT = {
  addressLines: ["14 Garden Lane", "Indiranagar, Bengaluru 560038"],
  phone: "+91 00000 00000",
  email: "hello@sorrelcoffee.example",
};

export const OPENING_HOURS: { days: string; hours: string }[] = [
  { days: "Monday to Friday", hours: "7:30 am to 9:00 pm" },
  { days: "Saturday", hours: "8:00 am to 10:00 pm" },
  { days: "Sunday", hours: "8:00 am to 8:00 pm" },
];

export const TESTIMONIALS: { quote: string; name: string; detail: string }[] = [
  {
    quote:
      "The cold brew is the smoothest I have had anywhere. No bitterness at all, and it tastes the same every single visit.",
    name: "Ananya R.",
    detail: "Regular since opening week",
  },
  {
    quote:
      "I came in for the vanilla sweet cream and stayed for three hours. Calm room, kind people, beautiful coffee.",
    name: "Kabir M.",
    detail: "Works from the window seat",
  },
  {
    quote:
      "You can tell they care about the details. Clear ice, proper glassware and a seasonal menu that is worth the trip.",
    name: "Meera S.",
    detail: "Weekend visitor",
  },
];

export const BLENDS: {
  id: string;
  name: string;
  roast: string;
  /** 1 (light) to 5 (dark). */
  roastLevel: number;
  origin: string;
  notes: string[];
  description: string;
  bestFor: string;
}[] = [
  {
    id: "house",
    name: "House Cold Brew Blend",
    roast: "Medium dark",
    roastLevel: 4,
    origin: "Chikmagalur, India & Huila, Colombia",
    notes: ["Dark chocolate", "Toasted almond", "Brown sugar"],
    description:
      "The blend behind every glass of cold brew we pour. Roasted a little deeper so it stays sweet and round after eighteen hours in cold water.",
    bestFor: "Cold brew, served black or with cream",
  },
  {
    id: "estate",
    name: "Coorg Single Estate",
    roast: "Medium",
    roastLevel: 3,
    origin: "Shade-grown, Coorg, India",
    notes: ["Malt", "Dark cherry", "Cane sugar"],
    description:
      "Grown under pepper vines and silver oak. Heavy bodied and silky, which is why we put it on the nitro tap.",
    bestFor: "Nitro and flat whites",
  },
  {
    id: "bright",
    name: "Morning Light",
    roast: "Light",
    roastLevel: 2,
    origin: "Rotating washed lots, Ethiopia & Kenya",
    notes: ["Jasmine", "Peach", "Black tea"],
    description:
      "A lighter roast for the pour-over bar. Floral, clean and a little tea-like, at its best without milk.",
    bestFor: "Hand pour over",
  },
];

export const BREWING_STEPS: { title: string; text: string }[] = [
  {
    title: "Sourced with care",
    text: "We buy from a handful of farms we know by name, and roast in small batches twice a week.",
  },
  {
    title: "Steeped for eighteen hours",
    text: "Coarse grounds rest in cold filtered water overnight. No heat, so no bitterness.",
  },
  {
    title: "Poured over clear ice",
    text: "Filtered twice, kept cold and served the same day over slow-melting clear ice.",
  },
];
