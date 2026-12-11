// Charge un monde de démonstration complet et reproductible.
//
// - ADMIN_EMAIL et ADMIN_PASSWORD définissent le compte d'administration local ;
// - le petit socle seed-data.json est enrichi par demo-data.ts ;
// - seed-contract.ts vérifie les relations avant la moindre écriture ;
// - chaque ligne possède un identifiant stable : relancer le seed ne crée pas de doublon.
//
// Les comptes de démonstration partagent volontairement un mot de passe simple.
// Ne jamais exécuter ce script sur une base de production.
import {PrismaClient} from '@prisma/client';
import {hash} from 'bcryptjs';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {buildDemoData} from './demo-data';
import {validateSeedData} from './seed-contract';
import type {SeedDataSource} from './seed-contract';

const db = new PrismaClient();
const date = (value: string) => new Date(value);

async function main() {
 const email = process.env['ADMIN_EMAIL'];
 const password = process.env['ADMIN_PASSWORD'];
 if (!email || !password || password.length < 12) throw new Error('ADMIN_EMAIL et ADMIN_PASSWORD (12 caractères minimum) requis');

 const base = JSON.parse(readFileSync(join(process.cwd(), 'prisma', 'seed-data.json'), 'utf8')) as SeedDataSource;
 const data = buildDemoData(base);
 validateSeedData(data);
 const demoPasswordHash = await hash(data.DEMO_PASSWORD, 12);
 const adminHash = await hash(password, 12);

 await db.$transaction(async tx => {
  for (const category of data.categories) {
   await tx.category.upsert({where: {id: category.id}, create: {id: category.id, name: category.name}, update: {name: category.name}});
  }
  for (const user of data.users) {
   const values = {
    firstName: user.firstName, lastName: user.lastName, email: user.email.toLowerCase(),
    phone: user.phone ?? null, avatar: user.avatar ?? null, role: user.role,
    isActive: user.isActive, passwordHash: demoPasswordHash, createdAt: date(user.createdAt),
   };
   await tx.user.upsert({where: {id: user.id}, create: {id: user.id, ...values}, update: values});
  }
  // Si ADMIN_EMAIL correspond à un compte du jeu, il est réutilisé et reçoit
  // ADMIN_PASSWORD. Sinon un administrateur distinct est créé.
  await tx.user.upsert({
   where: {email: email.toLowerCase()},
   create: {email: email.toLowerCase(), passwordHash: adminHash, role: 'ADMIN', firstName: 'Administrateur', lastName: 'Plateforme'},
   update: {passwordHash: adminHash, role: 'ADMIN', isActive: true},
  });
  for (const company of data.companies) {
   const values = {
    ownerId: company.ownerId, name: company.name, slug: company.slug, description: company.description,
    logo: company.logo ?? null, coverImage: company.coverImage ?? null, email: company.email,
    phone: company.phone, website: company.website ?? null, address: company.address,
    city: company.city, country: company.country, businessSector: company.businessSector,
    status: company.status, isVerified: company.isVerified, region: company.region ?? null,
    hours: company.hours ?? null, reviewNote: company.reviewNote ?? null,
    reviewedAt: company.reviewedAt ? date(company.reviewedAt) : null,
    submittedAt: date(company.submittedAt ?? company.createdAt), createdAt: date(company.createdAt),
   };
   await tx.company.upsert({where: {id: company.id}, create: {id: company.id, ...values}, update: values});
  }
  for (const member of data.companyMembers) {
   await tx.companyMember.upsert({
    where: {companyId_userId: {companyId: member.companyId, userId: member.userId}},
    create: {id: member.id, companyId: member.companyId, userId: member.userId, membershipRole: member.membershipRole},
    update: {membershipRole: member.membershipRole},
   });
  }
  for (const product of data.products) {
   const values = {
    companyId: product.companyId, categoryId: product.categoryId, name: product.name,
    description: product.description, images: product.images, unit: product.unit,
    unitPrice: product.unitPrice, availability: product.availability, status: product.status,
    specs: product.specs ?? null, createdAt: date(product.createdAt),
   };
   await tx.product.upsert({where: {id: product.id}, create: {id: product.id, ...values}, update: values});
  }
  for (const favorite of data.favorites) {
   await tx.favorite.upsert({
    where: {userId_companyId: {userId: favorite.userId, companyId: favorite.companyId}},
    create: {id: favorite.id, userId: favorite.userId, companyId: favorite.companyId, createdAt: date(favorite.createdAt)},
    update: {createdAt: date(favorite.createdAt)},
   });
  }
  for (const record of data.activity) {
   const values = {companyId: record.companyId, date: date(record.date), profileViews: record.profileViews, productViews: record.productViews, messages: record.messages};
   await tx.activity.upsert({
    where: {companyId_date: {companyId: record.companyId, date: date(record.date)}},
    create: {id: record.id, ...values}, update: values,
   });
  }
  for (const conversation of data.conversations) {
   const values = {
    companyId: conversation.companyId, clientId: conversation.clientId, subject: conversation.subject,
    createdAt: date(conversation.createdAt), updatedAt: date(conversation.updatedAt),
   };
   await tx.conversation.upsert({where: {id: conversation.id}, create: {id: conversation.id, ...values}, update: values});
  }
  for (const message of data.messages) {
   const values = {
    conversationId: message.conversationId, senderUserId: message.senderUserId, body: message.body,
    createdAt: date(message.createdAt), readAt: message.readAt ? date(message.readAt) : null,
   };
   await tx.message.upsert({where: {id: message.id}, create: {id: message.id, ...values}, update: values});
  }
  for (const cart of data.carts) {
   await tx.cart.upsert({where: {userId: cart.userId}, create: {id: cart.id, userId: cart.userId}, update: {}});
   for (const item of cart.items) {
    const values = {productId: item.productId, quantity: item.quantity, unitPriceSnapshot: item.unitPriceSnapshot};
    await tx.cartItem.upsert({
     where: {cartId_productId: {cartId: cart.id, productId: item.productId}},
     create: {id: item.id, cartId: cart.id, ...values}, update: values,
    });
   }
  }
  for (const log of data.auditLogs) {
   const values = {actorId: log.actorId, action: log.action, targetId: log.targetId, createdAt: date(log.createdAt)};
   await tx.auditLog.upsert({where: {id: log.id}, create: {id: log.id, ...values}, update: values});
  }
 }, {timeout: 120_000, maxWait: 10_000});

 const itemCount = data.carts.reduce((total, cart) => total + cart.items.length, 0);
 console.log('Seed de démonstration terminé sans doublon.');
 console.table({
  Comptes: data.users.length,
  Entreprises: data.companies.length,
  Catégories: data.categories.length,
  Produits: data.products.length,
  Conversations: data.conversations.length,
  Messages: data.messages.length,
  Favoris: data.favorites.length,
  Paniers: data.carts.length,
  'Lignes de panier': itemCount,
  'Relevés mensuels': data.activity.length,
  "Journaux d'audit": data.auditLogs.length,
 });
 console.log(`Comptes de démonstration : mot de passe commun « ${data.DEMO_PASSWORD} » (administrateur ADMIN_EMAIL excepté).`);
}

main().catch(error => {
 console.error(error);
 process.exitCode = 1;
}).finally(() => db.$disconnect());
