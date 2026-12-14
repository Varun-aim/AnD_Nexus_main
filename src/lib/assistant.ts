import { CONTACT, OPENING_HOURS } from "@/data/site";

export interface AssistantReply {
  text: string;
  /** Menu item ids to show under the reply. */
  itemIds?: string[];
  link?: { label: string; to: "/menu" | "/contact" | "/blends" };
}

export const QUICK_QUESTIONS = [
  "What should I try first?",
  "Something strong",
  "Something sweet",
  "When are you open?",
  "Book a table",
];

const RULES: { match: RegExp; reply: AssistantReply }[] = [
  {
    match: /first|recommend|popular|best|favou?rite|suggest/,
    reply: {
      text: "Start with the Classic Cold Brew. It is the drink we built the shop around. If you like it creamy, go for Vanilla Sweet Cream.",
      itemIds: ["classic-cold-brew", "vanilla-sweet-cream"],
    },
  },
  {
    match: /strong|bold|caffeine|kick|wake/,
    reply: {
      text: "For a proper kick, Nitro Cold Brew is the boldest thing on tap, and the Shaken Espresso has three shots.",
      itemIds: ["nitro-cold-brew", "shaken-espresso"],
    },
  },
  {
    match: /sweet|dessert|caramel|chocolate|mocha|vanilla/,
    reply: {
      text: "On the sweeter side, the Iced Caramel Latte and Iced Mocha are the ones people come back for.",
      itemIds: ["iced-caramel-latte", "iced-mocha"],
    },
  },
  {
    match: /hot|warm|cappuccino|flat white|pour/,
    reply: {
      text: "We do pour hot coffee too. The Flat White is short and strong, and the Hand Pour Over changes with the season.",
      itemIds: ["flat-white", "pour-over"],
    },
  },
  {
    match: /oat|dairy|vegan|milk|lactose/,
    reply: {
      text: "Any milk drink can be made with oat milk. The Honey Oat Latte is made with it by default, and all our cold brews are dairy free when served black.",
      itemIds: ["honey-oat-latte", "classic-cold-brew"],
    },
  },
  {
    match: /season|new|special|limited/,
    reply: {
      text: "This season we are pouring Spiced Maple Cold Brew and an Orange Blossom Tonic. Both are small batch, so they do run out.",
      itemIds: ["spiced-maple-cold-brew", "orange-blossom-tonic"],
    },
  },
  {
    match: /open|hour|close|time|when/,
    reply: {
      text: OPENING_HOURS.map((row) => `${row.days}: ${row.hours}`).join("\n"),
      link: { label: "See how to find us", to: "/contact" },
    },
  },
  {
    match: /where|address|location|find|direction|park/,
    reply: {
      text: `You will find us at ${CONTACT.addressLines.join(", ")}.`,
      link: { label: "Contact and directions", to: "/contact" },
    },
  },
  {
    match: /book|table|reserv|seat/,
    reply: {
      text: "You can ask for a table on our contact page. It takes about a minute.",
      link: { label: "Book a table", to: "/contact" },
    },
  },
  {
    match: /bean|blend|roast|origin/,
    reply: {
      text: "We roast three blends: a medium dark house blend for cold brew, a Coorg single estate and a light roast for pour over.",
      link: { label: "Meet our blends", to: "/blends" },
    },
  },
  {
    match: /price|cost|how much|cheap/,
    reply: {
      text: "Drinks run from ₹220 to ₹320. The full list with prices is on the menu.",
      link: { label: "Open the menu", to: "/menu" },
    },
  },
];

/** A simple scripted guide: matches keywords, no AI behind it yet. */
export function replyTo(message: string): AssistantReply {
  const text = message.toLowerCase();
  const rule = RULES.find((candidate) => candidate.match.test(text));
  return (
    rule?.reply ?? {
      text: "I can help you pick a drink, or tell you our hours and where to find us. Try asking for something strong, sweet or seasonal.",
      link: { label: "Browse the full menu", to: "/menu" },
    }
  );
}
