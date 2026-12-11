import { Activity, ArrowDownRight, ArrowUpRight, Minus, Sparkles } from "lucide-react";
import type { PeriodTrend } from "@/lib/kpiTrend";

export function KpiTrendBadge({
  trend,
  periodLabel,
}: {
  trend: PeriodTrend;
  periodLabel: string;
}) {
  const Icon =
    trend.direction === "up"
      ? ArrowUpRight
      : trend.direction === "down"
        ? ArrowDownRight
        : trend.direction === "new"
          ? Sparkles
          : trend.direction === "idle"
            ? Activity
            : Minus;

  return (
    <span
      className={`kpi-trend ${trend.direction}`}
      title={`${trend.label} — comparaison avec ${periodLabel}`}
      aria-label={`${trend.label}, par rapport à ${periodLabel}`}
    >
      <Icon aria-hidden="true" />
      <span>{trend.label}</span>
      <small>{periodLabel}</small>
    </span>
  );
}
