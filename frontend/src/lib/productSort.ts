import type { Product } from "@/types";

export type ProductSort = "recent" | "price-asc" | "price-desc" | "name";

/** Sort a copy, before pagination; never mutate the repository cache. */
export function sortProducts(products: Product[], sort: ProductSort): Product[] {
  return [...products].sort((a, b) => {
    const difference =
      sort === "price-asc"
        ? a.unitPrice - b.unitPrice
        : sort === "price-desc"
          ? b.unitPrice - a.unitPrice
          : sort === "name"
            ? a.name.localeCompare(b.name, "fr")
            : b.createdAt.localeCompare(a.createdAt);
    return difference || a.id.localeCompare(b.id);
  });
}
