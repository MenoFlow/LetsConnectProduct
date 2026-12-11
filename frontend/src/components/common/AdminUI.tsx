// Boîte à outils des écrans d'administration : confirmations accessibles,
// menus d'action par ligne, pagination, barre d'outils et indicateurs clés.
// Les cinq écrans partagent ces éléments pour rester cohérents.
import { ActionIcon } from "@/components/common/ActionIcon";
import { useEffect, useRef, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ArrowUpRight,
  Download,
  MoreHorizontal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field } from "@/components/common";
import { Pagination } from "@/components/common/Pagination";
import { KpiTrendBadge } from "@/components/common/KpiTrendBadge";
import { usePagination } from "@/hooks/usePagination";
import { useSearchShortcut } from "@/hooks/useSearchShortcut";
import { pluralize } from "@/lib/format";
import type { PeriodTrend } from "@/lib/kpiTrend";
import { downloadCsv, type TableSort, type TableValue } from "@/lib/table";

/** Confirmation modale : focus rendu à l'élément d'origine à la fermeture. */
export function ConfirmAction({
  open,
  title,
  description,
  busy,
  onClose,
  onConfirm,
  children,
  label = "Confirmer",
  confirmDisabled = false,
}: {
  open: boolean;
  title: string;
  description: string;
  busy: boolean;
  onClose: () => void;
  onConfirm: () => void;
  children?: ReactNode;
  label?: string;
  confirmDisabled?: boolean;
}) {
  const previous = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (open) {
      previous.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
  }, [open]);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value && !busy) onClose();
      }}
    >
      <DialogContent
        className="admin-dialog"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          previous.current?.focus();
        }}
        onEscapeKeyDown={(event) => {
          if (busy) event.preventDefault();
        }}
        onPointerDownOutside={(event) => {
          if (busy) event.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
        <DialogFooter className="gap-2">
          <Button variant="outline" disabled={busy} onClick={onClose}>
            <ActionIcon label={"Annuler"} />
            Annuler
          </Button>
          <Button variant="destructive" disabled={busy || confirmDisabled} onClick={onConfirm}>
            <ActionIcon label={label} />
            {busy ? "Enregistrement…" : label}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Menu d'actions par ligne : les actions secondaires ne surchargent plus la ligne. */
export function RowActions({
  name,
  disabled,
  items,
}: {
  name: string;
  disabled?: boolean;
  items: { label: string; action: () => void; destructive?: boolean }[];
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          disabled={disabled}
          aria-label={`Actions pour ${name}`}
          title={`Actions pour ${name}`}
        >
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {items.map((item) => (
          <DropdownMenuItem
            key={item.label}
            className={item.destructive ? "text-destructive" : undefined}
            onSelect={item.action}
          >
            <ActionIcon label={item.label} />
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Pagination des écrans admin : délègue au module partagé. */
export function useAdminPagination<T>(rows: T[], filter: string) {
  const state = usePagination(rows, { resetKey: filter });
  return { ...state, control: <Pagination state={state} /> };
}

/**
 * Barre d'outils unique d'une liste : recherche, filtres, actions et nombre de
 * résultats au même endroit, au lieu de zones empilées.
 */
export function AdminToolbar({
  search,
  onSearch,
  searchLabel,
  placeholder,
  filters,
  actions,
  total,
  onReset,
  resetLabel = "Réinitialiser",
}: {
  search: string;
  onSearch: (value: string) => void;
  searchLabel: string;
  placeholder: string;
  filters?: ReactNode;
  actions?: ReactNode;
  total: number;
  onReset?: () => void;
  resetLabel?: string;
}) {
  const searchRef = useSearchShortcut<HTMLInputElement>();

  return (
    <section className="admin-toolbar" aria-label="Recherche et filtres">
      <div className="admin-toolbar-fields">
        <Field label={searchLabel}>
          <div className="search-shortcut-field">
            <input
              ref={searchRef}
              type="search"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder={placeholder}
            />
            <kbd aria-hidden="true" title="Raccourci de recherche">
              /
            </kbd>
          </div>
        </Field>
        {filters}
      </div>
      <div className="admin-toolbar-side">
        <p className="admin-toolbar-count" role="status">
          {pluralize(total, "résultat", "résultats")}
        </p>
        <div className="admin-toolbar-actions">
          {actions}
          {onReset && (
            <Button variant="ghost" size="sm" onClick={onReset}>
              <ActionIcon label={resetLabel} />
              {resetLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Indicateur clé : même typographie partout (libellé court, chiffre en
 * tabulaire). Posé dans un lien quand l'indicateur mène à une liste.
 */
export function AdminKpi({
  label,
  value,
  icon: Icon,
  linked = false,
  trend,
  trendPeriod = "30 jours précédents",
}: {
  label: string;
  value: number;
  icon?: LucideIcon;
  linked?: boolean;
  trend?: PeriodTrend;
  trendPeriod?: string;
}) {
  return (
    <>
      {Icon && (
        <div className="admin-metric-top">
          <Icon />
          {linked && <ArrowUpRight />}
        </div>
      )}
      <h3 className="kpi-label">{label}</h3>
      <div className="admin-kpi-value">
        <strong className="admin-number">{value}</strong>
        {trend && <KpiTrendBadge trend={trend} periodLabel={trendPeriod} />}
      </div>
    </>
  );
}

/** En-tête triable avec état annoncé aux technologies d'assistance. */
export function SortableTh<K extends string>({
  label,
  sortKey,
  sort,
  onSort,
  numeric = false,
}: {
  label: string;
  sortKey: K;
  sort: TableSort<K> | null;
  onSort: (sort: TableSort<K>) => void;
  numeric?: boolean;
}) {
  const active = sort?.key === sortKey;
  const direction = active ? sort.direction : "asc";
  const Icon = !active ? ArrowUpDown : direction === "asc" ? ArrowUp : ArrowDown;

  return (
    <th
      scope="col"
      className={numeric ? "numeric-cell" : undefined}
      aria-sort={active ? (direction === "asc" ? "ascending" : "descending") : "none"}
    >
      <button
        type="button"
        className="table-sort-button"
        aria-label={`Trier par ${label}`}
        onClick={() =>
          onSort({
            key: sortKey,
            direction: active && direction === "asc" ? "desc" : "asc",
          })
        }
      >
        <span>{label}</span>
        <Icon aria-hidden="true" />
      </button>
    </th>
  );
}

/** Exporte toutes les lignes filtrées et triées, pas seulement la page visible. */
export function CsvExportButton({
  filename,
  headers,
  rows,
}: {
  filename: string;
  headers: readonly string[];
  rows: readonly (readonly TableValue[])[];
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      onClick={() => {
        downloadCsv(filename, headers, rows);
        toast.success(
          `${rows.length} ligne${rows.length > 1 ? "s" : ""} exportée${rows.length > 1 ? "s" : ""}.`,
        );
      }}
    >
      <Download />
      Exporter CSV
    </Button>
  );
}
