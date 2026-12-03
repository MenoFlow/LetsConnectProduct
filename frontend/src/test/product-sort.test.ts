import { describe, expect, it } from "vitest";
import { sortProducts } from "@/lib/productSort";
import { publishedProduct } from "./fixtures";

const products = [
  {
    ...publishedProduct,
    id: "a",
    name: "Zinc",
    unitPrice: 300,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    ...publishedProduct,
    id: "b",
    name: "Aluminium",
    unitPrice: 100,
    createdAt: "2026-03-01T00:00:00.000Z",
  },
  {
    ...publishedProduct,
    id: "c",
    name: "Cuivre",
    unitPrice: 200,
    createdAt: "2026-02-01T00:00:00.000Z",
  },
];
describe("Tri du catalogue avant pagination", () => {
  it("classe les prix croissants sans modifier les données sources", () => {
    expect(sortProducts(products, "price-asc").map((p) => p.unitPrice)).toEqual([100, 200, 300]);
    expect(products.map((p) => p.id)).toEqual(["a", "b", "c"]);
  });
  it("classe les prix décroissants", () => {
    expect(sortProducts(products, "price-desc").map((p) => p.unitPrice)).toEqual([300, 200, 100]);
  });
  it("affiche les plus récents en premier", () => {
    expect(sortProducts(products, "recent").map((p) => p.id)).toEqual(["b", "c", "a"]);
  });
  it("classe les noms alphabétiquement", () => {
    expect(sortProducts(products, "name").map((p) => p.name)).toEqual([
      "Aluminium",
      "Cuivre",
      "Zinc",
    ]);
  });
});
