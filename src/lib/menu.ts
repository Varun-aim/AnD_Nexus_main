import { CATEGORIES, MENU, type MenuCategory, type MenuItem } from "@/data/menu";

export type MenuFilter = MenuCategory | "all";

/** Turns any URL value into a known filter; unknown values fall back to "all". */
export function parseMenuFilter(value: string | undefined): MenuFilter {
  return CATEGORIES.some((category) => category.id === value) ? (value as MenuCategory) : "all";
}

export function filterMenu(items: MenuItem[], filter: MenuFilter): MenuItem[] {
  return filter === "all" ? items : items.filter((item) => item.category === filter);
}

export function searchMenu(items: MenuItem[], query: string): MenuItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return items.filter((item) =>
    [item.name, item.description, item.category, ...item.notes].some((text) =>
      text.toLowerCase().includes(q),
    ),
  );
}

export function getMenuItem(id: string): MenuItem | undefined {
  return MENU.find((item) => item.id === id);
}
