import { cn } from "@/lib/utils";

/** Original leaf-and-bean mark. Colours follow the surrounding text colour. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("size-10 text-caramel", className)}
    >
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M33 11.5C21 12.2 13 20 13.6 32.5c.1 1.5.3 2.8.7 4.2 12-.7 20-8.5 19.4-21-.1-1.5-.3-2.8-.7-4.2Z" />
        <path d="M14.3 36.7c4.3-5 5.8-8.6 8.6-12.9 2.8-4.3 5.8-7.3 10.1-12.3" />
      </g>
    </svg>
  );
}

export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={tone === "light" ? "text-caramel" : "text-caramel-deep"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.7rem] font-medium tracking-tight",
            tone === "light" ? "text-ivory" : "text-espresso",
          )}
        >
          A&amp;D
        </span>
        <span
          className={cn(
            "mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.34em]",
            tone === "light" ? "text-ivory/75" : "text-espresso/70",
          )}
        >
          Coffee Co.
        </span>
      </span>
    </span>
  );
}
