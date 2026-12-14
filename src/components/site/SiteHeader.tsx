import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { useCart } from "@/components/cart/cart-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { SearchDialog } from "./SearchDialog";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/blends", label: "Our Blends" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

const iconButton =
  "relative flex size-11 cursor-pointer items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel";

export function SiteHeader() {
  const { count, setOpen: setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-500",
        scrolled ? "bg-olive-deep/92 py-2 shadow-soft backdrop-blur-md" : "bg-transparent py-4",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-caramel focus:px-5 focus:py-2 focus:font-semibold focus:text-espresso"
      >
        Skip to content
      </a>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
        <Link to="/" aria-label="Sorrel Coffee Co. home" className="justify-self-start rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden justify-self-center lg:block">
          <ul className="flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  activeOptions={{ exact: link.to === "/" }}
                  className="group relative py-2 text-[0.95rem] font-medium text-ivory/85 transition-colors hover:text-ivory focus-visible:text-ivory focus-visible:outline-hidden"
                  activeProps={{ className: "text-ivory", "aria-current": "page" }}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-caramel transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 group-aria-[current=page]:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button type="button" aria-label="Search the menu" onClick={() => setSearchOpen(true)} className={iconButton}>
            <Search className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={count ? `Open your order, ${count} ${count === 1 ? "drink" : "drinks"}` : "Open your order"}
            onClick={() => setCartOpen(true)}
            className={iconButton}
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            {count > 0 ? (
              <span
                data-testid="cart-count"
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[0.7rem] font-bold text-espresso"
              >
                {count}
              </span>
            ) : null}
          </button>
          <Button asChild variant="caramel" size="pill" className="ml-2 hidden sm:inline-flex">
            <Link to="/menu">Order Now</Link>
          </Button>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className={cn(iconButton, "lg:hidden")}
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="right" className="flex w-[88%] flex-col border-l-0 bg-olive p-8 text-ivory sm:max-w-sm [&>button]:text-ivory">
          <SheetHeader className="text-left">
            <SheetTitle asChild>
              <div>
                <Logo />
              </div>
            </SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile" className="mt-10 flex-1">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    activeOptions={{ exact: link.to === "/" }}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-ivory/15 py-4 font-display text-3xl text-ivory/85 transition-colors hover:text-caramel"
                    activeProps={{ className: "italic text-caramel", "aria-current": "page" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button asChild variant="caramel" size="xl" className="w-full" onClick={() => setMenuOpen(false)}>
            <Link to="/menu">Order Now</Link>
          </Button>
        </SheetContent>
      </Sheet>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
