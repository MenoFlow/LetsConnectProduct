import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageWindow, type PaginationState } from "@/hooks/usePagination";

/** Contrôle unique de pagination : Précédent, numéros de page, Suivant. */
export function Pagination<T>({
  state,
  label = "résultats",
}: {
  state: PaginationState<T>;
  label?: string;
}) {
  if (state.totalItems === 0) return null;
  return (
    <nav className="app-pagination" aria-label="Pagination">
      <p className="app-pagination-summary" aria-live="polite">
        {state.firstItem}–{state.lastItem} sur {state.totalItems} {label} · Page{" "}
        <strong>{state.currentPage}</strong> / {state.totalPages}
      </p>
      {state.totalPages > 1 ? (
        <div className="app-pagination-controls">
          <Button
            variant="outline"
            size="sm"
            disabled={!state.hasPrevious}
            onClick={state.previous}
          >
            <ChevronLeft /> Précédent
          </Button>
          <ol className="app-pagination-pages">
            {pageWindow(state.currentPage, state.totalPages).map((p, i) =>
              p === "gap" ? (
                <li key={`gap-${i}`} aria-hidden="true" className="app-pagination-gap">
                  …
                </li>
              ) : (
                <li key={p}>
                  <Button
                    size="sm"
                    variant={p === state.currentPage ? "default" : "ghost"}
                    aria-label={`Page ${p}`}
                    aria-current={p === state.currentPage ? "page" : undefined}
                    onClick={() => state.setPage(p)}
                  >
                    {p}
                  </Button>
                </li>
              ),
            )}
          </ol>
          <Button variant="outline" size="sm" disabled={!state.hasNext} onClick={state.next}>
            Suivant <ChevronRight />
          </Button>
        </div>
      ) : null}
    </nav>
  );
}
