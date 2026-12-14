import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MENU } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { searchMenu } from "@/lib/menu";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const results = searchMenu(MENU, query);
  const shown = query.trim() ? results : MENU.filter((item) => item.bestSeller);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setQuery("");
      }}
    >
      <DialogContent className="top-[12%] max-w-xl translate-y-0 gap-0 rounded-3xl border-0 bg-ivory p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Search the menu</DialogTitle>
          <DialogDescription>Find a drink by name or flavour.</DialogDescription>
        </DialogHeader>
        <label className="flex items-center gap-3 border-b border-border px-6 py-5">
          <Search className="size-5 shrink-0 text-caramel-deep" aria-hidden="true" />
          <span className="sr-only">Search drinks</span>
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search drinks, like caramel or nitro"
            className="min-w-0 flex-1 bg-transparent text-lg outline-hidden placeholder:text-muted-foreground/70"
          />
        </label>
        <div className="max-h-[52vh] overflow-y-auto p-3">
          <p className="eyebrow px-3 pb-2 pt-3 text-muted-foreground">
            {query.trim() ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Popular right now"}
          </p>
          {shown.length === 0 ? (
            <p className="px-3 pb-6 pt-2 text-muted-foreground">
              Nothing matches “{query.trim()}”. Try a flavour such as vanilla, maple or cocoa.
            </p>
          ) : (
            <ul>
              {shown.map((item) => (
                <li key={item.id}>
                  <Link
                    to="/menu"
                    search={{ category: item.category }}
                    hash={item.id}
                    onClick={() => onOpenChange(false)}
                    className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors hover:bg-cream focus-visible:bg-cream focus-visible:outline-hidden"
                  >
                    <img
                      src={item.image}
                      alt=""
                      width={96}
                      height={96}
                      loading="lazy"
                      className="size-12 rounded-full object-cover"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-display text-lg">{item.name}</span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {item.notes.join(" · ")}
                      </span>
                    </span>
                    <span className="font-medium tabular-nums">{formatPrice(item.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
