// Éléments d'interface partagés par toutes les pages.
import {
  Archive,
  BadgeCheck,
  Ban,
  CheckCircle2,
  CircleMinus,
  Clock,
  FilePen,
  Globe,
  MessageCircleQuestion,
  PackageCheck,
  PackageX,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { Info, Package } from "lucide-react";
import type { ReactNode } from "react";
import type { CompanyStatus, ProductAvailability, ProductStatus } from "@/types";
import { AVAILABILITY_LABEL, COMPANY_STATUS_LABEL, PRODUCT_STATUS_LABEL } from "@/types";
import { formatPrice } from "@/lib/format";

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — MatérialConnect` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — MatérialConnect` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function EmptyState({
  icon: Icon = Package,
  title,
  description,
  children,
  compact = false,
}: {
  icon?: typeof Package;
  title: string;
  description?: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={`empty-state ${compact ? "compact" : ""}`}>
      <span className="empty-icon">
        <Icon size={30} strokeWidth={1.5} />
      </span>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}

export function SectionHeading({
  title,
  subtitle,
  action,
}: {
  title: ReactNode;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

type Tone = "ok" | "wait" | "out" | "neutral";

const COMPANY_TONE: Record<CompanyStatus, Tone> = {
  APPROVED: "ok",
  PENDING: "wait",
  REJECTED: "out",
  SUSPENDED: "out",
};

const PRODUCT_TONE: Record<ProductStatus, Tone> = {
  PUBLISHED: "ok",
  DRAFT: "wait",
  ARCHIVED: "neutral",
};

const AVAILABILITY_TONE: Record<ProductAvailability, Tone> = {
  AVAILABLE: "ok",
  ON_REQUEST: "wait",
  UNAVAILABLE: "out",
};

const TONE_ICON: Record<Tone, LucideIcon> = {
  ok: CheckCircle2,
  wait: Clock,
  out: XCircle,
  neutral: Archive,
};

/** Badge de statut : couleur + icône, pour ne jamais dépendre de la couleur seule. */
export function StatusBadge({
  tone,
  icon,
  children,
}: {
  tone: Tone;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  const Icon = icon ?? TONE_ICON[tone];
  return (
    <span className={`status-badge status-${tone}`}>
      <Icon aria-hidden="true" className="status-badge-icon" />
      {children}
    </span>
  );
}

/** Oui / Non illustré (vérifiée, public…). */
export function BooleanBadge({
  value,
  yes = "Oui",
  no = "Non",
}: {
  value: boolean;
  yes?: string;
  no?: string;
}) {
  return (
    <StatusBadge tone={value ? "ok" : "neutral"} icon={value ? BadgeCheck : CircleMinus}>
      {value ? yes : no}
    </StatusBadge>
  );
}

const COMPANY_ICON: Record<CompanyStatus, LucideIcon> = {
  APPROVED: BadgeCheck,
  PENDING: Clock,
  REJECTED: XCircle,
  SUSPENDED: Ban,
};
const PRODUCT_ICON: Record<ProductStatus, LucideIcon> = {
  PUBLISHED: Globe,
  DRAFT: FilePen,
  ARCHIVED: Archive,
};
const AVAILABILITY_ICON: Record<ProductAvailability, LucideIcon> = {
  AVAILABLE: PackageCheck,
  ON_REQUEST: MessageCircleQuestion,
  UNAVAILABLE: PackageX,
};

export function CompanyStatusBadge({ status }: { status: CompanyStatus }) {
  return (
    <StatusBadge tone={COMPANY_TONE[status]} icon={COMPANY_ICON[status]}>
      {COMPANY_STATUS_LABEL[status]}
    </StatusBadge>
  );
}

export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  return (
    <StatusBadge tone={PRODUCT_TONE[status]} icon={PRODUCT_ICON[status]}>
      {PRODUCT_STATUS_LABEL[status]}
    </StatusBadge>
  );
}

export function AvailabilityBadge({ availability }: { availability: ProductAvailability }) {
  return (
    <StatusBadge tone={AVAILABILITY_TONE[availability]} icon={AVAILABILITY_ICON[availability]}>
      {AVAILABILITY_LABEL[availability]}
    </StatusBadge>
  );
}

/** Prix unitaire toujours affiché avec son unité de vente. */
export function ProductPrice({ unitPrice, unit }: { unitPrice: number; unit: string }) {
  return (
    <p className="product-price">
      {formatPrice(unitPrice)}
      <small> / {unit}</small>
    </p>
  );
}
