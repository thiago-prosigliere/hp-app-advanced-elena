import { cn } from "@lib/utils";
import { BattleStat, BattleStats, STAT_ORDER } from "@lib/battle/stats";

const STAT_LABELS: Record<BattleStat, { label: string; icon: string }> = {
  magicalPower: { label: "Magical Power", icon: "🔮" },
  courage: { label: "Courage", icon: "⚔️" },
  wisdom: { label: "Wisdom", icon: "📚" },
  cunning: { label: "Cunning", icon: "🐍" },
  loyalty: { label: "Loyalty", icon: "🛡️" },
};

type StatComparisonProps = {
  leftStats: BattleStats;
  rightStats: BattleStats;
  decidingStat: BattleStat | null;
};

type StatBarProps = {
  value: number;
  side: "left" | "right";
  isHigher: boolean;
};

const StatBar = ({ value, side, isHigher }: StatBarProps) => (
  <div
    className={cn(
      "flex items-center gap-2",
      side === "left" ? "flex-row-reverse" : "flex-row"
    )}
  >
    <span
      className={cn(
        "min-w-8 text-sm tabular-nums",
        side === "left" ? "text-right" : "text-left",
        isHigher ? "font-semibold text-amber-100" : "text-amber-200/70"
      )}
    >
      {value}
    </span>
    <div className="h-2.5 w-24 overflow-hidden rounded-full bg-amber-950/30">
      <div
        className={cn(
          "h-full rounded-full transition-all duration-700",
          isHigher ? "bg-amber-400" : "bg-amber-200/30",
          side === "left" ? "ml-auto" : ""
        )}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export const StatComparison = ({
  leftStats,
  rightStats,
  decidingStat,
}: StatComparisonProps) => (
  <div className="flex flex-col gap-3">
    {STAT_ORDER.map((stat) => {
      const leftValue = leftStats[stat];
      const rightValue = rightStats[stat];
      const leftWins = leftValue > rightValue;
      const rightWins = rightValue > leftValue;
      const { label, icon } = STAT_LABELS[stat];

      return (
        <div
          key={stat}
          className={cn(
            "flex items-center gap-4 rounded-lg px-3 py-1.5",
            decidingStat === stat && "bg-amber-900/20 ring-1 ring-amber-400/30"
          )}
        >
          <StatBar value={leftValue} side="left" isHigher={leftWins} />
          <div className="flex min-w-28 flex-col items-center">
            <span className="text-base" aria-hidden>
              {icon}
            </span>
            <span className="text-xs tracking-wide text-amber-200">
              {label}
            </span>
          </div>
          <StatBar value={rightValue} side="right" isHigher={rightWins} />
        </div>
      );
    })}
  </div>
);
