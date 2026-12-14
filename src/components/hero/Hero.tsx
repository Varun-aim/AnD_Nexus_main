import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Leaf } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import bean1 from "@/assets/hero/bean-1.webp.asset.json";
import bean2 from "@/assets/hero/bean-2.webp.asset.json";
import bean3 from "@/assets/hero/bean-3.webp.asset.json";
import bean4 from "@/assets/hero/bean-4.webp.asset.json";
import bean5 from "@/assets/hero/bean-5.webp.asset.json";
import bean6 from "@/assets/hero/bean-6.webp.asset.json";
import glass from "@/assets/hero/hero-glass.webp.asset.json";
import leaves from "@/assets/hero/hero-leaves.webp.asset.json";
import splash from "@/assets/hero/hero-splash.webp.asset.json";
import stone from "@/assets/hero/hero-stone.webp.asset.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** CSS custom properties used by the entrance and drift animations. */
type MotionVars = CSSProperties & Record<`--${string}`, string | number>;

interface BeanSpec {
  src: string;
  left: string;
  top: string;
  width: string;
  rotate: number;
  /** How far the bean follows the pointer, in px. */
  depth: number;
  /** How far it travels while the hero scrolls away, in px. */
  scroll: number;
  spin: number;
  amp: number;
  dur: number;
  blur?: boolean;
  front?: boolean;
}

const BEANS: BeanSpec[] = [
  { src: bean1.url, left: "9%", top: "12%", width: "9%", rotate: -24, depth: 46, scroll: -190, spin: -70, amp: 14, dur: 6.2 },
  { src: bean3.url, left: "80%", top: "6%", width: "8%", rotate: 32, depth: 34, scroll: -240, spin: 90, amp: 11, dur: 7.4 },
  { src: bean4.url, left: "87%", top: "38%", width: "6.5%", rotate: -12, depth: 58, scroll: -130, spin: 60, amp: 16, dur: 5.6 },
  { src: bean6.url, left: "1%", top: "34%", width: "6%", rotate: 48, depth: 26, scroll: -300, spin: -110, amp: 9, dur: 8.1, blur: true },
  { src: bean5.url, left: "70%", top: "80.5%", width: "8%", rotate: 14, depth: 14, scroll: -40, spin: 20, amp: 0, dur: 0, front: true },
  { src: bean2.url, left: "20%", top: "83%", width: "5%", rotate: 74, depth: 14, scroll: -40, spin: -16, amp: 0, dur: 0, front: true },
];

/**
 * One scene layer. The outer box follows the pointer, the inner box moves with scroll,
 * and the children carry their own entrance and idle drift, so the four never fight
 * over the same transform.
 */
function Layer({
  className,
  style,
  depth,
  scroll,
  spin = 0,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  depth: number;
  scroll: number;
  spin?: number;
  children: ReactNode;
}) {
  return (
    <div className={cn("absolute", className)} style={style} data-depth={depth}>
      <div data-scroll={scroll} data-spin={spin} className="size-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

function SeasonalSeal() {
  return (
    <Link
      to="/"
      hash="seasonal"
      aria-label="New seasonal blend. See the seasonal specials"
      className="group relative flex aspect-square w-full items-center justify-center rounded-full bg-caramel text-espresso shadow-caramel transition-transform duration-500 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
    >
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <path id="seal-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
        </defs>
        <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 3.5" />
        <text fontSize="9.2" fontWeight="600" letterSpacing="3.1" fill="currentColor">
          <textPath href="#seal-ring">SMALL BATCH · SLOW STEEPED · SMALL BATCH · SLOW STEEPED ·</textPath>
        </text>
      </svg>
      <span className="flex flex-col items-center text-center leading-none">
        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.24em] sm:text-[0.62rem]">New</span>
        <span className="mt-0.5 font-display text-base italic sm:text-xl">Seasonal</span>
        <span className="mt-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.24em] sm:text-[0.62rem]">Blend</span>
      </span>
    </Link>
  );
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Layers drift apart at different speeds while the hero scrolls away.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-scroll]", root).forEach((el) => {
        gsap.to(el, {
          y: Number(el.dataset["scroll"] ?? 0),
          rotate: Number(el.dataset["spin"] ?? 0),
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      });
    });

    // Layers follow the pointer by their depth; skipped on touch screens.
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const movers = gsap.utils.toArray<HTMLElement>("[data-depth]", root).map((el) => ({
        depth: Number(el.dataset["depth"] ?? 0),
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
      }));
      const onMove = (event: PointerEvent) => {
        const rect = root.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        for (const mover of movers) {
          mover.x(nx * mover.depth);
          mover.y(ny * mover.depth);
        }
      };
      root.addEventListener("pointermove", onMove);
      return () => root.removeEventListener("pointermove", onMove);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-olive text-ivory"
    >
      {/* Background: dotted texture, soft leaf shadows, cream wave */}
      <div className="bg-dots-light absolute inset-0 -z-30 opacity-70" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-30 bg-[radial-gradient(60%_55%_at_22%_30%,color-mix(in_oklab,var(--sage)_22%,transparent),transparent_70%)]"
        aria-hidden="true"
      />
      <img
        src={leaves.url}
        alt=""
        aria-hidden="true"
        width={1400}
        height={929}
        className="pointer-events-none absolute -left-[12%] -top-[8%] -z-20 w-[70%] max-w-[900px] rotate-[168deg] opacity-[0.16] blur-[10px] brightness-0 select-none"
      />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute bottom-0 right-0 -z-10 hidden h-[72%] w-[58%] lg:block"
      >
        <path d="M100 6C78 14 80 44 56 58 34 71 12 76 0 100h100Z" className="fill-stone" />
        <path d="M100 16C82 24 84 50 62 64 42 77 20 82 8 100h92Z" className="fill-cream" />
      </svg>

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 pb-16 pt-32 sm:px-8 lg:min-h-[min(100svh,980px)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6 lg:pb-16 lg:pt-28">
        {/* Left: words */}
        <div className="relative z-10 max-w-xl">
          <p
            className="hero-fade inline-flex items-center gap-2 rounded-full border border-ivory/45 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ivory/90"
            style={{ "--d": "100ms" } as MotionVars}
          >
            <Leaf className="size-3.5 text-caramel" aria-hidden="true" />
            Premium Cold Brew
          </p>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(3.4rem,9.5vw,7.25rem)] font-light leading-[0.94] tracking-[-0.03em]"
          >
            <span className="hero-word" style={{ "--i": 0 } as MotionVars}>
              <span>Fresh.</span>
            </span>{" "}
            <span className="hero-word" style={{ "--i": 1 } as MotionVars}>
              <span>Cold.</span>
            </span>
            <br />
            <span className="hero-word" style={{ "--i": 2 } as MotionVars}>
              <span className="pr-[0.08em] font-normal italic text-caramel">Crafted.</span>
            </span>
          </h1>

          <p
            className="hero-fade mt-7 max-w-md text-lg leading-relaxed text-ivory/80"
            style={{ "--d": "650ms" } as MotionVars}
          >
            Small-batch cold brew, steeped slowly for eighteen hours and poured over clear ice.
            Smooth, bright and never bitter.
          </p>

          <div
            className="hero-fade mt-9 flex flex-wrap items-center gap-4"
            style={{ "--d": "800ms" } as MotionVars}
          >
            <Button asChild variant="caramel" size="xl" className="group">
              <Link to="/menu">
                Order Now
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <Link to="/menu">Explore Menu</Link>
            </Button>
          </div>

          <dl
            className="hero-fade mt-12 flex gap-8 border-t border-ivory/20 pt-6 text-sm sm:gap-12"
            style={{ "--d": "950ms" } as MotionVars}
          >
            {[
              ["18 hrs", "Slow steeped"],
              ["100%", "Arabica beans"],
              ["Daily", "Brewed fresh"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl text-ivory">{value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-ivory/65">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: the drink, built from separate layers */}
        <div className="relative mx-auto aspect-[10/11] w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[640px]">
          {/* Leaves behind the glass */}
          <Layer className="z-10" style={{ left: "30%", top: "34%", width: "78%" }} depth={-16} scroll={-60}>
            <div className="hero-fade" style={{ "--d": "500ms" } as MotionVars}>
              <img
                src={leaves.url}
                alt=""
                width={1400}
                height={929}
                decoding="async"
                className="float w-full origin-bottom rotate-6 select-none"
                style={{ "--amp": "5px", "--rot": "1.6deg", "--dur": "8s" } as MotionVars}
              />
            </div>
          </Layer>
          <Layer className="z-10" style={{ left: "-10%", top: "54%", width: "52%" }} depth={-10} scroll={-30}>
            <div className="hero-fade" style={{ "--d": "600ms" } as MotionVars}>
              <img
                src={leaves.url}
                alt=""
                width={1400}
                height={929}
                loading="lazy"
                decoding="async"
                className="float w-full origin-bottom -scale-x-100 select-none"
                style={{ "--amp": "4px", "--rot": "1.2deg", "--dur": "9s", "--delay": "-3s" } as MotionVars}
              />
            </div>
          </Layer>

          {/* Stone slab and the glass's ground shadow */}
          <Layer className="z-20" style={{ left: "6%", bottom: "0%", width: "88%" }} depth={8} scroll={30}>
            <div className="hero-fade relative" style={{ "--d": "300ms" } as MotionVars}>
              <div
                className="absolute inset-x-[6%] -bottom-[10%] h-[40%] rounded-[50%] bg-espresso/45 blur-2xl"
                aria-hidden="true"
              />
              <img
                src={stone.url}
                alt=""
                width={1500}
                height={411}
                decoding="async"
                className="relative w-full select-none"
              />
              <div
                className="absolute left-[30%] top-[6%] h-[34%] w-[48%] rounded-[50%] bg-espresso/40 blur-lg"
                aria-hidden="true"
              />
            </div>
          </Layer>

          {/* Glass with the splash bursting from its rim, tilted together */}
          <Layer className="z-30" style={{ left: "33%", top: "19.5%", width: "33%" }} depth={24} scroll={-90}>
            <div className="relative origin-bottom rotate-[9deg]">
              <div
                className="float"
                style={{ "--amp": "7px", "--rot": "1.1deg", "--dur": "6s" } as MotionVars}
              >
                <div className="absolute bottom-[84%] left-[-34%] w-[168%]">
                  <div className="hero-splash-in" style={{ "--d": "900ms" } as MotionVars}>
                    <img
                      src={splash.url}
                      alt=""
                      width={988}
                      height={1000}
                      decoding="async"
                      className="w-full select-none"
                    />
                  </div>
                </div>
                <div className="hero-pop relative origin-bottom" style={{ "--d": "350ms" } as MotionVars}>
                  <img
                    src={glass.url}
                    alt="A tall glass of iced cold brew with swirling milk and a coffee splash"
                    width={581}
                    height={1300}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full drop-shadow-[0_24px_28px_color-mix(in_oklab,var(--espresso)_45%,transparent)] select-none"
                  />
                </div>
              </div>
            </div>
          </Layer>

          {/* Beans */}
          {BEANS.map((bean, index) => (
            <Layer
              key={bean.src}
              className={bean.front ? "z-40" : "z-[35]"}
              style={{ left: bean.left, top: bean.top, width: bean.width }}
              depth={bean.depth}
              scroll={bean.scroll}
              spin={bean.spin}
            >
              <div className="hero-pop" style={{ "--d": `${700 + index * 90}ms` } as MotionVars}>
                <div
                  className={bean.amp ? "float" : undefined}
                  style={
                    {
                      "--amp": `${bean.amp}px`,
                      "--rot": "9deg",
                      "--dur": `${bean.dur}s`,
                      "--delay": `${-index * 1.3}s`,
                    } as MotionVars
                  }
                >
                  <img
                    src={bean.src}
                    alt=""
                    width={360}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "w-full select-none drop-shadow-[0_10px_10px_color-mix(in_oklab,var(--espresso)_45%,transparent)]",
                      bean.blur && "blur-[2px]",
                    )}
                    style={{ rotate: `${bean.rotate}deg` }}
                  />
                </div>
              </div>
            </Layer>
          ))}

          {/* Seasonal seal */}
          <Layer className="z-40" style={{ left: "3%", top: "58%", width: "25%" }} depth={36} scroll={-70}>
            <div className="hero-pop" style={{ "--d": "1250ms" } as MotionVars}>
              <SeasonalSeal />
            </div>
          </Layer>
        </div>
      </div>

      {/* Soft foreground leaves, bottom left */}
      <img
        src={leaves.url}
        alt=""
        aria-hidden="true"
        width={1400}
        height={929}
        loading="lazy"
        className="pointer-events-none absolute -bottom-[14%] -left-[9%] z-0 hidden w-[30%] max-w-[420px] rotate-[24deg] opacity-80 blur-[5px] select-none lg:block"
      />
    </section>
  );
}
