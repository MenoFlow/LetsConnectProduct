import { useState } from "react";

export const DEFAULT_PAGE_SIZE = 12;

export interface PaginationState<T> {
  rows: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  firstItem: number;
  lastItem: number;
  hasPrevious: boolean;
  hasNext: boolean;
  setPage: (page: number) => void;
  previous: () => void;
  next: () => void;
}

/** Calcul pur, testable sans React. */
export function paginate<T>(items: T[], page: number, pageSize = DEFAULT_PAGE_SIZE) {
  const size = Math.max(1, Math.floor(pageSize));
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  const currentPage = Math.min(Math.max(1, Math.floor(page) || 1), totalPages);
  const start = (currentPage - 1) * size;
  return {
    rows: items.slice(start, start + size),
    currentPage,
    totalPages,
    totalItems: items.length,
    pageSize: size,
    firstItem: items.length ? start + 1 : 0,
    lastItem: Math.min(start + size, items.length),
  };
}

/**
 * Pagination réutilisable de toute liste. `resetKey` (recherche, filtres)
 * ramène à la page 1 dès qu'il change.
 */
export function usePagination<T>(
  items: T[],
  { pageSize = DEFAULT_PAGE_SIZE, resetKey = "" }: { pageSize?: number; resetKey?: string } = {},
): PaginationState<T> {
  const [page, setPage] = useState(1);
  const [key, setKey] = useState(resetKey);
  if (key !== resetKey) {
    setKey(resetKey);
    setPage(1);
  }
  const result = paginate(items, page, pageSize);
  return {
    ...result,
    hasPrevious: result.currentPage > 1,
    hasNext: result.currentPage < result.totalPages,
    setPage: (p) => setPage(Math.min(Math.max(1, p), result.totalPages)),
    previous: () => setPage(Math.max(1, result.currentPage - 1)),
    next: () => setPage(Math.min(result.totalPages, result.currentPage + 1)),
  };
}

/** Numéros affichés : 1 … 4 5 6 … 12 */
export function pageWindow(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i && p - (sorted[i - 1] ?? p) > 1) out.push("gap");
    out.push(p);
  });
  return out;
}
