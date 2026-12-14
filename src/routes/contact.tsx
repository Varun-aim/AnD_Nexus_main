import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { BookingForm } from "@/components/booking/BookingForm";
import { PageIntro } from "@/components/site/PageIntro";
import { CONTACT, OPENING_HOURS } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact and table booking | Sorrel Coffee Co." },
      {
        name: "description",
        content: "Find Sorrel Coffee Co., see our opening hours and ask for a table.",
      },
      { property: "og:title", content: "Contact and table booking | Sorrel Coffee Co." },
      {
        property: "og:description",
        content: "Find us, see our opening hours and ask for a table.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Come and <em className="text-caramel">say hello</em>
          </>
        }
      >
        Drop in, call ahead, or ask for a table below. We keep a few seats free for walk-ins every day.
      </PageIntro>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-10 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <h2 className="text-4xl">Find us</h2>
          <ul className="mt-8 space-y-7">
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <MapPin className="mt-1 size-5 text-caramel-deep" aria-hidden="true" />
              <address className="not-italic">
                <span className="eyebrow block text-muted-foreground">Address</span>
                {CONTACT.addressLines.map((line) => (
                  <span key={line} className="mt-1 block text-lg">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <Phone className="mt-1 size-5 text-caramel-deep" aria-hidden="true" />
              <p>
                <span className="eyebrow block text-muted-foreground">Phone</span>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="mt-1 block text-lg underline-offset-4 hover:underline">
                  {CONTACT.phone}
                </a>
              </p>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <Mail className="mt-1 size-5 text-caramel-deep" aria-hidden="true" />
              <p className="min-w-0">
                <span className="eyebrow block text-muted-foreground">Email</span>
                <a href={`mailto:${CONTACT.email}`} className="mt-1 block break-all text-lg underline-offset-4 hover:underline">
                  {CONTACT.email}
                </a>
              </p>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <Clock className="mt-1 size-5 text-caramel-deep" aria-hidden="true" />
              <div>
                <span className="eyebrow block text-muted-foreground">Opening hours</span>
                <dl className="mt-2">
                  {OPENING_HOURS.map((row) => (
                    <div key={row.days} className="grid gap-x-6 border-b border-border py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                      <dt className="font-display text-xl">{row.days}</dt>
                      <dd className="text-muted-foreground tabular-nums">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          </ul>
        </div>

        <div id="book" className="relative isolate scroll-mt-28 overflow-hidden rounded-[2.5rem] bg-cream p-7 sm:p-10">
          <div className="bg-dots absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
          <p className="eyebrow text-caramel-deep">Table booking</p>
          <h2 className="mt-3 text-4xl">Ask for a table</h2>
          <p className="mb-8 mt-3 text-muted-foreground">Tables for up to twelve. For larger groups, please call us.</p>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
