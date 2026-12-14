import cappuccino from "@/assets/menu/cappuccino.webp.asset.json";
import classicColdBrew from "@/assets/menu/classic-cold-brew.webp.asset.json";
import flatWhite from "@/assets/menu/flat-white.webp.asset.json";
import honeyOatLatte from "@/assets/menu/honey-oat-latte.webp.asset.json";
import icedCaramelLatte from "@/assets/menu/iced-caramel-latte.webp.asset.json";
import icedMocha from "@/assets/menu/iced-mocha.webp.asset.json";
import nitroColdBrew from "@/assets/menu/nitro-cold-brew.webp.asset.json";
import orangeBlossomTonic from "@/assets/menu/orange-blossom-tonic.webp.asset.json";
import pourOver from "@/assets/menu/pour-over.webp.asset.json";
import shakenEspresso from "@/assets/menu/shaken-espresso.webp.asset.json";
import spicedMapleColdBrew from "@/assets/menu/spiced-maple-cold-brew.webp.asset.json";
import vanillaSweetCream from "@/assets/menu/vanilla-sweet-cream.webp.asset.json";

export type MenuCategory = "cold-brew" | "iced" | "hot" | "seasonal";
export type Temperature = "hot" | "cold";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  temperature: Temperature;
  description: string;
  /** Placeholder price in whole rupees. */
  price: number;
  image: string;
  notes: string[];
  origin: string;
  /** 1 (gentle) to 5 (bold). */
  strength: number;
  featured?: boolean;
  bestSeller?: boolean;
}

export const CATEGORIES: { id: MenuCategory; label: string; blurb: string }[] = [
  { id: "cold-brew", label: "Cold Brew", blurb: "Steeped slow, served over clear ice." },
  { id: "iced", label: "Iced Espresso", blurb: "Bright shots, shaken and chilled." },
  { id: "hot", label: "Hot Coffee", blurb: "Classic pours for slower mornings." },
  { id: "seasonal", label: "Seasonal", blurb: "Small batches, here for a short while." },
];

/* All names, descriptions and prices below are placeholders. */
export const MENU: MenuItem[] = [
  {
    id: "classic-cold-brew",
    name: "Classic Cold Brew",
    category: "cold-brew",
    temperature: "cold",
    description: "Our house blend, steeped for eighteen hours. Clean, chocolatey and naturally sweet.",
    price: 240,
    image: classicColdBrew.url,
    notes: ["Dark chocolate", "Toasted almond", "Brown sugar"],
    origin: "Chikmagalur & Huila",
    strength: 4,
    featured: true,
    bestSeller: true,
  },
  {
    id: "vanilla-sweet-cream",
    name: "Vanilla Sweet Cream",
    category: "cold-brew",
    temperature: "cold",
    description: "Cold brew finished with a slow pour of vanilla bean cream that drifts through the glass.",
    price: 280,
    image: vanillaSweetCream.url,
    notes: ["Vanilla bean", "Caramel", "Cocoa"],
    origin: "Chikmagalur & Huila",
    strength: 3,
    featured: true,
    bestSeller: true,
  },
  {
    id: "nitro-cold-brew",
    name: "Nitro Cold Brew",
    category: "cold-brew",
    temperature: "cold",
    description: "Drawn from the tap with a velvet cascade and a thick, creamy head. No ice needed.",
    price: 300,
    image: nitroColdBrew.url,
    notes: ["Malt", "Dark cherry", "Silky finish"],
    origin: "Single estate, Coorg",
    strength: 5,
    featured: true,
  },
  {
    id: "iced-caramel-latte",
    name: "Iced Caramel Latte",
    category: "iced",
    temperature: "cold",
    description: "Double espresso and cold milk over ice, laced with our salted caramel made in house.",
    price: 290,
    image: icedCaramelLatte.url,
    notes: ["Salted caramel", "Milk chocolate", "Hazelnut"],
    origin: "House espresso",
    strength: 3,
    featured: true,
    bestSeller: true,
  },
  {
    id: "iced-mocha",
    name: "Iced Mocha",
    category: "iced",
    temperature: "cold",
    description: "Single-origin cocoa, espresso and milk layered over ice. Rich without being heavy.",
    price: 310,
    image: icedMocha.url,
    notes: ["Cocoa", "Roasted hazelnut", "Molasses"],
    origin: "House espresso",
    strength: 3,
  },
  {
    id: "shaken-espresso",
    name: "Shaken Espresso",
    category: "iced",
    temperature: "cold",
    description: "Three shots shaken hard over ice until a golden foam forms. Lightly sweetened.",
    price: 260,
    image: shakenEspresso.url,
    notes: ["Demerara", "Orange zest", "Bittersweet cocoa"],
    origin: "House espresso",
    strength: 5,
    bestSeller: true,
  },
  {
    id: "flat-white",
    name: "Flat White",
    category: "hot",
    temperature: "hot",
    description: "A short, strong double ristretto under a thin layer of silky steamed milk.",
    price: 230,
    image: flatWhite.url,
    notes: ["Caramel", "Toasted nut", "Stone fruit"],
    origin: "House espresso",
    strength: 4,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "hot",
    temperature: "hot",
    description: "Equal parts espresso, milk and dense foam, finished with a dusting of cocoa.",
    price: 220,
    image: cappuccino.url,
    notes: ["Cocoa", "Biscuit", "Cream"],
    origin: "House espresso",
    strength: 3,
  },
  {
    id: "pour-over",
    name: "Hand Pour Over",
    category: "hot",
    temperature: "hot",
    description: "A rotating single origin, brewed to order by hand. Ask us what is on the bar today.",
    price: 270,
    image: pourOver.url,
    notes: ["Jasmine", "Peach", "Black tea"],
    origin: "Rotating single origin",
    strength: 2,
  },
  {
    id: "honey-oat-latte",
    name: "Honey Oat Latte",
    category: "hot",
    temperature: "hot",
    description: "Espresso with steamed oat milk and a spoon of raw forest honey. Soft and comforting.",
    price: 260,
    image: honeyOatLatte.url,
    notes: ["Wildflower honey", "Oat", "Cinnamon"],
    origin: "House espresso",
    strength: 2,
  },
  {
    id: "spiced-maple-cold-brew",
    name: "Spiced Maple Cold Brew",
    category: "seasonal",
    temperature: "cold",
    description: "Cold brew under a cap of maple cold foam, dusted with cinnamon and a hint of star anise.",
    price: 320,
    image: spicedMapleColdBrew.url,
    notes: ["Maple", "Cinnamon", "Star anise"],
    origin: "Chikmagalur & Huila",
    strength: 3,
  },
  {
    id: "orange-blossom-tonic",
    name: "Orange Blossom Tonic",
    category: "seasonal",
    temperature: "cold",
    description: "Espresso floated over sparkling tonic with orange and a drop of blossom water.",
    price: 300,
    image: orangeBlossomTonic.url,
    notes: ["Orange peel", "Blossom", "Bright and dry"],
    origin: "House espresso",
    strength: 3,
  },
];
