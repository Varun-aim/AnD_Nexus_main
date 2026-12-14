import { describe, expect, it } from "vitest";

import { addToCart, cartCount, cartSubtotal, MAX_PER_ITEM, removeFromCart, setQuantity } from "@/lib/cart";

const prices: Record<string, number> = { a: 240, b: 300 };
const priceOf = (id: string) => prices[id];

describe("cart rules", () => {
  it("adds a new drink and stacks repeats on one line", () => {
    let lines = addToCart([], "a");
    lines = addToCart(lines, "a");
    lines = addToCart(lines, "b");
    expect(lines).toEqual([
      { id: "a", quantity: 2 },
      { id: "b", quantity: 1 },
    ]);
    expect(cartCount(lines)).toBe(3);
  });

  it("totals price times quantity across lines", () => {
    const lines = [
      { id: "a", quantity: 2 },
      { id: "b", quantity: 3 },
    ];
    expect(cartSubtotal(lines, priceOf)).toBe(2 * 240 + 3 * 300);
  });

  it("removes a line when its quantity drops to zero", () => {
    const lines = setQuantity([{ id: "a", quantity: 1 }], "a", 0);
    expect(lines).toEqual([]);
    expect(removeFromCart([{ id: "b", quantity: 2 }], "b")).toEqual([]);
  });

  it("never lets one drink exceed the per-item limit", () => {
    const lines = setQuantity([{ id: "a", quantity: 1 }], "a", 999);
    expect(lines[0]?.quantity).toBe(MAX_PER_ITEM);
  });

  it("ignores drinks without a known price in the subtotal", () => {
    expect(cartSubtotal([{ id: "missing", quantity: 4 }], priceOf)).toBe(0);
  });
});
