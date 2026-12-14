import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/brand/Logo";
import { BRAND, CONTACT, OPENING_HOURS } from "@/data/site";

import { NAV_LINKS } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-olive-deep text-ivory">
      <div className="bg-dots-light absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs font-display text-2xl italic leading-snug text-ivory/90">
            {BRAND.tagline}
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow font-sans text-caramel">Explore</h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-ivory/80 transition-colors hover:text-caramel">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow font-sans text-caramel">Visit</h2>
          <address className="mt-5 space-y-3 not-italic text-ivory/80">
            <p>
              {CONTACT.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-caramel">
                {CONTACT.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${CONTACT.email}`} className="break-all transition-colors hover:text-caramel">
                {CONTACT.email}
              </a>
            </p>
          </address>
        </div>
        <div>
          <h2 className="eyebrow font-sans text-caramel">Hours</h2>
          <dl className="mt-5 space-y-3 text-ivory/80">
            {OPENING_HOURS.map((row) => (
              <div key={row.days}>
                <dt className="text-sm text-ivory/60">{row.days}</dt>
                <dd>{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-ivory/60 sm:px-8">
          © {new Date().getFullYear()} {BRAND.name} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
