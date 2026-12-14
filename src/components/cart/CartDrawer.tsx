import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { MAX_PER_ITEM } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

import { useCart } from "./cart-context";

export function CartDrawer() {
  const { entries, count, subtotal, isOpen, setOpen, setItemQuantity, remove } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l-0 bg-ivory p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="font-display text-2xl font-normal">Your order</SheetTitle>
          <SheetDescription>
            {count === 0 ? "Nothing here yet." : `${count} ${count === 1 ? "drink" : "drinks"} ready when you are.`}
          </SheetDescription>
        </SheetHeader>

        {entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-cream text-caramel-deep">
              <ShoppingBag className="size-7" aria-hidden="true" />
            </span>
            <p className="max-w-60 text-muted-foreground">
              Your order is empty. Start with a cold brew, it is what we do best.
            </p>
            <Button asChild variant="olive" size="pill" onClick={() => setOpen(false)}>
              <Link to="/menu">Explore the menu</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {entries.map(({ item, quantity }) => (
                <li key={item.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-5">
                  <img
                    src={item.image}
                    alt=""
                    width={144}
                    height={180}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="truncate font-display text-lg">{item.name}</h3>
                      <p className="shrink-0 font-medium tabular-nums">
                        {formatPrice(item.price * quantity)}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">{formatPrice(item.price)} each</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name}`}
                          onClick={() => setItemQuantity(item.id, quantity - 1)}
                          className="flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-cream"
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>
                        <span
                          className="w-7 text-center text-sm font-semibold tabular-nums"
                          aria-label={`Quantity of ${item.name}`}
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name}`}
                          disabled={quantity >= MAX_PER_ITEM}
                          onClick={() => setItemQuantity(item.id, quantity + 1)}
                          className="flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => remove(item.id)}
                        className="flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-cream hover:text-destructive"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border bg-cream/60 px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-muted-foreground">Subtotal</span>
                <span className="font-display text-2xl tabular-nums" data-testid="cart-subtotal">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Button variant="caramel" size="xl" className="mt-4 w-full" disabled>
                Checkout opens soon
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Online payment is not switched on yet. Your order stays saved on this device.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
