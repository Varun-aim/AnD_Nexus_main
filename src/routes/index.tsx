import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/hero/Hero";
import {
  BestSellersSection,
  BrewingStorySection,
  CollectionsSection,
  FeaturedSection,
  HoursSection,
  SeasonalSection,
  TestimonialsSection,
} from "@/components/sections/HomeSections";

// No og:image here: the hero artwork is served from a relative address, so hosting
// supplies the share preview instead.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sorrel Coffee Co. | Fresh. Cold. Crafted." },
      {
        name: "description",
        content:
          "Small-batch cold brew steeped for eighteen hours and poured over clear ice. Order ahead or visit us in Indiranagar.",
      },
      { property: "og:title", content: "Sorrel Coffee Co. | Fresh. Cold. Crafted." },
      {
        property: "og:description",
        content: "Small-batch cold brew steeped for eighteen hours and poured over clear ice.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <BestSellersSection />
      <CollectionsSection />
      <SeasonalSection />
      <BrewingStorySection />
      <TestimonialsSection />
      <HoursSection />
    </>
  );
}
