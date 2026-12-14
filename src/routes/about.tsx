import { createFileRoute, Link } from "@tanstack/react-router";

import brewingStory from "@/assets/menu/brewing-story.webp.asset.json";
import pourOver from "@/assets/menu/pour-over.webp.asset.json";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { BREWING_STEPS } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Sorrel Coffee Co." },
      {
        name: "description",
        content: "A small cold brew bar built on patience: carefully sourced beans, an eighteen-hour steep and a calm room to drink it in.",
      },
      { property: "og:title", content: "About Us | Sorrel Coffee Co." },
      {
        property: "og:description",
        content: "A small cold brew bar built on patience.",
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { title: "Slow on purpose", text: "We would rather make less and make it well. Every batch is steeped overnight and poured the next day." },
  { title: "Honest sourcing", text: "We pay above market to farms we visit, and we print where each coffee comes from on the menu." },
  { title: "A calm room", text: "No loud music, no rush. Stay for one glass or the whole afternoon." },
];

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About us"
        title={
          <>
            A small bar with <em className="text-caramel">a lot of patience</em>
          </>
        }
      >
        Sorrel began with one cold brew recipe and a borrowed kitchen. The recipe has barely changed.
        The room is a little bigger now.
      </PageIntro>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:py-24">
        <Reveal>
          <img
            src={brewingStory.url}
            alt="Our slow-drip brewing tower beside a coffee plant"
            width={880}
            height={1100}
            className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-lift"
          />
        </Reveal>
        <div>
          <p className="eyebrow text-caramel-deep">How it started</p>
          <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">
            We wanted cold coffee that tasted like <em className="text-caramel-deep">coffee</em>
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Most iced coffee is hot coffee that has been cooled down, and you can taste the
              compromise. We started steeping coarse grounds in cold water instead, and waiting.
            </p>
            <p>
              Eighteen hours turned out to be the answer. Long enough for sweetness and body, short
              enough to keep the fruit. Everything else we do grew out of that one glass.
            </p>
          </div>
          <ol className="mt-10 space-y-6 border-t border-border pt-8">
            {BREWING_STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                <span className="font-display text-3xl italic text-caramel-deep">0{index + 1}</span>
                <div>
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="mt-1 text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values-title" className="relative isolate bg-cream py-20 lg:py-28">
        <div className="bg-dots absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <p className="eyebrow text-caramel-deep">What we care about</p>
            <h2 id="values-title" className="mt-4 text-4xl leading-[1.05] sm:text-5xl">
              Three things we will <em className="text-caramel-deep">not rush</em>
            </h2>
            <img
              src={pourOver.url}
              alt="Hand pour over brewing into a glass carafe"
              width={880}
              height={1100}
              loading="lazy"
              className="mt-10 hidden aspect-[5/4] w-full rounded-[2rem] object-cover shadow-soft lg:block"
            />
          </div>
          <ul className="divide-y divide-espresso/15 border-y border-espresso/15">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <li className="py-9">
                  <h3 className="text-3xl">{value.title}</h3>
                  <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted-foreground">{value.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 py-20 sm:px-8">
        <p className="max-w-xl font-display text-4xl leading-tight">
          The best way to get to know us is over <em className="text-caramel-deep">a glass</em>.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild variant="olive" size="xl">
            <Link to="/menu">See the menu</Link>
          </Button>
          <Button asChild variant="outlineDark" size="xl">
            <Link to="/contact" hash="book">
              Book a table
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
