import { describe, expect, it } from "vitest";

import { MENU } from "@/data/menu";
import { bookingSchema } from "@/lib/booking";
import { filterMenu, parseMenuFilter, searchMenu } from "@/lib/menu";

describe("menu filtering", () => {
  it("shows every drink for 'all'", () => {
    expect(filterMenu(MENU, "all")).toHaveLength(MENU.length);
  });

  it("shows only drinks from the chosen category", () => {
    const hot = filterMenu(MENU, "hot");
    expect(hot.length).toBeGreaterThan(0);
    expect(hot.every((item) => item.category === "hot")).toBe(true);
  });

  it("falls back to 'all' for an unknown category in the address bar", () => {
    expect(parseMenuFilter("tea")).toBe("all");
    expect(parseMenuFilter(undefined)).toBe("all");
    expect(parseMenuFilter("seasonal")).toBe("seasonal");
  });

  it("searches names and tasting notes, and returns nothing for an empty search", () => {
    expect(searchMenu(MENU, "nitro").map((item) => item.id)).toEqual(["nitro-cold-brew"]);
    expect(searchMenu(MENU, "MAPLE").map((item) => item.id)).toContain("spiced-maple-cold-brew");
    expect(searchMenu(MENU, "   ")).toEqual([]);
  });
});

describe("table booking rules", () => {
  const valid = { name: "Navya", phone: "+91 98765 43210", date: "2030-05-02", time: "10:30", guests: "4" };
  const schema = bookingSchema("2030-05-01");

  it("accepts a complete request", () => {
    expect(schema.safeParse(valid).success).toBe(true);
  });

  it("rejects a date in the past", () => {
    expect(schema.safeParse({ ...valid, date: "2030-04-30" }).success).toBe(false);
  });

  it("rejects parties above twelve and below one", () => {
    expect(schema.safeParse({ ...valid, guests: "13" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, guests: "0" }).success).toBe(false);
  });
});
