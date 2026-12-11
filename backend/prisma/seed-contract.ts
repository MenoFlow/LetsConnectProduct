export type UserRole = 'CLIENT' | 'COMPANY' | 'ADMIN';
export type CompanyStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
export type ProductStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type Availability = 'AVAILABLE' | 'UNAVAILABLE' | 'ON_REQUEST';

export interface SeedUser {
 id: string;
 firstName: string;
 lastName: string;
 email: string;
 phone?: string;
 avatar?: string;
 role: UserRole;
 isActive: boolean;
 createdAt: string;
}

export interface SeedCompany {
 id: string;
 ownerId: string;
 name: string;
 slug: string;
 description: string;
 logo?: string;
 coverImage?: string;
 email: string;
 phone: string;
 website?: string;
 address: string;
 city: string;
 country: string;
 businessSector: string;
 status: CompanyStatus;
 isVerified: boolean;
 createdAt: string;
 region?: string;
 hours?: string;
 reviewNote?: string;
 reviewedAt?: string;
 submittedAt?: string;
}

export interface SeedMember {
 id: string;
 userId: string;
 companyId: string;
 membershipRole: 'OWNER' | 'MANAGER' | 'EDITOR';
}

export interface SeedCategory {id: string; name: string}

export interface SeedProduct {
 id: string;
 companyId: string;
 categoryId: string;
 name: string;
 description: string;
 images: string[];
 unit: string;
 unitPrice: number;
 availability: Availability;
 status: ProductStatus;
 createdAt: string;
 specs?: string;
}

export interface SeedFavorite {id: string; userId: string; companyId: string; createdAt: string}
export interface SeedActivity {id: string; companyId: string; date: string; profileViews: number; productViews: number; messages: number}
export interface SeedConversation {id: string; companyId: string; clientId: string; subject: string; createdAt: string; updatedAt: string}
export interface SeedMessage {id: string; conversationId: string; senderUserId: string; body: string; createdAt: string; readAt?: string}
export interface SeedCartItem {id: string; productId: string; quantity: number; unitPriceSnapshot: number}
export interface SeedCart {id: string; userId: string; items: SeedCartItem[]}
export interface SeedAuditLog {id: string; actorId: string; action: string; targetId: string; createdAt: string}

export interface SeedData {
 DEMO_PASSWORD: string;
 users: SeedUser[];
 companies: SeedCompany[];
 companyMembers: SeedMember[];
 categories: SeedCategory[];
 products: SeedProduct[];
 favorites: SeedFavorite[];
 activity: SeedActivity[];
 conversations: SeedConversation[];
 messages: SeedMessage[];
 carts: SeedCart[];
 auditLogs: SeedAuditLog[];
}

export type SeedDataSource = Omit<SeedData, 'carts' | 'auditLogs'> & Partial<Pick<SeedData, 'carts' | 'auditLogs'>>;

/** Valide toutes les relations avant d'ouvrir la transaction d'écriture. */
export function validateSeedData(data: SeedData): void {
 const errors: string[] = [];
 const check = (condition: boolean, message: string) => {if (!condition) errors.push(message);};
 const unique = <T>(values: T[], key: (value: T) => string, label: string) => {
  const seen = new Set<string>();
  for (const value of values) {
   const id = key(value);
   check(Boolean(id), `${label} : identifiant vide`);
   check(!seen.has(id), `${label} : doublon « ${id} »`);
   seen.add(id);
  }
 };
 const validDate = (value: string) => Number.isFinite(Date.parse(value));

 check(data.DEMO_PASSWORD.length >= 8, 'Le mot de passe de démonstration doit contenir au moins 8 caractères');
 unique(data.users, user => user.id, 'Utilisateurs/id');
 unique(data.users, user => user.email.toLowerCase(), 'Utilisateurs/email');
 unique(data.companies, company => company.id, 'Entreprises/id');
 unique(data.companies, company => company.slug, 'Entreprises/slug');
 unique(data.companyMembers, member => member.id, 'Membres/id');
 unique(data.companyMembers, member => `${member.companyId}/${member.userId}`, 'Membres/entreprise-utilisateur');
 unique(data.categories, category => category.id, 'Catégories/id');
 unique(data.categories, category => category.name.toLocaleLowerCase('fr'), 'Catégories/nom');
 unique(data.products, product => product.id, 'Produits/id');
 unique(data.favorites, favorite => favorite.id, 'Favoris/id');
 unique(data.favorites, favorite => `${favorite.userId}/${favorite.companyId}`, 'Favoris/client-entreprise');
 unique(data.conversations, conversation => conversation.id, 'Conversations/id');
 unique(data.messages, message => message.id, 'Messages/id');
 unique(data.carts, cart => cart.id, 'Paniers/id');
 unique(data.carts, cart => cart.userId, 'Paniers/client');
 unique(data.auditLogs, log => log.id, 'Audit/id');

 const users = new Map(data.users.map(user => [user.id, user]));
 const companies = new Map(data.companies.map(company => [company.id, company]));
 const categories = new Map(data.categories.map(category => [category.id, category]));
 const products = new Map(data.products.map(product => [product.id, product]));
 const conversations = new Map(data.conversations.map(conversation => [conversation.id, conversation]));
 const members = new Set(data.companyMembers.map(member => `${member.companyId}/${member.userId}`));

 for (const user of data.users) {
  check(validDate(user.createdAt), `Utilisateur ${user.id} : date de création invalide`);
  check(user.email === user.email.toLowerCase(), `Utilisateur ${user.id} : email non normalisé`);
 }
 for (const role of ['CLIENT', 'COMPANY', 'ADMIN'] as const) {
  check(data.users.some(user => user.role === role), `Aucun compte avec le rôle ${role}`);
 }
 for (const company of data.companies) {
  const owner = users.get(company.ownerId);
  check(owner?.role === 'COMPANY', `Entreprise ${company.id} : propriétaire entreprise introuvable`);
  check(members.has(`${company.id}/${company.ownerId}`), `Entreprise ${company.id} : adhésion OWNER manquante`);
  check(validDate(company.createdAt), `Entreprise ${company.id} : date de création invalide`);
  check(!company.isVerified || company.status === 'APPROVED', `Entreprise ${company.id} : vérification incompatible avec son statut`);
  if (company.reviewedAt) check(validDate(company.reviewedAt), `Entreprise ${company.id} : date de modération invalide`);
  if (company.submittedAt) check(validDate(company.submittedAt), `Entreprise ${company.id} : date de soumission invalide`);
 }
 for (const status of ['PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED'] as const) {
  check(data.companies.some(company => company.status === status), `Aucune entreprise au statut ${status}`);
 }
 for (const member of data.companyMembers) {
  check(users.get(member.userId)?.role === 'COMPANY', `Membre ${member.id} : compte entreprise requis`);
  check(companies.has(member.companyId), `Membre ${member.id} : entreprise introuvable`);
  if (member.membershipRole === 'OWNER') check(companies.get(member.companyId)?.ownerId === member.userId, `Membre ${member.id} : OWNER différent du propriétaire`);
 }
 for (const product of data.products) {
  const company = companies.get(product.companyId);
  check(Boolean(company), `Produit ${product.id} : entreprise introuvable`);
  check(categories.has(product.categoryId), `Produit ${product.id} : catégorie introuvable`);
  check(Number.isFinite(product.unitPrice) && product.unitPrice > 0, `Produit ${product.id} : prix invalide`);
  check(validDate(product.createdAt), `Produit ${product.id} : date de création invalide`);
  if (company && validDate(product.createdAt)) check(Date.parse(product.createdAt) >= Date.parse(company.createdAt), `Produit ${product.id} : créé avant son entreprise`);
 }
 for (const favorite of data.favorites) {
  check(users.get(favorite.userId)?.role === 'CLIENT', `Favori ${favorite.id} : client introuvable`);
  check(companies.get(favorite.companyId)?.status === 'APPROVED', `Favori ${favorite.id} : entreprise non publiée`);
  check(validDate(favorite.createdAt), `Favori ${favorite.id} : date invalide`);
 }
 for (const conversation of data.conversations) {
  check(users.get(conversation.clientId)?.role === 'CLIENT', `Conversation ${conversation.id} : client introuvable`);
  check(companies.get(conversation.companyId)?.status === 'APPROVED', `Conversation ${conversation.id} : entreprise non publiée`);
  check(validDate(conversation.createdAt) && validDate(conversation.updatedAt), `Conversation ${conversation.id} : dates invalides`);
  check(Date.parse(conversation.updatedAt) >= Date.parse(conversation.createdAt), `Conversation ${conversation.id} : mise à jour avant création`);
  const messages = data.messages.filter(message => message.conversationId === conversation.id).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  check(messages.length > 0, `Conversation ${conversation.id} : aucun message`);
  const latest = messages.at(-1);
  if (latest) check(latest.createdAt === conversation.updatedAt, `Conversation ${conversation.id} : updatedAt ne correspond pas au dernier message`);
 }
 for (const message of data.messages) {
  const conversation = conversations.get(message.conversationId);
  check(Boolean(conversation), `Message ${message.id} : conversation introuvable`);
  if (conversation) {
   check(message.senderUserId === conversation.clientId || members.has(`${conversation.companyId}/${message.senderUserId}`), `Message ${message.id} : expéditeur hors conversation`);
   check(Date.parse(message.createdAt) >= Date.parse(conversation.createdAt), `Message ${message.id} : antérieur à la conversation`);
   check(Date.parse(message.createdAt) <= Date.parse(conversation.updatedAt), `Message ${message.id} : postérieur à la conversation`);
  }
  check(validDate(message.createdAt), `Message ${message.id} : date invalide`);
  check(message.body.trim().length > 0, `Message ${message.id} : contenu vide`);
  if (message.readAt) check(Date.parse(message.readAt) >= Date.parse(message.createdAt), `Message ${message.id} : lecture avant envoi`);
 }
 unique(data.activity, record => record.id, 'Activité/id');
 unique(data.activity, record => `${record.companyId}/${record.date}`, 'Activité/entreprise-date');
 for (const record of data.activity) {
  check(companies.has(record.companyId), `Activité ${record.id} : entreprise introuvable`);
  check(/^\d{4}-\d{2}-01$/.test(record.date) && validDate(record.date), `Activité ${record.id} : date mensuelle invalide`);
  check([record.profileViews, record.productViews, record.messages].every(value => Number.isInteger(value) && value >= 0), `Activité ${record.id} : compteur invalide`);
 }
 for (const cart of data.carts) {
  check(users.get(cart.userId)?.role === 'CLIENT', `Panier ${cart.id} : client introuvable`);
  unique(cart.items, item => item.id, `Panier ${cart.id}/ligne-id`);
  unique(cart.items, item => item.productId, `Panier ${cart.id}/produit`);
  for (const item of cart.items) {
   const product = products.get(item.productId);
   check(Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 100000, `Panier ${cart.id} : quantité invalide`);
   check(Number.isFinite(item.unitPriceSnapshot) && item.unitPriceSnapshot >= 0, `Panier ${cart.id} : prix mémorisé invalide`);
   check(product?.status === 'PUBLISHED', `Panier ${cart.id} : produit non publié`);
   check(product ? companies.get(product.companyId)?.status === 'APPROVED' : false, `Panier ${cart.id} : entreprise non publiée`);
   check(product?.availability !== 'UNAVAILABLE', `Panier ${cart.id} : produit indisponible`);
  }
 }
 for (const log of data.auditLogs) {
  check(users.get(log.actorId)?.role === 'ADMIN', `Audit ${log.id} : acteur administrateur requis`);
  check(Boolean(log.action && log.targetId), `Audit ${log.id} : action ou cible vide`);
  check(validDate(log.createdAt), `Audit ${log.id} : date invalide`);
 }

 if (errors.length) throw new Error(`Seed invalide (${errors.length} erreur(s)) :\n- ${errors.slice(0, 30).join('\n- ')}${errors.length > 30 ? '\n- …' : ''}`);
}
