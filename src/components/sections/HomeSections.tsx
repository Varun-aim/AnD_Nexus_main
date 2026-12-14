import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import brewingStory from "@/assets/menu/brewing-story.webp.asset.json";
import { useCart } from "@/components/cart/cart-context";
import { DrinkFigure } from "@/components/menu/DrinkFigure";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { MENU, type MenuItem } from "@/data/menu";
import { BREWING_STEPS, CONTACT, OPENING_HOURS, TESTIMONIALS } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const container = "mx-auto max-w-7xl px-5 sm:px-8";

export function FeaturedSection() {
  const featured = MENU.filter((item) => item.featured);
  return (
    <section aria-labelledby="featured-title" className="relative bg-cream py-20 lg:py-28">
      <div className={container}>
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <Reveal>
            <SectionHeading
              eyebrow="Featured pours"
              title={
                <span id="featured-title">
                  Made slowly, <em className="text-caramel-deep">served cold</em>
                </span>
              }
            >
              Four drinks our baristas keep reaching for this month.
            </SectionHeading>
          </Reveal>
          <Button asChild variant="outlineDark" size="pill" className="justify-self-start">
            <Link to="/menu">
              See the full menu <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="mt-14 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className={cn(index % 2 === 1 && "lg:mt-16")}>
              <DrinkFigure item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellerRow({ item, rank }: { item: MenuItem; rank: number }) {
  const { add } = useCart();
  return (
    <li className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-6 sm:gap-8">
      <span className="font-display text-4xl font-light italic text-caramel-deep/70 tabular-nums sm:text-6xl">
        {String(rank).padStart(2, "0")}
      </span>
      <div className="grid min-w-0 items-center gap-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-6">
        <img
          src={item.image}
          alt=""
          width={160}
          height={160}
          loading="lazy"
          decoding="async"
          className="hidden size-20 rounded-full object-cover shadow-soft transition-transform duration-500 group-hover:scale-110 sm:block"
        />
        <div className="min-w-0">
          <h3 className="text-2xl sm:text-3xl">{item.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">{item.notes.join(" · ")}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 sm:gap-6">
        <span className="font-display text-xl tabular-nums sm:text-2xl">{formatPrice(item.price)}</span>
        <button
          type="button"
          onClick={() => add(item.id)}
          aria-label={`Add ${item.name} to order`}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-espresso/30 transition-colors duration-300 hover:border-olive hover:bg-olive hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
        >
          <Plus className="size-5" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

export function BestSellersSection() {
  const sellers = MENU.filter((item) => item.bestSeller);
  return (
    <section aria-labelledby="sellers-title" className="bg-background py-20 lg:py-28">
      <div className={cn(container, "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20")}>
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Best sellers"
            title={
              <span id="sellers-title">
                The ones people <em className="text-caramel-deep">come back for</em>
              </span>
            }
          >
            Ranked by how often they leave the bar. No surprises at number one.
          </SectionHeading>
        </Reveal>
        <Reveal>
          <ol className="border-t border-border">
            {sellers.map((item, index) => (
              <BestSellerRow key={item.id} item={item} rank={index + 1} />
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function CollectionPanel({
  tone,
  eyebrow,
  title,
  text,
  items,
  category,
  cta,
}: {
  tone: "olive" | "stone";
  eyebrow: string;
  title: string;
  text: string;
  items: MenuItem[];
  category: "cold-brew" | "hot";
  cta: string;
}) {
  const olive = tone === "olive";
  const lead = items[0];
  return (
    <article
      className={cn(
        "relative isolate grid overflow-hidden rounded-[2.5rem] sm:grid-cols-[minmax(0,1fr)_42%]",
        olive ? "bg-olive text-ivory" : "bg-stone text-espresso",
      )}
    >
      <div className={cn("absolute inset-0 -z-10 opacity-60", olive ? "bg-dots-light" : "bg-dots")} aria-hidden="true" />
      <div className="p-8 sm:p-10 lg:p-12">
        <p className={cn("eyebrow", olive ? "text-caramel" : "text-caramel-deep")}>{eyebrow}</p>
        <h3 className="mt-4 text-4xl leading-none sm:text-5xl">{title}</h3>
        <p className={cn("mt-4 max-w-sm leading-relaxed", olive ? "text-ivory/80" : "text-espresso/80")}>{text}</p>
        <ul className={cn("mt-7 divide-y", olive ? "divide-ivory/15" : "divide-espresso/15")}>
          {items.map((item) => (
            <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-2.5">
              <span className="truncate">{item.name}</span>
              <span className="tabular-nums opacity-80">{formatPrice(item.price)}</span>
            </li>
          ))}
        </ul>
        <Button asChild variant={olive ? "caramel" : "olive"} size="pill" className="mt-8">
          <Link to="/menu" search={{ category }}>
            {cta} <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
      {lead ? (
        <img
          src={lead.image}
          alt={`${lead.name}, part of our ${title.toLowerCase()} collection`}
          width={880}
          height={1100}
          loading="lazy"
          decoding="async"
          className="h-64 w-full object-cover sm:h-full sm:rounded-l-[999px]"
        />
      ) : null}
    </article>
  );
}

export function CollectionsSection() {
  const cold = MENU.filter((item) => item.temperature === "cold" && item.category !== "seasonal").slice(0, 5);
  const hot = MENU.filter((item) => item.temperature === "hot");
  return (
    <section aria-labelledby="collections-title" className="bg-background pb-20 lg:pb-28">
      <div className={container}>
        <Reveal>
          <SectionHeading
            eyebrow="Two ways to drink it"
            title={
              <span id="collections-title">
                Over ice, or <em className="text-caramel-deep">by the cup</em>
              </span>
            }
          />
        </Reveal>
        <div className="mt-12 grid gap-7 xl:grid-cols-2">
          <Reveal>
            <CollectionPanel
              tone="olive"
              eyebrow="Cold collection"
              title="Cold & crafted"
              text="Slow-steeped brews and shaken espresso, all served over clear ice."
              items={cold}
              category="cold-brew"
              cta="Shop cold drinks"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <CollectionPanel
              tone="stone"
              eyebrow="Hot collection"
              title="Warm & slow"
              text="Classic pours for cooler mornings, with milk steamed to order."
              items={hot}
              category="hot"
              cta="Shop hot drinks"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function SeasonalSection() {
  const seasonal = MENU.filter((item) => item.category === "seasonal");
  return (
    <section id="seasonal" aria-labelledby="seasonal-title" className="relative isolate overflow-hidden bg-olive-deep py-20 text-ivory lg:py-28">
      <div className="bg-dots-light absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div
        className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-caramel/15 blur-3xl"
        aria-hidden="true"
      />
      <div className={cn(container, "grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]")}>
        <Reveal>
          <SectionHeading
            tone="light"
            eyebrow="Seasonal specials"
            title={
              <span id="seasonal-title">
                Here for the season, <em className="text-caramel">gone after</em>
              </span>
            }
          >
            Two small-batch drinks built around what is good right now. When the batch runs out, we
            move on to the next idea.
          </SectionHeading>
          <Button asChild variant="caramel" size="xl" className="mt-9">
            <Link to="/menu" search={{ category: "seasonal" }}>
              Order a seasonal <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
        <div className="grid gap-8 sm:grid-cols-2">
          {seasonal.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.12} className={cn(index === 1 && "sm:mt-20")}>
              <DrinkFigure item={item} tone="light" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrewingStorySection() {
  return (
    <section aria-labelledby="story-title" className="bg-background py-20 lg:py-28">
      <div className={cn(container, "grid items-center gap-14 lg:grid-cols-2 lg:gap-24")}>
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="bg-dots absolute -left-6 -top-6 size-40 rounded-full" aria-hidden="true" />
          <img
            src={brewingStory.url}
            alt="A slow-drip cold brew tower on our stone counter beside a coffee plant"
            width={880}
            height={1100}
            loading="lazy"
            decoding="async"
            className="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-lift"
          />
          <p className="absolute -bottom-6 right-4 flex size-32 flex-col items-center justify-center rounded-full bg-caramel text-center text-espresso shadow-caramel sm:right-[-1.5rem] sm:size-36">
            <span className="font-display text-5xl leading-none">18</span>
            <span className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em]">hours steeped</span>
          </p>
        </Reveal>
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Our brewing story"
              title={
                <span id="story-title">
                  Patience is the <em className="text-caramel-deep">only shortcut</em>
                </span>
              }
            >
              Cold brew cannot be rushed. Time does the work that heat usually does, and what you get
              is sweeter, rounder and far easier to drink.
            </SectionHeading>
          </Reveal>
          <ol className="mt-10 space-y-8">
            {BREWING_STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.1}>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-6">
                  <span className="flex size-12 items-center justify-center rounded-full border border-caramel-deep/50 font-display text-xl text-caramel-deep">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <Button asChild variant="outlineDark" size="pill" className="mt-10">
            <Link to="/about">Read our story</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [lead, ...rest] = TESTIMONIALS;
  if (!lead) return null;
  return (
    <section aria-labelledby="voices-title" className="relative isolate overflow-hidden bg-cream py-20 lg:py-28">
      <div className="bg-dots absolute inset-y-0 right-0 -z-10 w-1/3 opacity-70" aria-hidden="true" />
      <div className={container}>
        <p className="eyebrow text-caramel-deep">Kind words</p>
        <h2 id="voices-title" className="sr-only">
          What our guests say
        </h2>
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <figure>
              <span className="font-display text-8xl leading-[0.5] text-caramel" aria-hidden="true">
                “
              </span>
              <blockquote className="font-display text-3xl leading-[1.2] text-espresso sm:text-4xl lg:text-5xl">
                {lead.quote}
              </blockquote>
              <figcaption className="mt-8">
                <span className="block font-semibold">{lead.name}</span>
                <span className="text-sm text-muted-foreground">{lead.detail}</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="space-y-10 lg:pt-10">
            {rest.map((item, index) => (
              <Reveal key={item.name} delay={0.1 + index * 0.1}>
                <figure className="border-l-2 border-caramel pl-6">
                  <blockquote className="text-lg leading-relaxed text-espresso/90">{item.quote}</blockquote>
                  <figcaption className="mt-4">
                    <span className="block font-semibold">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.detail}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HoursSection() {
  return (
    <section aria-labelledby="hours-title" className="bg-background py-20 lg:py-28">
      <div className={container}>
        <Reveal>
          <div className="relative isolate grid gap-12 overflow-hidden rounded-[2.5rem] bg-olive p-8 text-ivory sm:p-12 lg:grid-cols-2 lg:p-16">
            <div className="bg-dots-light absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
            <div>
              <SectionHeading
                tone="light"
                eyebrow="Opening hours"
                title={
                  <span id="hours-title">
                    Come by for <em className="text-caramel">a glass</em>
                  </span>
                }
              >
                Walk in any time, or book a table if you are bringing friends.
              </SectionHeading>
              <address className="mt-8 not-italic text-ivory/80">
                {CONTACT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild variant="caramel" size="pill">
                  <Link to="/contact" hash="book">
                    Book a table
                  </Link>
                </Button>
                <Button asChild variant="outlineLight" size="pill">
                  <Link to="/contact">Get in touch</Link>
                </Button>
              </div>
            </div>
            <dl className="self-center">
              {OPENING_HOURS.map((row) => (
                <div
                  key={row.days}
                  className="grid gap-1 border-b border-ivory/20 py-5 first:border-t sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                >
                  <dt className="font-display text-2xl">{row.days}</dt>
                  <dd className="text-ivory/80 tabular-nums">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
