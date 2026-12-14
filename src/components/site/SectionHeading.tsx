import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  children,
  tone = "dark",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className={cn("eyebrow", tone === "dark" ? "text-caramel-deep" : "text-caramel")}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl",
          tone === "dark" ? "text-espresso" : "text-ivory",
        )}
      >
        {title}
      </h2>
      {children ? (
        <p
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-muted-foreground" : "text-ivory/80",
          )}
        >
          {children}
        </p>
      ) : null}
    </div>
  );
}
