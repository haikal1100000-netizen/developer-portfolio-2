import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type AccentVariant = "indigo" | "cyan" | "violet" | "amber" | "rose";

const variantStyles: Record<
  AccentVariant,
  {
    bg: string;
    orbA: string;
    orbB: string;
    pedestal: string;
  }
> = {
  indigo: {
    bg: "from-indigo-500/20 via-blue-500/15 to-violet-500/25",
    orbA: "from-blue-400 to-indigo-600",
    orbB: "from-cyan-300 to-blue-500",
    pedestal: "from-indigo-500 to-blue-600 shadow-indigo-500/35",
  },
  cyan: {
    bg: "from-cyan-400/20 via-sky-500/15 to-teal-500/25",
    orbA: "from-cyan-300 to-sky-600",
    orbB: "from-teal-300 to-emerald-500",
    pedestal: "from-cyan-500 to-blue-600 shadow-cyan-500/35",
  },
  violet: {
    bg: "from-violet-500/20 via-purple-500/15 to-fuchsia-500/25",
    orbA: "from-fuchsia-400 to-purple-600",
    orbB: "from-indigo-300 to-violet-500",
    pedestal: "from-violet-500 to-fuchsia-600 shadow-violet-500/35",
  },
  amber: {
    bg: "from-amber-400/20 via-orange-500/15 to-rose-500/20",
    orbA: "from-amber-300 to-orange-500",
    orbB: "from-yellow-200 to-amber-500",
    pedestal: "from-amber-500 to-orange-600 shadow-amber-500/35",
  },
  rose: {
    bg: "from-rose-500/20 via-pink-500/15 to-purple-500/25",
    orbA: "from-pink-400 to-rose-600",
    orbB: "from-purple-300 to-pink-500",
    pedestal: "from-rose-500 to-pink-600 shadow-rose-500/35",
  },
};

type Service3DIllustrationProps = {
  icon: LucideIcon;
  variant: AccentVariant;
  badgeText: string;
};

/**
 * Tactile 3D-layered visual header stage for service/capability cards.
 */
export default function Service3DIllustration({
  icon: Icon,
  variant,
  badgeText,
}: Service3DIllustrationProps) {
  const palette = variantStyles[variant];

  return (
    <div
      className={cn(
        "group/stage relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br",
        palette.bg,
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Perspective grid floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(to_right,hsl(var(--primary)/0.16)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.16)_1px,transparent_1px)] [background-size:22px_22px]"
      />

      {/* Floating 3D glossy orbs */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute -left-3 top-5 h-14 w-14 rounded-full bg-gradient-to-br opacity-85 shadow-lg transition-transform duration-500 group-hover/stage:translate-x-2 group-hover/stage:-translate-y-1",
          palette.orbA,
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute bottom-4 right-5 h-10 w-10 rounded-full bg-gradient-to-br opacity-80 shadow-md transition-transform duration-500 group-hover/stage:-translate-x-2 group-hover/stage:translate-y-1",
          palette.orbB,
        )}
      />

      {/* Tilted decorative mini-cards */}
      <div
        aria-hidden="true"
        className="absolute right-6 top-5 h-10 w-16 -rotate-12 rounded-xl border border-white/35 bg-white/25 backdrop-blur-md transition-transform duration-500 group-hover/stage:rotate-0"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-5 left-6 h-8 w-14 rotate-12 rounded-xl border border-white/35 bg-white/20 backdrop-blur-md transition-transform duration-500 group-hover/stage:rotate-0"
      />

      {/* Central 3D floating icon pedestal */}
      <div
        className={cn(
          "relative z-10 grid h-20 w-20 place-items-center rounded-3xl border border-white/45 bg-gradient-to-br text-white shadow-xl transition-transform duration-500 group-hover/stage:-translate-y-1.5 group-hover/stage:scale-105",
          palette.pedestal,
        )}
        style={{ transform: "translateZ(26px)" }}
      >
        <Icon className="h-9 w-9 drop-shadow" strokeWidth={1.9} />
      </div>

      {/* Category pill */}
      <span className="absolute left-3 top-3 rounded-full border border-white/35 bg-background/75 px-2.5 py-0.5 text-[11px] font-medium text-foreground backdrop-blur-md">
        {badgeText}
      </span>
    </div>
  );
}
