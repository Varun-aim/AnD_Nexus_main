import type { ReactNode } from "react";

/** Olive band at the top of every inner page; the see-through top menu sits over it. */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-olive text-ivory">
      <div className="bg-dots-light absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-20 sm:pt-44">
        <p className="eyebrow text-caramel">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">{children}</p>
      </div>
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-8 w-full text-background sm:h-12"
      >
        <path d="M0 60V34c240-34 480-34 720-8s480 26 720-12v46Z" fill="currentColor" />
      </svg>
    </section>
  );
}
