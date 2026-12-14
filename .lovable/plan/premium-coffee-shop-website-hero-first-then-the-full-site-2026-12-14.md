# Premium coffee shop website: hero first, then the full site

## Goal

A warm, premium coffee brand website following the uploaded brief. The hero section and top navigation come first, at the highest visual quality. Every other section in the brief then follows in the same design language.

## Inputs

- Reference image: received. It guides the hero composition, mood and colour balance only. The glass, splash, beans, leaves and logo are created fresh; nothing from the image is embedded or copied.
- Brand name: the brief asks for original branding, so the "ChillBrew" name and logo in the reference are not reused. The plan uses the placeholder name "Sorrel Coffee Co." with an original leaf-and-bean mark. Prices, opening hours, address, phone, menu items and testimonials will also be made-up placeholders, to be replaced with real ones.

## Look and feel

- Colours from the brief: olive green #414D35, warm cream #F5E9D7, caramel gold #D99B50, espresso brown #503222, sage green #A4B298, soft ivory #FFF9F0. No pure black anywhere.
- Subtle dotted background texture, organic shapes, soft realistic shadows, generous spacing.
- Editorial serif for headlines (with italics for highlighted words), a clean sans-serif for body text.
- No generic gradients, emoji icons, badge clutter or rows of identical rounded cards.

## Step 1: Hero and navigation

Navigation bar
- Original logo, links to Home, Menu, Our Blends, About Us, Contact.
- Search icon, shopping cart icon with item count, "Order Now" button.
- Slide-in menu on phones and tablets.

Hero background, following the reference
- Deep olive green field with soft leaf shadows falling across it.
- A large warm cream wave sweeping up from the bottom right, behind the glass.
- Blurred foreground leaves in the bottom left corner for depth.
- Navigation sits transparently over the green, in ivory text with a caramel underline on the current page.

Hero, left side
- Outlined pill label with a small leaf icon: "Premium Cold Brew".
- Headline "Fresh. Cold. Crafted." in ivory serif, with "Crafted." on its own line in caramel gold italic serif.
- Short description in ivory.
- "Order Now" as a filled caramel pill button with an arrow, "Explore Menu" as an outlined ivory pill button.

Hero, right side, built from separate layers
- Tilted iced coffee cup with milk swirl, ice cubes and condensation, resting on a pale natural stone slab.
- Coffee splash bursting from the top of the cup, with scattered droplets.
- Individual roasted coffee beans floating around the cup, plus a few resting on the stone.
- Coffee plant leaves with small white blossoms behind the cup.
- A round caramel "New Seasonal Blend" seal beside the cup, linking to the seasonal specials.
- Soft shadows under the cup and stone.

Hero motion
- Headline words appear one after another on load.
- Glass floats and tilts gently in a slow loop.
- Each bean drifts at its own speed and depth.
- Splash has a subtle looping movement.
- Leaves, beans and glass shift at different depths as the mouse moves.
- Layers drift apart smoothly as the page scrolls.
- Buttons have refined hover effects.
- Visitors who prefer reduced motion see a still, fully composed hero.

```text
+------------------------------------------------------------+
| Logo    Home  Menu  Our Blends  About  Contact   [S][C] Order |
|  (olive green)                         bean    splash        |
|  ( Premium Cold Brew )              bean  [ice]      (seal)  |
|  Fresh. Cold.                        [ tilted cup ]   bean   |
|  Crafted.                     ____ leaves      leaves+flower |
|  description              ___/   beans [ stone slab ]        |
|  [Order Now ->] [Explore Menu] /        (cream wave)         |
| blurred leaves ______________/                               |
+------------------------------------------------------------+
```

On phones the text stacks above the cup, and the cream wave moves beneath it.

## Step 2: Rest of the site

Home page, below the hero
- Featured coffee products
- Best-selling beverages
- Hot and cold coffee collections
- Seasonal specials
- Brewing story teaser
- Customer testimonials
- Opening hours and location teaser
- Premium footer

Separate pages (so each can be shared and found on its own)
- Menu: interactive menu with category filters and add-to-cart
- Our Blends: hot and cold collections in detail
- About Us: the brewing story
- Contact: location, opening hours, contact details, table booking form

Across every page
- Shopping cart drawer: add, remove, change quantity, see totals.
- Floating coffee assistant: a small chat panel with scripted sample answers for recommendations, menu questions, ordering help and table booking help.

Product cards show a realistic image, name, description, placeholder price, a smooth hover effect and an add-to-cart button.

## What will not be real yet

As the brief asks, no backend is built in this phase:
- The cart is kept in the visitor's browser only; there is no checkout or payment.
- The table booking form shows a confirmation but does not save or send the booking anywhere.
- The coffee assistant gives scripted sample answers, not real AI answers.
- Search opens a simple search over the menu items on the site.

## Technical details

- Stack: the project runs on TanStack Start (React, TypeScript, Vite, Tailwind CSS v4) with TanStack Router. This covers the brief's React + TypeScript + Vite + Tailwind requirement; routing uses the project's router rather than another one.
- Design tokens: the six brand colours, shadows, dotted texture and font families defined as semantic tokens in `src/styles.css`; components use tokens only. Fonts loaded through `<link>` in the root head.
- Animation: GSAP (with ScrollTrigger) for the hero timeline, parallax and scroll transitions; Motion (Framer Motion) for hover and small interactions. Both run client-side only, behind hydration-safe guards.
- Hero imagery: original, generated photoreal cut-outs with transparent backgrounds (cup, splash, several beans, leaves with blossoms, stone slab); the cream wave, leaf shadows and seal are drawn in code, stored as CDN assets and composed as independent layers. This gives more realistic liquid, ice and condensation than a live 3D scene and keeps the page fast on phones. Three.js / React Three Fiber is not added unless a later section needs genuine 3D; the layered images also serve as the static fallback.
- Performance: hero glass loads at high priority; all other images and below-the-fold animation load lazily; fixed image dimensions to prevent layout jumps; no horizontal overflow; `prefers-reduced-motion` respected everywhere.
- Structure: modular components under `src/components` (navigation, hero, product card, cart drawer, assistant, footer, section blocks). Menu, product, testimonial and opening-hours content in typed data modules, and cart, booking and assistant logic behind small service interfaces, so a future external API (NestJS, Python AI service, payments) can replace the mock implementations without touching the UI.
- Routes: `/` (home), `/menu`, `/blends`, `/about`, `/contact`, each with its own title and description. Logo doubles as the favicon.
- Cart state: a shared client-side store persisted in browser storage, read after hydration.
- Tests: small tests for cart totals and quantity rules and for menu category filtering.
- Accessibility: semantic landmarks, keyboard-usable menu, drawer and chat panel, visible focus states, sufficient contrast on the cream and olive backgrounds.

## Build order

1. Design tokens, fonts, logo and favicon.
2. Generate and prepare hero image layers.
3. Navigation bar and mobile menu.
4. Hero layout and motion; check on desktop, tablet and phone.
5. Product data, product card and cart drawer.
6. Home page sections.
7. Menu, Our Blends, About Us and Contact pages, including the booking form.
8. Coffee assistant panel.
9. Footer, final responsive and reduced-motion pass.
