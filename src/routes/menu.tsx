import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { DrinkFigure } from "@/components/menu/DrinkFigure";
import { PageIntro } from "@/components/site/PageIntro";
import { CATEGORIES, MENU } from "@/data/menu";
import { filterMenu, parseMenuFilter, type MenuFilter } from "@/lib/menu";
import { cn } from "@/lib/utils";

const menuSearchSchema = z.object({
  category: z.string().optional(),
});

export const Route = createFileRoute("/menu")({
  validateSearch: menuSearchSchema,
  head: () => ({
    meta: [
      { title: "Menu | Sorrel Coffee Co." },
      {
        name: "description",
        content: "Cold brew, iced espresso, hot coffee and seasonal specials. Browse the menu and build your order.",
      },
      { property: "og:title", content: "Menu | Sorrel Coffee Co." },
      {
        property: "og:description",
        content: "Cold brew, iced espresso, hot coffee and seasonal specials.",
      },
    ],
  }),
  component: MenuPage,
});

const FILTERS: { id: MenuFilter; label: string }[] = [
  { id: "all", label: "All drinks" },
  ...CATEGORIES.map((category) => ({ id: category.id, label: category.label })),
];

function MenuPage() {
  const { category } = Route.useSearch();
  const active = parseMenuFilter(category);
  const items = filterMenu(MENU, active);
  const blurb = CATEGORIES.find((entry) => entry.id === active)?.blurb ?? "Everything we pour, in one place.";

  return (
    <>
      <PageIntro
        eyebrow="The menu"
        title={
          <>
            Pick your <em className="text-caramel">pour</em>
          </>
        }
      >
        Tap the plus on any drink to add it to your order. You can change quantities in your order at
        any time.
      </PageIntro>

      <section aria-label="Drinks" className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8">
        <nav aria-label="Filter drinks" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {FILTERS.map((filter) => {
              const selected = filter.id === active;
              return (
                <li key={filter.id}>
                  <Link
                    to="/menu"
                    search={filter.id === "all" ? {} : { category: filter.id }}
                    resetScroll={false}
                    aria-current={selected ? "true" : undefined}
                    className={cn(
                      "inline-flex h-11 items-center rounded-full border px-5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel",
                      selected
                        ? "border-olive bg-olive text-ivory"
                        : "border-espresso/25 text-espresso hover:border-espresso hover:bg-cream",
                    )}
                  >
                    {filter.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="mt-8 font-display text-2xl italic text-caramel-deep" aria-live="polite">
          {blurb}{" "}
          <span className="font-sans text-sm not-italic text-muted-foreground">
            {items.length} {items.length === 1 ? "drink" : "drinks"}
          </span>
        </p>

        <ul className="mt-10 grid gap-x-7 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, index) => (
            <li key={item.id} id={item.id} className={cn("scroll-mt-28", index % 2 === 1 && "xl:mt-14")}>
              <DrinkFigure item={item} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
