// Icône associée à une action ou à un statut, déduite de son libellé.
// Un seul dictionnaire garde les mêmes icônes partout dans l'application.
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  Ban,
  Building2,
  CheckCircle2,
  Eye,
  KeyRound,
  LogIn,
  Mail,
  MessageSquare,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Send,
  ShoppingCart,
  Trash2,
  Upload,
  UserPlus,
  X,
  XCircle,
  type LucideIcon,
} from "lucide-react";

const RULES: [RegExp, LucideIcon][] = [
  [/suspen/, Ban],
  [/réactiv|réinitialis/, RotateCcw],
  [/approuv|valider/, CheckCircle2],
  [/rejet/, XCircle],
  [/supprim|retirer|vider/, Trash2],
  [/archiv/, Archive],
  [/renomm|modifier le mot|mot de passe/, KeyRound],
  [/modifier|renommer/, Pencil],
  [/membre|s.inscrire|créer mon compte/, UserPlus],
  [/inscrire mon entreprise|espace entreprise/, Building2],
  [/ajout|nouveau|nouvelle/, Plus],
  [/enregistr/, Save],
  [/envoi|envoy|soumettre/, Send],
  [/publier/, Upload],
  [/lien/, Mail],
  [/contact/, MessageSquare],
  [/annuler|fermer/, X],
  [/panier/, ShoppingCart],
  [/connecter|connexion/, LogIn],
  [/retour/, ArrowLeft],
  [/voir/, Eye],
  [/explorer|trouver|annuaire|recherch/, Search],
  [/ouvrir|mon espace/, ArrowRight],
];

export function iconForLabel(label: string): LucideIcon | null {
  const text = label.toLocaleLowerCase("fr");
  return RULES.find(([re]) => re.test(text))?.[1] ?? null;
}

export function ActionIcon({ label }: { label: string }) {
  const Icon = iconForLabel(label);
  return Icon ? <Icon aria-hidden="true" /> : null;
}
