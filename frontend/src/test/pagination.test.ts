import { describe, expect, it } from "vitest";
import { pageWindow, paginate } from "@/hooks/usePagination";

const items = Array.from({ length: 25 }, (_, i) => i + 1);

describe("pagination", () => {
  it("affiche au plus N éléments par page", () => {
    expect(paginate(items, 1, 12).rows).toHaveLength(12);
    expect(paginate(items, 3, 12).rows).toEqual([25]);
  });
  it("calcule le nombre de pages et borne la page courante", () => {
    const r = paginate(items, 99, 12);
    expect(r.totalPages).toBe(3);
    expect(r.currentPage).toBe(3);
    expect(paginate(items, 0, 12).currentPage).toBe(1);
  });
  it("donne la plage affichée", () => {
    const r = paginate(items, 2, 12);
    expect([r.firstItem, r.lastItem]).toEqual([13, 24]);
  });
  it("résume les numéros de page longs", () => {
    expect(pageWindow(6, 12)).toEqual([1, "gap", 5, 6, 7, "gap", 12]);
  });
});
