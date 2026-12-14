import { Plus } from "lucide-react";

import { useCart } from "@/components/cart/cart-context";
import type { MenuItem } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

/** A drink shown under an arched window rather than inside a boxed card. */
export function DrinkFigure({
  item,
  tone = "dark",
  className,
}: {
  item: MenuItem;
  tone?: "dark" | "light";
  className?: string;
}) {
  const { add } = useCart();
  const light = tone === "light";

  return (
    <article className={cn("group flex flex-col", className)}>
      <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl bg-stone shadow-soft">
        <img
          src={item.image}
          alt={`${item.name} served at Sorrel Coffee Co.`}
          width={880}
          height={1100}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <button
          type="button"
          onClick={() => add(item.id)}
          aria-label={`Add ${item.name} to order`}
          className="absolute bottom-3 right-3 flex size-12 cursor-pointer items-center justify-center rounded-full bg-caramel text-espresso shadow-caramel transition-all duration-300 hover:scale-110 hover:bg-caramel-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
        >
          <Plus className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
        <h3 className={cn("text-2xl leading-tight", light ? "text-ivory" : "text-espresso")}>
          {item.name}
        </h3>
        <p
          className={cn(
            "font-display text-xl tabular-nums",
            light ? "text-caramel" : "text-caramel-deep",
          )}
        >
          {formatPrice(item.price)}
        </p>
      </div>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed",
          light ? "text-ivory/75" : "text-muted-foreground",
        )}
      >
        {item.description}
      </p>
      <p
        className={cn(
          "mt-3 text-xs font-semibold uppercase tracking-[0.16em]",
          light ? "text-sage" : "text-olive",
        )}
      >
        {item.notes.join(" · ")}
      </p>
    </article>
  );
}
