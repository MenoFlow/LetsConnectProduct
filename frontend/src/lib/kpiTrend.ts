// Comparaisons de périodes pour les indicateurs : aucun pourcentage infini ou inventé.

export interface PeriodTrend {
  direction: "up" | "down" | "flat" | "new" | "idle";
  percent: number | null;
  label: string;
}

export function comparePeriods(current: number, previous: number): PeriodTrend {
  if (previous === 0) {
    return current === 0
      ? { direction: "idle", percent: null, label: "Sans activité" }
      : { direction: "new", percent: null, label: "Nouvelle activité" };
  }

  const percent = Math.round(((current - previous) / previous) * 100);
  if (percent > 0) return { direction: "up", percent, label: `+${percent} %` };
  if (percent < 0) return { direction: "down", percent, label: `${percent} %` };
  return { direction: "flat", percent: 0, label: "Stable" };
}

/** Compare les créations des N derniers jours aux N jours immédiatement avant. */
export function creationTrend(
  dates: readonly string[],
  now: Date,
  periodDays = 30,
): PeriodTrend {
  if (!Number.isFinite(periodDays) || periodDays <= 0) {
    throw new Error("La période de comparaison doit être positive.");
  }

  const end = now.getTime();
  const period = periodDays * 24 * 60 * 60 * 1000;
  const currentStart = end - period;
  const previousStart = end - period * 2;
  let current = 0;
  let previous = 0;

  for (const value of dates) {
    const timestamp = new Date(value).getTime();
    if (!Number.isFinite(timestamp)) continue;
    if (timestamp >= currentStart && timestamp <= end) current += 1;
    else if (timestamp >= previousStart && timestamp < currentStart) previous += 1;
  }

  return comparePeriods(current, previous);
}
