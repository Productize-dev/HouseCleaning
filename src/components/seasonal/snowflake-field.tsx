import { Snowflake } from "@/components/seasonal/snowflake";
import { cn } from "@/lib/utils";

type SnowflakeSpec = {
  variant: "crystal" | "star" | "simple";
  tone: "frost" | "brand" | "primary" | "fresh";
  className: string;
};

const HERO_SNOWFLAKES: SnowflakeSpec[] = [
  {
    variant: "crystal",
    tone: "brand",
    className:
      "absolute left-[2%] top-[8%] size-16 rotate-[-18deg] opacity-[0.22] animate-snow-drift sm:size-24",
  },
  {
    variant: "star",
    tone: "frost",
    className:
      "absolute left-[12%] top-[22%] size-10 rotate-[28deg] opacity-[0.2] animate-snow-drift-delayed sm:size-14",
  },
  {
    variant: "simple",
    tone: "brand",
    className:
      "absolute left-[6%] top-[48%] size-8 rotate-[-8deg] opacity-[0.18] sm:size-11",
  },
  {
    variant: "crystal",
    tone: "frost",
    className:
      "absolute left-[18%] bottom-[18%] size-12 rotate-[12deg] opacity-[0.22] animate-snow-drift sm:size-16",
  },
  {
    variant: "star",
    tone: "brand",
    className:
      "absolute left-[28%] top-[6%] size-9 rotate-[40deg] opacity-[0.16] hidden sm:block",
  },
  {
    variant: "crystal",
    tone: "brand",
    className:
      "absolute right-[4%] top-[10%] size-20 rotate-[16deg] opacity-[0.22] animate-snow-drift-delayed sm:size-28",
  },
  {
    variant: "star",
    tone: "frost",
    className:
      "absolute right-[14%] top-[28%] size-12 rotate-[-22deg] opacity-[0.2] sm:size-16",
  },
  {
    variant: "simple",
    tone: "frost",
    className:
      "absolute right-[8%] top-[46%] size-9 rotate-[32deg] opacity-[0.18] animate-snow-drift sm:size-12",
  },
  {
    variant: "crystal",
    tone: "brand",
    className:
      "absolute right-[18%] bottom-[22%] size-14 rotate-[-14deg] opacity-[0.22] animate-snow-drift-delayed sm:size-20",
  },
  {
    variant: "star",
    tone: "primary",
    className:
      "absolute right-[30%] top-[12%] size-10 rotate-[8deg] opacity-[0.14] hidden lg:block",
  },
  {
    variant: "crystal",
    tone: "frost",
    className:
      "absolute left-[42%] top-[4%] size-11 rotate-[-30deg] opacity-[0.16] hidden md:block animate-snow-drift",
  },
  {
    variant: "simple",
    tone: "brand",
    className:
      "absolute left-[48%] bottom-[8%] size-10 rotate-[18deg] opacity-[0.17] hidden lg:block",
  },
  {
    variant: "star",
    tone: "frost",
    className:
      "absolute left-[36%] top-[55%] size-8 rotate-[-40deg] opacity-[0.14] hidden xl:block",
  },
  {
    variant: "crystal",
    tone: "brand",
    className:
      "absolute right-[40%] bottom-[12%] size-12 rotate-[24deg] opacity-[0.16] hidden lg:block animate-snow-drift",
  },
];

const BAND_SNOWFLAKES: SnowflakeSpec[] = [
  {
    variant: "crystal",
    tone: "frost",
    className:
      "absolute -left-2 top-2 size-12 rotate-[-20deg] opacity-40 sm:size-16",
  },
  {
    variant: "star",
    tone: "brand",
    className:
      "absolute left-[18%] -top-1 size-9 rotate-[25deg] opacity-30 sm:size-12",
  },
  {
    variant: "simple",
    tone: "frost",
    className:
      "absolute right-[22%] top-3 size-8 rotate-[-12deg] opacity-28 sm:size-10",
  },
  {
    variant: "crystal",
    tone: "brand",
    className:
      "absolute -right-1 bottom-2 size-11 rotate-[22deg] opacity-35 sm:size-14",
  },
  {
    variant: "star",
    tone: "frost",
    className:
      "absolute right-[8%] -bottom-1 size-9 rotate-[-28deg] opacity-25",
  },
];

type SnowflakeFieldProps = {
  className?: string;
  density?: "hero" | "band";
};

/** Full-bleed decorative snowflake scatter — aria-hidden, no layout impact */
export function SnowflakeField({
  className,
  density = "hero",
}: SnowflakeFieldProps) {
  const flakes = density === "hero" ? HERO_SNOWFLAKES : BAND_SNOWFLAKES;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className
      )}
      aria-hidden
    >
      {flakes.map((flake, i) => (
        <Snowflake
          key={`${flake.variant}-${i}`}
          variant={flake.variant}
          tone={flake.tone}
          className={flake.className}
        />
      ))}
    </div>
  );
}
