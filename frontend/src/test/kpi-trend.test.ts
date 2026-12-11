import { describe, expect, it } from "vitest";
import { comparePeriods, creationTrend } from "@/lib/kpiTrend";

describe("tendances des indicateurs", () => {
  it("compare 15 créations récentes à 10 sur la période précédente", () => {
    expect(comparePeriods(15, 10)).toEqual({ direction: "up", percent: 50, label: "+50 %" });
    expect(comparePeriods(5, 10)).toEqual({ direction: "down", percent: -50, label: "-50 %" });
    expect(comparePeriods(10, 10)).toEqual({ direction: "flat", percent: 0, label: "Stable" });
  });

  it("n’invente pas de pourcentage quand la période précédente est vide", () => {
    expect(comparePeriods(3, 0)).toEqual({
      direction: "new",
      percent: null,
      label: "Nouvelle activité",
    });
    expect(comparePeriods(0, 0)).toEqual({
      direction: "idle",
      percent: null,
      label: "Sans activité",
    });
  });

  it("compare deux fenêtres de 30 jours sans compter deux fois la frontière", () => {
    const now = new Date("2026-12-06T12:00:00.000Z");
    const dates = [
      "2026-12-06T12:00:00.000Z",
      "2026-11-06T12:00:00.000Z",
      "2026-11-06T11:59:59.999Z",
      "2026-10-07T11:59:59.999Z",
    ];

    expect(creationTrend(dates, now)).toEqual({ direction: "up", percent: 100, label: "+100 %" });
  });
});
