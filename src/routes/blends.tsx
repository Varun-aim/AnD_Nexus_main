import { createFileRoute, Link } from "@tanstack/react-router";

import bean1 from "@/assets/hero/bean-1.webp.asset.json";
import bean3 from "@/assets/hero/bean-3.webp.asset.json";
import bean5 from "@/assets/hero/bean-5.webp.asset.json";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { BLENDS } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blends")({
  head: () => ({
    meta: [
      { title: "Our Blends | Sorrel Coffee Co." },
      {
        name: "description",
        content: "Three roasts behind every drink we pour: a house cold brew blend, a Coorg single estate and a light pour-over roast.",
      },
      { property: "og:title", content: "Our Blends | Sorrel Coffee Co." },
      {
        property: "og:description",
        content: "Meet the three roasts behind every drink we pour.",
      },
    ],
  }),
  component: BlendsPage,
});

const BEAN_IMAGES = [bean1.url, bean3.url, bean5.url];

function BlendsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our blends"
        title={
          <>
            Three roasts, <em className="text-caramel">one obsession</em>
          </>
        }
      >
        Every drink starts with one of these. We roast in small batches twice a week so nothing sits
        on a shelf for long.
      </PageIntro>

      <section aria-label="Blends" className="mx-auto max-w-7xl px-5 pb-24 pt-6 sm:px-8">
        <ol>
          {BLENDS.map((blend, index) => (
            <Reveal key={blend.id}>
              <li className="grid gap-8 border-b border-border py-14 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16">
                <div className="relative flex size-32 items-center justify-center rounded-full bg-cream lg:size-44">
                  <div className="bg-dots absolute inset-0 rounded-full" aria-hidden="true" />
                  <img
                    src={BEAN_IMAGES[index % BEAN_IMAGES.length]}
                    alt=""
                    width={360}
                    height={360}
                    loading="lazy"
                    className={cn("relative w-1/2 drop-shadow-xl", index % 2 === 1 ? "-rotate-12" : "rotate-12")}
                  />
                </div>
                <div>
                  <p className="eyebrow text-caramel-deep">
                    No. {index + 1} · {blend.roast} roast
                  </p>
                  <h2 className="mt-3 text-4xl sm:text-5xl">{blend.name}</h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{blend.description}</p>
                </div>
                <dl className="space-y-5 self-center">
                  <div>
                    <dt className="eyebrow text-muted-foreground">Origin</dt>
                    <dd className="mt-1.5">{blend.origin}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-muted-foreground">Tastes like</dt>
                    <dd className="mt-1.5 font-display text-xl italic">{blend.notes.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-muted-foreground">Roast</dt>
                    <dd className="mt-2.5 flex items-center gap-1.5" aria-label={`${blend.roastLevel} out of 5, ${blend.roast}`}>
                      {[1, 2, 3, 4, 5].map((level) => (
                        <span
                          key={level}
                          aria-hidden="true"
                          className={cn("h-2 w-9 rounded-full", level <= blend.roastLevel ? "bg-espresso" : "bg-espresso/15")}
                        />
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-muted-foreground">Best for</dt>
                    <dd className="mt-1.5">{blend.bestFor}</dd>
                  </div>
                </dl>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-md font-display text-3xl leading-tight">Taste them the way we intended.</p>
          <Button asChild variant="olive" size="xl">
            <Link to="/menu">Order a drink</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
