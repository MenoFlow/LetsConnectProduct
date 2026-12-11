// Écran administrateur — Entreprises : validation, rejet, suspension, réactivation.
// Barre d'outils unique, motif de décision visible et confirmation modale pour
// toute action défavorable.
import { ActionIcon } from "@/components/common/ActionIcon";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CompanyStatusBadge, Field, BooleanBadge } from "@/components/common";
import {
  AdminToolbar,
  CsvExportButton,
  RowActions,
  SortableTh,
  useAdminPagination,
} from "@/components/common/AdminUI";
import { useCompanyDecision } from "@/components/common/CompanyDecision";
import { getUser, useCompanies, useProducts, useUsers } from "@/data/repository";
import { formatDate } from "@/lib/format";
import { sortTableRows, type TableSort } from "@/lib/table";
import type { CompanyStatus } from "@/types";

const statuses: { value: CompanyStatus; label: string }[] = [
  { value: "PENDING", label: "En attente" },
  { value: "APPROVED", label: "Approuvées" },
  { value: "REJECTED", label: "Rejetées" },
  { value: "SUSPENDED", label: "Suspendues" },
];

type CompanySortKey = "name" | "sector" | "owner" | "status" | "verified" | "products" | "createdAt";

export function AdminCompaniesPage() {
  const companies = useCompanies();
  const products = useProducts();
  // Maintient également les noms des propriétaires à jour.
  const users = useUsers();
  const { decide, askReason, dialog, busy } = useCompanyDecision();
  const [search, setSearch] = useState(
    () => new URLSearchParams(window.location.search).get("company") ?? "",
  );
  const [status, setStatus] = useState(
    () => new URLSearchParams(window.location.search).get("status") ?? "",
  );
  const [sort, setSort] = useState<TableSort<CompanySortKey>>({
    key: "createdAt",
    direction: "desc",
  });

  const ownerName = (ownerId: string) => {
    const owner = users.find((user) => user.id === ownerId) ?? getUser(ownerId);
    return owner ? `${owner.firstName} ${owner.lastName}` : "Propriétaire introuvable";
  };
  const productCount = (companyId: string) =>
    products.filter((product) => product.companyId === companyId).length;
  const query = search.trim().toLocaleLowerCase("fr");
  const pending = companies.filter((company) => company.status === "PENDING");
  const results = companies.filter(
    (company) =>
      (!status || company.status === status) &&
      `${company.name} ${company.city} ${company.businessSector}`
        .toLocaleLowerCase("fr")
        .includes(query),
  );
  const sortedResults = sortTableRows(results, sort, {
    name: (company) => company.name,
    sector: (company) => company.businessSector,
    owner: (company) => ownerName(company.ownerId),
    status: (company) => company.status,
    verified: (company) => company.isVerified,
    products: (company) => productCount(company.id),
    createdAt: (company) => company.createdAt,
  });
  const pagination = useAdminPagination(
    sortedResults,
    `${search}|${status}|${sort.key}|${sort.direction}`,
  );

  return (
    <main className="workspace-page">
      {dialog}

      <AdminToolbar
        search={search}
        onSearch={setSearch}
        searchLabel="Rechercher une entreprise"
        placeholder="Nom, ville ou secteur"
        total={results.length}
        onReset={() => {
          setSearch("");
          setStatus("");
        }}
        actions={
          <>
            <Button
              size="sm"
              variant={status === "PENDING" ? "default" : "outline"}
              onClick={() => setStatus(status === "PENDING" ? "" : "PENDING")}
            >
              En attente · {pending.length}
            </Button>
            <CsvExportButton
              filename="materialconnect-entreprises.csv"
              headers={["Entreprise", "Ville", "Secteur", "Propriétaire", "Statut", "Vérifiée", "Produits", "Inscription"]}
              rows={sortedResults.map((company) => [
                company.name,
                company.city,
                company.businessSector,
                ownerName(company.ownerId),
                company.status,
                company.isVerified ? "Oui" : "Non",
                productCount(company.id),
                company.createdAt,
              ])}
            />
          </>
        }
        filters={
          <Field label="Statut">
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">Tous</option>
              {statuses.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
        }
      />

      <div className="admin-table-scroll" tabIndex={0} aria-label="Liste défilante">
        <table className="data-table">
          <thead>
            <tr>
              <SortableTh label="Entreprise" sortKey="name" sort={sort} onSort={setSort} />
              <SortableTh label="Secteur" sortKey="sector" sort={sort} onSort={setSort} />
              <SortableTh label="Propriétaire" sortKey="owner" sort={sort} onSort={setSort} />
              <SortableTh label="Statut" sortKey="status" sort={sort} onSort={setSort} />
              <SortableTh label="Vérifiée" sortKey="verified" sort={sort} onSort={setSort} />
              <SortableTh label="Produits" sortKey="products" sort={sort} onSort={setSort} numeric />
              <SortableTh label="Inscription" sortKey="createdAt" sort={sort} onSort={setSort} />
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pagination.rows.map((company) => (
              <tr key={company.id}>
                <td>
                  <strong>{company.name}</strong>
                  <p className="text-muted-foreground">{company.city}</p>
                  {company.reviewNote && <p className="form-help">Motif : {company.reviewNote}</p>}
                </td>
                <td>{company.businessSector}</td>
                <td>{ownerName(company.ownerId)}</td>
                <td>
                  <CompanyStatusBadge status={company.status} />
                </td>
                <td>
                  <BooleanBadge value={company.isVerified} yes="Vérifiée" no="Non vérifiée" />
                </td>
                <td className="numeric-cell">{productCount(company.id)}</td>
                <td>{formatDate(company.createdAt)}</td>
                <td>
                  <div className="table-actions">
                    {(company.status === "PENDING" || company.status === "REJECTED") && (
                      <Button
                        size="sm"
                        disabled={busy}
                        onClick={() => void decide(company, "APPROVED")}
                      >
                        <ActionIcon label={"Valider"} />
                        Valider
                      </Button>
                    )}
                    {(company.status === "PENDING" || company.status === "APPROVED") && (
                      <RowActions
                        name={company.name}
                        disabled={busy}
                        items={[
                          {
                            label: company.status === "PENDING" ? "Rejeter" : "Suspendre",
                            destructive: true,
                            action: () =>
                              askReason(
                                company,
                                company.status === "PENDING" ? "REJECTED" : "SUSPENDED",
                              ),
                          },
                        ]}
                      />
                    )}
                    {company.status === "SUSPENDED" && (
                      <Button
                        size="sm"
                        disabled={busy}
                        onClick={() => void decide(company, "APPROVED")}
                      >
                        <ActionIcon label={"Réactiver"} />
                        Réactiver
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr>
                <td className="empty-table" colSpan={8}>
                  Aucune entreprise ne correspond aux filtres.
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
