import { describe, expect, it } from "vitest";
import { createCsv, nextTableSort, sortTableRows } from "@/lib/table";

describe("tableaux de gestion", () => {
  it("trie les prix numériquement et conserve l’ordre des lignes égales", () => {
    const rows = [
      { id: "a", price: 100 },
      { id: "b", price: 20 },
      { id: "c", price: 100 },
    ];

    expect(
      sortTableRows(rows, { key: "price", direction: "asc" }, { price: (row) => row.price }).map(
        (row) => row.id,
      ),
    ).toEqual(["b", "a", "c"]);
  });

  it("inverse la direction quand la colonne active est cliquée à nouveau", () => {
    expect(nextTableSort({ key: "name", direction: "asc" }, "name")).toEqual({
      key: "name",
      direction: "desc",
    });
    expect(nextTableSort({ key: "name", direction: "desc" }, "price")).toEqual({
      key: "price",
      direction: "asc",
    });
  });

  it("échappe les cellules CSV et exporte toutes les lignes fournies", () => {
    expect(
      createCsv(
        ["Produit", "Prix"],
        [
          ["Ciment; 50 kg", 25000],
          ['Sable "premium"', 12000],
        ],
      ),
    ).toBe('Produit;Prix\r\n"Ciment; 50 kg";25000\r\n"Sable ""premium""";12000');
  });
});
