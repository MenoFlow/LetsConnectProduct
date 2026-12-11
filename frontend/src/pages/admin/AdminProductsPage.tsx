// Écran administrateur — Produits : toutes les matières premières référencées.
// Filtres compacts en barre d'outils unique, publication/archivage par menu
// d'action et suppression confirmée en modale.
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AvailabilityBadge, Field, ProductStatusBadge, BooleanBadge } from "@/components/common";
import {
  AdminToolbar,
  ConfirmAction,
  CsvExportButton,
  RowActions,
  SortableTh,
  useAdminPagination,
} from "@/components/common/AdminUI";
import {
  removeProduct,
  upsertProduct,
  useCategories,
  useCompanies,
  useProducts,
} from "@/data/repository";
import { formatPrice } from "@/lib/format";
import { errorMessage } from "@/lib/api";
import { sortTableRows, type TableSort } from "@/lib/table";

type ProductSortKey = "product" | "company" | "category" | "price" | "availability" | "status" | "public";

export function AdminProductsPage() {
  const products = useProducts();
  const companies = useCompanies();
  const categories = useCategories();
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [status, setStatus] = useState("");
  const [availability, setAvailability] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [sort, setSort] = useState<TableSort<ProductSortKey>>({ key: "product", direction: "asc" });

  // Une écriture n'affiche pas d'écran de chargement : elle annonce son résultat.
  const run = (id: string, message: string, action: () => Promise<unknown>) => {
    setBusyId(id);
    void action()
      .then(() => {
        toast.success(message);
        setDeleteId(null);
      })
      .catch((cause) => toast.error(errorMessage(cause)))
      .finally(() => setBusyId(null));
  };

  const companyName = (id: string) =>
    companies.find((company) => company.id === id)?.name ?? "Entreprise introuvable";
  const categoryName = (id: string) =>
    categories.find((category) => category.id === id)?.name ?? "Catégorie introuvable";
  const isPublic = (companyId: string, productStatus: string) =>
    productStatus === "PUBLISHED" && companies.find((company) => company.id === companyId)?.status === "APPROVED";
  const query = search.trim().toLocaleLowerCase("fr");
  const results = products.filter(
    (product) =>
      (!categoryId || product.categoryId === categoryId) &&
      (!companyId || product.companyId === companyId) &&
      (!status || product.status === status) &&
      (!availability || product.availability === availability) &&
      `${product.name} ${product.description}`.toLocaleLowerCase("fr").includes(query),
  );
  const sortedResults = sortTableRows(results, sort, {
    product: (product) => product.name,
    company: (product) => companyName(product.companyId),
    category: (product) => categoryName(product.categoryId),
    price: (product) => product.unitPrice,
    availability: (product) => product.availability,
    status: (product) => product.status,
    public: (product) => isPublic(product.companyId, product.status),
  });
  const productToDelete = products.find((product) => product.id === deleteId);
  const pagination = useAdminPagination(
    sortedResults,
    `${search}|${categoryId}|${companyId}|${status}|${availability}|${sort.key}|${sort.direction}`,
  );

  return (
    <main className="workspace-page">
      <ConfirmAction
        open={Boolean(productToDelete)}
        title="Supprimer ce produit ?"
        description={`Supprimer définitivement « ${productToDelete?.name ?? ""} » ? Cette action est irréversible.`}
        busy={busyId !== null}
        label="Supprimer le produit"
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (productToDelete)
            run(productToDelete.id, `« ${productToDelete.name} » a été supprimé.`, () =>
              removeProduct(productToDelete.id),
            );
        }}
      />

      <AdminToolbar
        search={search}
        onSearch={setSearch}
        searchLabel="Rechercher un produit"
        placeholder="Nom ou description"
        total={results.length}
        onReset={() => {
          setSearch("");
          setCategoryId("");
          setCompanyId("");
          setStatus("");
          setAvailability("");
        }}
        actions={
          <CsvExportButton
            filename="materialconnect-produits.csv"
            headers={["Produit", "Entreprise", "Catégorie", "Prix unitaire (Ar)", "Unité", "Disponibilité", "Statut", "Public"]}
            rows={sortedResults.map((product) => [
              product.name,
              companyName(product.companyId),
              categoryName(product.categoryId),
              product.unitPrice,
              product.unit,
              product.availability,
              product.status,
              isPublic(product.companyId, product.status) ? "Oui" : "Non",
            ])}
          />
        }
        filters={
          <>
            <Field label="Statut">
              <select value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="">Tous</option>
                <option value="DRAFT">Brouillon</option>
                <option value="PUBLISHED">Publié</option>
                <option value="ARCHIVED">Archivé</option>
              </select>
            </Field>
            <Field label="Catégorie">
              <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
                <option value="">Toutes</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Entreprise">
              <select value={companyId} onChange={(event) => setCompanyId(event.target.value)}>
                <option value="">Toutes</option>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Disponibilité">
              <select value={availability} onChange={(event) => setAvailability(event.target.value)}>
                <option value="">Toutes</option>
                <option value="AVAILABLE">Disponible</option>
                <option value="ON_REQUEST">Sur demande</option>
                <option value="UNAVAILABLE">Indisponible</option>
              </select>
            </Field>
          </>
        }
      />

      <div className="admin-table-scroll" tabIndex={0} aria-label="Liste défilante">
        <table className="data-table">
          <thead>
            <tr>
              <SortableTh label="Produit" sortKey="product" sort={sort} onSort={setSort} />
              <SortableTh label="Entreprise" sortKey="company" sort={sort} onSort={setSort} />
              <SortableTh label="Catégorie" sortKey="category" sort={sort} onSort={setSort} />
              <SortableTh label="Prix" sortKey="price" sort={sort} onSort={setSort} numeric />
              <SortableTh label="Disponibilité" sortKey="availability" sort={sort} onSort={setSort} />
              <SortableTh label="Statut" sortKey="status" sort={sort} onSort={setSort} />
              <SortableTh label="Visible publiquement" sortKey="public" sort={sort} onSort={setSort} />
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pagination.rows.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{companyName(product.companyId)}</td>
                <td>{categoryName(product.categoryId)}</td>
                <td className="numeric-cell">
                  {formatPrice(product.unitPrice)} / {product.unit}
                </td>
                <td>
                  <AvailabilityBadge availability={product.availability} />
                </td>
                <td>
                  <ProductStatusBadge status={product.status} />
                </td>
                <td>
                  <BooleanBadge value={isPublic(product.companyId, product.status)} />
                </td>
                <td>
                  <div className="table-actions">
                    <RowActions
                      name={product.name}
                      disabled={busyId !== null}
                      items={[
                        {
                          label: product.status === "PUBLISHED" ? "Dépublier en brouillon" : "Publier",
                          action: () =>
                            run(
                              product.id,
                              product.status === "PUBLISHED"
                                ? `« ${product.name} » est revenu en brouillon.`
                                : `« ${product.name} » est publié.`,
                              () =>
                                upsertProduct({
                                  ...product,
                                  status: product.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED",
                                }),
                            ),
                        },
                        ...(product.status !== "ARCHIVED"
                          ? [
                              {
                                label: "Archiver",
                                action: () =>
                                  run(product.id, `« ${product.name} » est archivé.`, () =>
                                    upsertProduct({ ...product, status: "ARCHIVED" as const }),
                                  ),
                              },
                            ]
                          : []),
                        {
                          label: "Supprimer",
                          destructive: true,
                          action: () => setDeleteId(product.id),
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr>
                <td className="empty-table" colSpan={8}>
                  Aucun produit ne correspond aux filtres.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pagination.control}
    </main>
  );
}
