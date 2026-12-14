/** Pure cart rules. The UI and any future backend share these. */

export interface CartLine {
  id: string;
  quantity: number;
}

export const MAX_PER_ITEM = 20;

function clampQuantity(quantity: number): number {
  return Math.min(MAX_PER_ITEM, Math.max(0, Math.floor(quantity)));
}

export function addToCart(lines: CartLine[], id: string, quantity = 1): CartLine[] {
  const existing = lines.find((line) => line.id === id);
  if (!existing) return [...lines, { id, quantity: clampQuantity(quantity) }];
  return setQuantity(lines, id, existing.quantity + quantity);
}

/** Setting a quantity of zero or less removes the line. */
export function setQuantity(lines: CartLine[], id: string, quantity: number): CartLine[] {
  const next = clampQuantity(quantity);
  if (next === 0) return removeFromCart(lines, id);
  return lines.map((line) => (line.id === id ? { ...line, quantity: next } : line));
}

export function removeFromCart(lines: CartLine[], id: string): CartLine[] {
  return lines.filter((line) => line.id !== id);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function cartSubtotal(lines: CartLine[], priceOf: (id: string) => number | undefined): number {
  return lines.reduce((total, line) => total + (priceOf(line.id) ?? 0) * line.quantity, 0);
}
