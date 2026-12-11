// Tri et export CSV des tableaux de gestion, sans dépendance à un écran.

export type TableValue = string | number | boolean | null | undefined;
export type SortDirection = "asc" | "desc";

export interface TableSort<K extends string = string> {
  key: K;
  direction: SortDirection;
}

type Accessors<T, K extends string> = Record<K, (row: T) => TableValue>;

function compareValues(left: TableValue, right: TableValue): number {
  if (left == null && right == null) return 0;
  if (left == null) return 1;
  if (right == null) return -1;
  if (typeof left === "number" && typeof right === "number") return left - right;
  if (typeof left === "boolean" && typeof right === "boolean") return Number(left) - Number(right);
  return String(left).localeCompare(String(right), "fr", {
    numeric: true,
    sensitivity: "base",
  });
}

/** Tri stable : les lignes équivalentes conservent leur ordre d'origine. */
export function sortTableRows<T, K extends string>(
  rows: readonly T[],
  sort: TableSort<K>,
  accessors: Accessors<T, K>,
): T[] {
  const factor = sort.direction === "asc" ? 1 : -1;
  const getValue = accessors[sort.key];
  return rows
    .map((row, index) => ({ row, index }))
    .sort((left, right) => {
      const difference = compareValues(getValue(left.row), getValue(right.row)) * factor;
      return difference || left.index - right.index;
    })
    .map(({ row }) => row);
}

export function nextTableSort<K extends string>(
  current: TableSort<K> | null,
  key: K,
  initialDirection: SortDirection = "asc",
): TableSort<K> {
  if (current?.key !== key) return { key, direction: initialDirection };
  return { key, direction: current.direction === "asc" ? "desc" : "asc" };
}

function csvCell(value: TableValue): string {
  const text = value == null ? "" : String(value);
  return /[;"\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** CSV compatible avec les tableurs francophones (séparateur point-virgule). */
export function createCsv(
  headers: readonly string[],
  rows: readonly (readonly TableValue[])[],
): string {
  return [headers, ...rows].map((row) => row.map(csvCell).join(";")).join("\r\n");
}

export function downloadCsv(
  filename: string,
  headers: readonly string[],
  rows: readonly (readonly TableValue[])[],
): void {
  const blob = new Blob(["\uFEFF", createCsv(headers, rows)], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
