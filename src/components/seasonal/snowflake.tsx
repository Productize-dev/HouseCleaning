import { cn } from "@/lib/utils";

type SnowflakeProps = {
  className?: string;
  variant?: "crystal" | "star" | "simple";
  tone?: "frost" | "brand" | "primary" | "fresh";
};

const toneClass = {
  frost: "text-frost",
  brand: "text-brand",
  primary: "text-primary",
  fresh: "text-fresh",
} as const;

/** Decorative Christmas snowflake — always aria-hidden when used as accent */
export function Snowflake({
  className,
  variant = "crystal",
  tone = "frost",
}: SnowflakeProps) {
  const shared = cn("shrink-0", toneClass[tone], className);

  if (variant === "simple") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={shared}
        aria-hidden
      >
        <path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11" />
        <path d="M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2" />
        <path d="M7.2 8.2l-2.5.2M7.2 8.2l.2-2.5M16.8 8.2l2.5.2M16.8 8.2l-.2-2.5" />
        <path d="M7.2 15.8l-2.5-.2M7.2 15.8l.2 2.5M16.8 15.8l2.5-.2M16.8 15.8l-.2 2.5" />
      </svg>
    );
  }

  if (variant === "star") {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={shared}
        aria-hidden
      >
        <path d="M16 2v28M4 10l24 12M28 10L4 22" />
        <path d="M16 8l-2.2-3.2M16 8l2.2-3.2M16 24l-2.2 3.2M16 24l2.2 3.2" />
        <path d="M9.5 12.2 6 10.8M9.5 12.2l-1.2-3.5M22.5 12.2 26 10.8M22.5 12.2l1.2-3.5" />
        <path d="M9.5 19.8 6 21.2M9.5 19.8l-1.2 3.5M22.5 19.8 26 21.2M22.5 19.8l1.2 3.5" />
        <circle cx="16" cy="16" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  /* crystal */
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={shared}
      aria-hidden
    >
      <path d="M20 3v34M6 12l28 16M34 12 6 28" />
      <path d="M20 10l-3.5-4M20 10l3.5-4M20 30l-3.5 4M20 30l3.5 4" />
      <path d="M12.5 14.5 8 13M12.5 14.5l-1.2-4.2M27.5 14.5 32 13M27.5 14.5l1.2-4.2" />
      <path d="M12.5 25.5 8 27M12.5 25.5l-1.2 4.2M27.5 25.5 32 27M27.5 25.5l1.2 4.2" />
      <path d="M20 16l-3 1.8M20 16l3 1.8M20 24l-3-1.8M20 24l3-1.8" />
      <circle cx="20" cy="20" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

type SnowflakeClusterProps = {
  className?: string;
};

/** Sparse corner flourish for hero / CTA */
export function SnowflakeCluster({ className }: SnowflakeClusterProps) {
  return (
    <div
      className={cn("pointer-events-none relative select-none", className)}
      aria-hidden
    >
      <Snowflake
        variant="crystal"
        tone="frost"
        className="absolute size-14 opacity-[0.22] animate-snow-drift sm:size-20"
      />
      <Snowflake
        variant="star"
        tone="brand"
        className="absolute left-10 top-6 size-10 rotate-[-25deg] opacity-[0.16] animate-snow-drift-delayed sm:left-14 sm:size-14"
      />
      <Snowflake
        variant="simple"
        tone="primary"
        className="absolute left-4 top-16 size-8 rotate-[20deg] opacity-[0.14] sm:top-20 sm:size-10"
      />
    </div>
  );
}
