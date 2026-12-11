import type {CompanyStatus, SeedCompany, SeedData, SeedDataSource, SeedProduct, SeedUser} from './seed-contract';

type ProductDraft = readonly [
 id: string,
 name: string,
 categoryId: string,
 unit: string,
 unitPrice: number,
 specs: string,
];

interface CompanyDraft {
 id: string;
 name: string;
 ownerFirstName: string;
 ownerLastName: string;
 ownerEmail: string;
 description: string;
 address: string;
 city: string;
 region: string;
 businessSector: string;
 status: CompanyStatus;
 isVerified: boolean;
 createdAt: string;
 products: ProductDraft[];
}

const product = (
 id: string,
 name: string,
 categoryId: string,
 unit: string,
 unitPrice: number,
 specs: string,
): ProductDraft => [id, name, categoryId, unit, unitPrice, specs];

// Compléments des entreprises historiques : les matières restent brutes ou
// simplement conditionnées, sans produits de construction transformés.
const existingProducts: Record<string, ProductDraft[]> = {
 'tany-metaux': [
  product('cobalt-cathode', 'Cobalt en cathodes', 'metaux-industriels', 'Tonne', 145000000, 'Pureté 99,8 % · cerclage export'),
  product('plomb-lingot', 'Plomb raffiné en lingots', 'metaux-industriels', 'Tonne', 9200000, 'Pureté 99,97 % · lingots de 40 kg'),
  product('etain-lingot', 'Étain en lingots', 'metaux-industriels', 'Tonne', 138000000, 'Titre Sn 99,9 %'),
  product('manganese-minerai', 'Minerai de manganèse', 'metaux-industriels', 'Tonne', 980000, 'Teneur Mn 42 % · calibre 10–80 mm'),
  product('chrome-concentre', 'Concentré de chrome', 'metaux-industriels', 'Tonne', 1150000, 'Cr₂O₃ 44 % · humidité < 3 %'),
 ],
 'soa-agro-export': [
  product('cafe-arabica', 'Café vert arabica', 'cereales-cultures', 'Tonne', 17800000, 'Grade 1 · altitude > 1 000 m'),
  product('girofle-clous', 'Clous de girofle', 'cereales-cultures', 'Tonne', 26500000, 'Taux d’humidité < 12 % · tri manuel'),
  product('vanille-gousses', 'Gousses de vanille non affinées', 'cereales-cultures', 'Kilogramme', 185000, 'Gousses vertes de Bourbon · lots tracés'),
  product('poivre-noir', 'Poivre noir en grains', 'cereales-cultures', 'Tonne', 19800000, 'Densité > 550 g/l · humidité < 12 %'),
  product('cannelle-ecorce', 'Cannelle en écorces', 'cereales-cultures', 'Tonne', 7200000, 'Écorces séchées · balles de 25 kg'),
  product('litchis-frais', 'Litchis frais de saison', 'cereales-cultures', 'Tonne', 3900000, 'Calibre 28–32 mm · caisses ventilées'),
  product('arachide-coque-est', 'Arachides en coque de la côte Est', 'cereales-cultures', 'Tonne', 2800000, 'Humidité < 9 % · sacs de 50 kg'),
 ],
 'fianarantsoa-bois-fibres': [
  product('bois-grumes-eucalyptus', 'Grumes d’eucalyptus', 'fibres-bois', 'm³', 420000, 'Plantation gérée · diamètre 20–35 cm'),
  product('bois-camphrier', 'Bois de camphrier brut', 'fibres-bois', 'm³', 780000, 'Grumes triées · humidité naturelle'),
  product('raphia-fibre', 'Fibres de raphia naturel', 'fibres-bois', 'Tonne', 3600000, 'Fibres séchées · bottes de 20 kg'),
  product('sisal-peigne', 'Sisal peigné', 'fibres-bois', 'Tonne', 4900000, 'Fibres longues · balles de 100 kg'),
  product('coton-graine', 'Coton graine brut', 'fibres-bois', 'Tonne', 2100000, 'Non égrené · taux d’impuretés < 4 %'),
  product('bambou-brut', 'Bambou brut en tiges', 'fibres-bois', 'Tonne', 950000, 'Tiges de 3–6 m · lots liés'),
  product('lin-fibre', 'Lin fibre brut', 'fibres-bois', 'Tonne', 6900000, 'Fibres rouies · balles pressées'),
 ],
 'antsirabe-cereales': [
  product('orge-grain', 'Orge grain', 'cereales-cultures', 'Tonne', 1720000, 'Humidité < 13 % · sacs de 60 kg'),
  product('avoine-grain', 'Avoine grain', 'cereales-cultures', 'Tonne', 1850000, 'Grain nettoyé · impuretés < 2 %'),
  product('haricots-secs', 'Haricots secs', 'cereales-cultures', 'Tonne', 4100000, 'Triés et calibrés · sacs de 50 kg'),
  product('pois-secs', 'Pois secs', 'cereales-cultures', 'Tonne', 3800000, 'Humidité < 13 % · lots triés'),
  product('arachide-vakinankaratra', 'Arachides en coque du Vakinankaratra', 'cereales-cultures', 'Tonne', 2950000, 'Calibre uniforme · humidité < 9 %'),
  product('pommes-de-terre', 'Pommes de terre de conservation', 'cereales-cultures', 'Tonne', 1450000, 'Calibre 40–70 mm · sacs de 40 kg'),
 ],
 'delta-energie': [
  product('fioul-lourd', 'Fioul lourd industriel', 'energie', 'Litre', 5100, 'Densité à 15 °C · certificat de qualité'),
  product('coke-petrole', 'Coke de pétrole brut', 'energie', 'Tonne', 890000, 'Pouvoir calorifique > 7 500 kcal/kg'),
  product('bitume-brut', 'Bitume brut en fûts', 'energie', 'Tonne', 2350000, 'Grade industriel · fûts de 180 kg'),
  product('biomasse-residus', 'Résidus de biomasse compactés', 'energie', 'Tonne', 480000, 'Humidité < 15 % · pouvoir calorifique mesuré'),
  product('charbon-bois', 'Charbon de bois de plantation', 'energie', 'Tonne', 1250000, 'Carbone fixe > 70 % · sacs de 30 kg'),
 ],
 'karibo-mineraux': [
  product('calcaire-brut', 'Calcaire brut', 'mineraux', 'Tonne', 155000, 'CaCO₃ > 92 % · calibre 0–80 mm'),
  product('gypse-brut', 'Gypse brut', 'mineraux', 'Tonne', 210000, 'Pureté > 85 % · blocs concassés'),
  product('quartz-siliceux', 'Quartz siliceux', 'mineraux', 'Tonne', 275000, 'SiO₂ > 99 % · lots lavés'),
  product('mica-brut', 'Mica brut en blocs', 'mineraux', 'Tonne', 1250000, 'Blocs triés · faible taux de gangue'),
  product('graphite-naturel', 'Graphite naturel cristallin', 'mineraux', 'Tonne', 1850000, 'Carbone fixe 90 % · flocons'),
  product('dolomie-brute', 'Dolomie brute', 'mineraux', 'Tonne', 175000, 'MgO > 18 % · vrac'),
 ],
 'ivato-metaux-precieux': [
  product('platine-brut', 'Platine brut alluvionnaire', 'metaux-precieux', 'Kilogramme', 142000000, 'Concentré tracé · analyse sur rendez-vous'),
  product('palladium-concentre', 'Concentré de palladium', 'metaux-precieux', 'Kilogramme', 118000000, 'Lot scellé · certificat d’essai'),
  product('argent-alluvionnaire', 'Argent alluvionnaire brut', 'metaux-precieux', 'Kilogramme', 4100000, 'Titre indicatif 900 ‰'),
  product('or-concentre', 'Concentré d’or', 'metaux-precieux', 'Kilogramme', 285000000, 'Origine documentée · lot scellé'),
 ],
 'anjozorobe-elevage': [
  product('cuirs-bovins-bruts', 'Cuirs bovins bruts salés', 'produits-animaux', 'Tonne', 1650000, 'Sélection abattoir · salage humide'),
  product('laine-brute', 'Laine brute de brebis', 'produits-animaux', 'Tonne', 2800000, 'Non lavée · balles de 80 kg'),
  product('peaux-caprines', 'Peaux caprines brutes', 'produits-animaux', 'Tonne', 1950000, 'Salées et séchées · lots triés'),
  product('lait-cru-fermier', 'Lait cru fermier', 'produits-animaux', 'Litre', 3200, 'Collecte du jour · chaîne du froid'),
  product('fumier-organique', 'Fumier organique brut', 'produits-animaux', 'Tonne', 180000, 'Compostage naturel · vrac'),
 ],
 'toamasina-sisal': [
  product('sisal-brut-toamasina', 'Sisal brut de Toamasina', 'fibres-bois', 'Tonne', 3900000, 'Fibres séchées · classement manuel'),
  product('fibre-coco', 'Fibres de coco brutes', 'fibres-bois', 'Tonne', 1750000, 'Fibres longues · balles pressées'),
  product('raphia-toamasina', 'Raphia naturel de la côte Est', 'fibres-bois', 'Tonne', 3400000, 'Séchage naturel · bottes de 20 kg'),
  product('chanvre-brut', 'Chanvre fibre brut', 'fibres-bois', 'Tonne', 5700000, 'Fibres rouies · lot expérimental'),
 ],
};

const newCompanies: CompanyDraft[] = [
 {
  id: 'sofia-riz', name: 'Sofia Riz Collecte', ownerFirstName: 'Mamy', ownerLastName: 'Razafy', ownerEmail: 'mamy@sofia-riz.mg',
  description: 'Coopérative de collecte de riz et céréales dans la plaine de la Sofia.', address: 'Quartier Analakely, Bealanana', city: 'Bealanana', region: 'Sofia', businessSector: 'Céréales', status: 'APPROVED', isVerified: true, createdAt: '2026-03-18',
  products: [
   product('sofia-riz-rouge', 'Riz paddy rouge de Sofia', 'cereales-cultures', 'Tonne', 2050000, 'Humidité < 14 % · sacs de 70 kg'),
   product('sofia-riz-long', 'Riz paddy long grain', 'cereales-cultures', 'Tonne', 1980000, 'Grain long · récolte 2026'),
   product('sofia-mais-blanc', 'Maïs blanc grain', 'cereales-cultures', 'Tonne', 1320000, 'Grain séché · impuretés < 2 %'),
   product('sofia-arachide', 'Arachides en coque de Sofia', 'cereales-cultures', 'Tonne', 2750000, 'Calibre standard · sacs de 50 kg'),
  ],
 },
 {
  id: 'sambirano-cacao', name: 'Sambirano Cacao & Épices', ownerFirstName: 'Nirina', ownerLastName: 'Jaona', ownerEmail: 'nirina@sambirano-cacao.mg',
  description: 'Collecte auprès de petits producteurs de cacao, café et épices du Sambirano.', address: 'Route d’Ambanja, Ambanja 203', city: 'Ambanja', region: 'Diana', businessSector: 'Cultures de rente', status: 'APPROVED', isVerified: true, createdAt: '2026-02-22',
  products: [
   product('sambirano-cacao-cru', 'Cacao brut du Sambirano', 'cereales-cultures', 'Tonne', 25500000, 'Fèves séchées · traçabilité villageoise'),
   product('sambirano-cafe', 'Café arabica du Sambirano', 'cereales-cultures', 'Tonne', 18200000, 'Grade 1 · sacs de 60 kg'),
   product('sambirano-poivre', 'Poivre noir du Sambirano', 'cereales-cultures', 'Tonne', 21500000, 'Grains triés · humidité < 12 %'),
   product('sambirano-vanille', 'Gousses de vanille verte', 'cereales-cultures', 'Kilogramme', 172000, 'Récolte fraîche · bottes tracées'),
  ],
 },
 {
  id: 'menabe-coton', name: 'Menabe Coton', ownerFirstName: 'Tiana', ownerLastName: 'Ravelo', ownerEmail: 'tiana@menabe-coton.mg',
  description: 'Approvisionnement en coton et fibres naturelles auprès des coopératives du Menabe.', address: 'Zone rurale de Morondava', city: 'Morondava', region: 'Menabe', businessSector: 'Fibres naturelles', status: 'APPROVED', isVerified: false, createdAt: '2026-04-16',
  products: [
   product('menabe-coton-graine', 'Coton graine du Menabe', 'fibres-bois', 'Tonne', 2050000, 'Brut non égrené · lots coopératifs'),
   product('menabe-coton-fibre', 'Coton fibre du Menabe', 'fibres-bois', 'Tonne', 7900000, 'Fibre 27–29 mm · balles pressées'),
   product('menabe-raphia', 'Raphia brut du Menabe', 'fibres-bois', 'Tonne', 3250000, 'Séché naturellement · bottes de 25 kg'),
   product('menabe-sisal', 'Sisal brut du Menabe', 'fibres-bois', 'Tonne', 4050000, 'Fibres longues · humidité contrôlée'),
  ],
 },
 {
  id: 'atsimo-bois', name: 'Atsimo Bois Géré', ownerFirstName: 'Haja', ownerLastName: 'Andriamihaja', ownerEmail: 'haja@atsimo-bois.mg',
  description: 'Grumes et fibres issues de plantations suivies dans la région Atsimo-Atsinanana.', address: 'Farafangana, zone industrielle rurale', city: 'Farafangana', region: 'Atsimo-Atsinanana', businessSector: 'Bois & fibres', status: 'APPROVED', isVerified: true, createdAt: '2026-05-06',
  products: [
   product('atsimo-eucalyptus', 'Grumes d’eucalyptus Atsimo', 'fibres-bois', 'm³', 435000, 'Plantation suivie · diamètre 20–40 cm'),
   product('atsimo-pin', 'Grumes de pin Atsimo', 'fibres-bois', 'm³', 395000, 'Diamètre 25–45 cm · lots numérotés'),
   product('atsimo-bambou', 'Bambou brut Atsimo', 'fibres-bois', 'Tonne', 880000, 'Tiges entières · longueur 4–6 m'),
   product('atsimo-raphia', 'Fibres de raphia Atsimo', 'fibres-bois', 'Tonne', 3500000, 'Fibres naturelles · séchage solaire'),
  ],
 },
 {
  id: 'mangoro-graphite', name: 'Mangoro Graphite', ownerFirstName: 'Njaka', ownerLastName: 'Rabenoro', ownerEmail: 'njaka@mangoro-graphite.mg',
  description: 'Petits lots de graphite et minéraux industriels extraits dans la Mangoro.', address: 'Brickaville, axe Antananarivo–Toamasina', city: 'Brickaville', region: 'Atsinanana', businessSector: 'Minéraux', status: 'APPROVED', isVerified: true, createdAt: '2026-03-29',
  products: [
   product('mangoro-graphite-flocons', 'Graphite cristallin en flocons', 'mineraux', 'Tonne', 1950000, 'Carbone fixe 90–94 %'),
   product('mangoro-mica', 'Mica brut de Mangoro', 'mineraux', 'Tonne', 1180000, 'Blocs triés · lots de petite taille'),
   product('mangoro-quartz', 'Quartz brut de Mangoro', 'mineraux', 'Tonne', 260000, 'SiO₂ > 98 % · blocs concassés'),
   product('mangoro-feldspath', 'Feldspath brut', 'mineraux', 'Tonne', 225000, 'K₂O + Na₂O > 10 %'),
  ],
 },
 {
  id: 'ihosy-mineraux', name: 'Ihosy Pierres & Minéraux', ownerFirstName: 'Voahangy', ownerLastName: 'Rasolo', ownerEmail: 'voahangy@ihosy-mineraux.mg',
  description: 'Collecte de minéraux bruts et pierres ornementales non taillées de l’Ihorombe.', address: 'Ihosy, route nationale 7', city: 'Ihosy', region: 'Ihorombe', businessSector: 'Minéraux', status: 'APPROVED', isVerified: false, createdAt: '2026-06-12',
  products: [
   product('ihosy-mica', 'Mica phlogopite brut', 'mineraux', 'Tonne', 1350000, 'Blocs naturels · sélection manuelle'),
   product('ihosy-quartz-rose', 'Quartz rose brut', 'mineraux', 'Tonne', 640000, 'Blocs non taillés · teinte naturelle'),
   product('ihosy-labradorite', 'Labradorite brute', 'mineraux', 'Tonne', 980000, 'Blocs bruts · lots photographiés'),
   product('ihosy-cordierite', 'Cordiérite brute', 'mineraux', 'Tonne', 720000, 'Pierre non taillée · origine documentée'),
  ],
 },
 {
  id: 'alaotra-elevage', name: 'Alaotra Élevage Collectif', ownerFirstName: 'Sahondra', ownerLastName: 'Rakotobe', ownerEmail: 'sahondra@alaotra-elevage.mg',
  description: 'Groupement d’éleveurs pour le bétail et les produits animaux bruts de l’Alaotra.', address: 'Ambatondrazaka, quartier de la gare', city: 'Ambatondrazaka', region: 'Alaotra-Mangoro', businessSector: 'Élevage', status: 'APPROVED', isVerified: true, createdAt: '2026-04-28',
  products: [
   product('alaotra-zebus', 'Zébus sur pied de l’Alaotra', 'produits-animaux', 'Tête', 2450000, 'Poids vif 280–380 kg · certificat vétérinaire'),
   product('alaotra-cuirs', 'Cuirs bovins salés', 'produits-animaux', 'Tonne', 1580000, 'Salage humide · lots triés'),
   product('alaotra-lait', 'Lait cru de collecte', 'produits-animaux', 'Litre', 3000, 'Collecte quotidienne · chaîne du froid'),
   product('alaotra-fumier', 'Fumier brut de zébu', 'produits-animaux', 'Tonne', 165000, 'Vrac · humidité naturelle'),
  ],
 },
 {
  id: 'morondava-biomasse', name: 'Morondava Biomasse', ownerFirstName: 'Mbola', ownerLastName: 'Ratsimba', ownerEmail: 'mbola@morondava-biomasse.mg',
  description: 'Valorisation de résidus agricoles et bois de plantation comme ressources énergétiques.', address: 'Morondava, zone portuaire', city: 'Morondava', region: 'Menabe', businessSector: 'Énergie & biomasse', status: 'APPROVED', isVerified: false, createdAt: '2026-07-08',
  products: [
   product('morondava-charbon', 'Charbon de bois de plantation', 'energie', 'Tonne', 1190000, 'Carbone fixe > 70 % · sacs de 30 kg'),
   product('morondava-coques-coco', 'Coques de coco sèches', 'energie', 'Tonne', 390000, 'Humidité < 15 % · vrac'),
   product('morondava-bagasse', 'Bagasse de canne brute', 'energie', 'Tonne', 310000, 'Résidu agricole · balles compactées'),
   product('morondava-bois-energie', 'Bois énergie de plantation', 'energie', 'm³', 285000, 'Bois brut · stères ou vrac'),
  ],
 },
 {
  id: 'lavanono-salins', name: 'Lavanono Salins', ownerFirstName: 'Miora', ownerLastName: 'Tsara', ownerEmail: 'miora@lavanono-salins.mg',
  description: 'Projet de collecte de sel et ressources marines brutes dans le sud de Madagascar.', address: 'Lavanono, district de Tolagnaro', city: 'Tolagnaro', region: 'Anosy', businessSector: 'Ressources marines', status: 'PENDING', isVerified: false, createdAt: '2026-10-18',
  products: [
   product('lavanono-sel', 'Sel marin brut de Lavanono', 'mineraux', 'Tonne', 395000, 'NaCl indicatif > 96 % · analyse en cours'),
   product('lavanono-saumure', 'Saumure naturelle', 'mineraux', 'Litre', 850, 'Concentration mesurée par lot'),
   product('lavanono-algues', 'Algues marines séchées', 'cereales-cultures', 'Tonne', 1850000, 'Séchage naturel · tri manuel'),
   product('lavanono-sable-coquillier', 'Sable coquillier brut', 'mineraux', 'Tonne', 145000, 'Non lavé · autorisation en vérification'),
  ],
 },
 {
  id: 'vohibola-cuirs', name: 'Vohibola Cuirs Bruts', ownerFirstName: 'Solo', ownerLastName: 'Andrianina', ownerEmail: 'solo@vohibola-cuirs.mg',
  description: 'Projet de négoce de peaux et cuirs bruts issus des éleveurs de la côte Est.', address: 'Vohibola, Mananjary', city: 'Mananjary', region: 'Vatovavy', businessSector: 'Produits animaux', status: 'REJECTED', isVerified: false, createdAt: '2026-09-28',
  products: [
   product('vohibola-cuir-bovin', 'Cuirs bovins bruts de Vohibola', 'produits-animaux', 'Tonne', 1490000, 'Salés · justificatifs à compléter'),
   product('vohibola-peau-caprine', 'Peaux caprines séchées', 'produits-animaux', 'Tonne', 1720000, 'Séchage naturel · lots non classés'),
   product('vohibola-peau-ovine', 'Peaux ovines brutes', 'produits-animaux', 'Tonne', 1810000, 'Salées · lots à contrôler'),
   product('vohibola-cornes', 'Cornes brutes de bovins', 'produits-animaux', 'Tonne', 620000, 'Nettoyées sommairement · vrac'),
  ],
 },
 {
  id: 'boeny-agro', name: 'Boeny Agro Collecte', ownerFirstName: 'Feno', ownerLastName: 'Rakotoarisoa', ownerEmail: 'feno@boeny-agro.mg',
  description: 'Réseau de producteurs d’oléagineux et légumineuses de la région Boeny.', address: 'Mahajanga, Abattoir IV', city: 'Mahajanga', region: 'Boeny', businessSector: 'Oléagineux', status: 'APPROVED', isVerified: true, createdAt: '2026-02-11',
  products: [
   product('boeny-arachide', 'Arachides en coque du Boeny', 'cereales-cultures', 'Tonne', 2680000, 'Humidité < 9 % · sacs de 50 kg'),
   product('boeny-niebe', 'Niébé sec', 'cereales-cultures', 'Tonne', 3350000, 'Grains triés · impuretés < 2 %'),
   product('boeny-sesame', 'Graines de sésame brut', 'cereales-cultures', 'Tonne', 5900000, 'Pureté > 98 % · lots collectifs'),
   product('boeny-tournesol', 'Graines de tournesol', 'cereales-cultures', 'Tonne', 2450000, 'Humidité < 10 % · sacs de 40 kg'),
   product('boeny-ricin', 'Graines de ricin', 'cereales-cultures', 'Tonne', 2150000, 'Graines brutes · usage industriel uniquement'),
  ],
 },
];

const clientNames = [
 ['Mika', 'Rakotondrasoa'], ['Nofy', 'Andrianjafy'], ['Toky', 'Razanakoto'], ['Mialy', 'Rasoamampianina'],
 ['Kevin', 'Randriamanana'], ['Aina', 'Ravalison'], ['Manda', 'Rakotoson'], ['Volana', 'Andriamalala'],
 ['Ny Aina', 'Ramaroson'], ['Fitia', 'Ravelomanana'], ['Sitraka', 'Andriantsitohaina'], ['Meva', 'Rakotonirina'],
 ['Tanala', 'Razafindrabe'], ['Mihaja', 'Randrianasolo'],
] as const;

const staff = [
 ['Miora', 'Rakoto', 'miora.staff@materialconnect.mg', 'tany-metaux', 'MANAGER'],
 ['Tahina', 'Rabe', 'tahina.staff@materialconnect.mg', 'soa-agro-export', 'EDITOR'],
 ['Mamy', 'Andria', 'mamy.staff@materialconnect.mg', 'sofia-riz', 'MANAGER'],
 ['Voara', 'Ranaivo', 'voara.staff@materialconnect.mg', 'sambirano-cacao', 'EDITOR'],
 ['Tsiory', 'Randria', 'tsiory.staff@materialconnect.mg', 'mangoro-graphite', 'MANAGER'],
 ['Nantenaina', 'Rasoa', 'nantenaina.staff@materialconnect.mg', 'boeny-agro', 'EDITOR'],
 ['Mbola', 'Rakotomalala', 'mbola.staff@materialconnect.mg', 'alaotra-elevage', 'MANAGER'],
 ['Tojo', 'Ravelo', 'tojo.staff@materialconnect.mg', 'menabe-coton', 'EDITOR'],
] as const;

const addDays = (day: string, amount: number) => {
 const value = new Date(`${day}T00:00:00.000Z`);
 value.setUTCDate(value.getUTCDate() + amount);
 return value.toISOString().slice(0, 10);
};
const laterDay = (first: string, second: string) => Date.parse(first) >= Date.parse(second) ? first : second;
const at = (day: string, hour: number, minute = 0) => `${day}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00.000Z`;
const reviewNote = (status: CompanyStatus) => ({
 APPROVED: 'Dossier validé : identité, coordonnées et activité vérifiées.',
 PENDING: 'Dossier reçu : pièces et coordonnées en cours de contrôle.',
 REJECTED: 'Justificatif d’activité incomplet. Merci de fournir un document récent et lisible.',
 SUSPENDED: 'Entreprise suspendue après signalement ; une vérification complémentaire est en cours.',
})[status];

function normalizeCompanies(companies: SeedCompany[]): SeedCompany[] {
 return companies.map(company => ({
  ...company,
  submittedAt: company.submittedAt ?? addDays(company.createdAt, 2),
  reviewedAt: company.status === 'PENDING' ? undefined : company.reviewedAt ?? addDays(company.createdAt, 7),
  reviewNote: company.reviewNote ?? reviewNote(company.status),
 }));
}

/** Construit un monde de démonstration déterministe à partir du petit socle JSON. */
export function buildDemoData(base: SeedDataSource): SeedData {
 const extraUsers: SeedUser[] = [];
 const extraCompanies: SeedCompany[] = [];
 const extraProducts: SeedProduct[] = [];
 const extraMembers: SeedData['companyMembers'] = [];

 newCompanies.forEach((draft, index) => {
  const userId = `u-${15 + index}`;
  extraUsers.push({
   id: userId, firstName: draft.ownerFirstName, lastName: draft.ownerLastName,
   email: draft.ownerEmail, phone: `+261 34 10 000 ${String(15 + index).padStart(2, '0')}`,
   role: 'COMPANY', isActive: true, createdAt: draft.createdAt,
  });
  extraCompanies.push({
   id: draft.id, ownerId: userId, name: draft.name, slug: draft.id, description: draft.description,
   email: `contact@${draft.id}.mg`, phone: `+261 32 10 000 ${String(15 + index).padStart(2, '0')}`,
   website: `https://${draft.id}.mg`, address: draft.address, city: draft.city, country: 'Madagascar',
   region: draft.region, businessSector: draft.businessSector, status: draft.status, isVerified: draft.isVerified,
   hours: 'Lundi – samedi, 7h30 – 16h30', createdAt: draft.createdAt,
  });
  extraMembers.push({id: `cm-owner-${draft.id}`, userId, companyId: draft.id, membershipRole: 'OWNER'});
 });

 clientNames.forEach(([firstName, lastName], index) => {
  extraUsers.push({
   id: `u-${26 + index}`, firstName, lastName, email: `client${index + 2}@materialconnect.mg`,
   phone: `+261 33 20 000 ${String(index + 2).padStart(2, '0')}`,
   role: 'CLIENT', isActive: ![5, 11].includes(index), createdAt: `2026-${String(2 + index % 8).padStart(2, '0')}-${String(3 + index).padStart(2, '0')}`,
  });
 });
 staff.forEach(([firstName, lastName, email, companyId, membershipRole], index) => {
  const id = `u-${40 + index}`;
  extraUsers.push({id, firstName, lastName, email, phone: `+261 34 30 000 ${String(index + 1).padStart(2, '0')}`, role: 'COMPANY', isActive: index !== staff.length - 1, createdAt: `2026-0${1 + index % 9}-18`});
  extraMembers.push({id: `cm-staff-${index + 1}`, userId: id, companyId, membershipRole});
 });
 extraUsers.push({id: 'u-48', firstName: 'Mialy', lastName: 'Admin', email: 'admin.demo@materialconnect.mg', role: 'ADMIN', isActive: true, createdAt: '2026-01-02'});

 const users = [...base.users, ...extraUsers];
 const companies = normalizeCompanies([...base.companies, ...extraCompanies]);
 const companyById = new Map(companies.map(company => [company.id, company]));
 const companyMembers = [...base.companyMembers, ...extraMembers];

 for (const baseProduct of base.products) {
  const company = companyById.get(baseProduct.companyId);
  extraProducts.push({...baseProduct, createdAt: company ? laterDay(baseProduct.createdAt, addDays(company.createdAt, 5)) : baseProduct.createdAt});
 }
 let generatedIndex = 0;
 for (const company of companies) {
  const drafts = [...(existingProducts[company.id] ?? []), ...(newCompanies.find(draft => draft.id === company.id)?.products ?? [])];
  const existingCount = base.products.filter(item => item.companyId === company.id).length;
  drafts.forEach((draft, index) => {
   const [id, name, categoryId, unit, unitPrice, specs] = draft;
   const status = company.status === 'APPROVED'
    ? generatedIndex % 19 === 0 ? 'ARCHIVED' : generatedIndex % 13 === 0 ? 'DRAFT' : 'PUBLISHED'
    : 'DRAFT';
   const availability = generatedIndex % 11 === 0 ? 'UNAVAILABLE' : generatedIndex % 4 === 0 ? 'ON_REQUEST' : 'AVAILABLE';
   const proposedDate = addDays(company.createdAt, 12 + (existingCount + index) * 9);
   const createdAt = Date.parse(proposedDate) <= Date.parse('2026-11-20') ? proposedDate : laterDay(company.createdAt, '2026-11-20');
   extraProducts.push({
    id, companyId: company.id, categoryId, name, unit, unitPrice, specs, status, availability, createdAt,
    description: `${name} proposé par ${company.name}, en lots identifiés avec documents de traçabilité disponibles sur demande.`,
    images: [],
   });
   generatedIndex += 1;
  });
 }
 const products = extraProducts;
 const approvedCompanies = companies.filter(company => company.status === 'APPROVED');
 const clients = users.filter(user => user.role === 'CLIENT' && user.isActive);
 const messages: SeedData['messages'] = [];
 const conversations: SeedData['conversations'] = [];

 for (let index = 0; index < 48; index += 1) {
  const client = clients[index % clients.length];
  const company = approvedCompanies[(index * 5 + Math.floor(index / clients.length)) % approvedCompanies.length];
  if (!client || !company) continue;
  const candidates = products.filter(item => item.companyId === company.id && item.status === 'PUBLISHED');
  const selected = candidates[index % candidates.length] ?? products.find(item => item.companyId === company.id);
  if (!selected) continue;
  const owner = users.find(user => user.id === company.ownerId);
  if (!owner) continue;
  const conversationId = `conv-demo-${String(index + 1).padStart(2, '0')}`;
  const startDay = addDays('2026-10-01', index * 2);
  const startHour = 7 + index % 9;
  const quantity = (index % 8 + 1) * 5;
  const city = clients[(index + 3) % clients.length]?.id === client.id ? 'Toamasina' : index % 2 ? 'Antananarivo' : 'Mahajanga';
  const bodies = [
   `Bonjour, je prépare un approvisionnement en ${selected.name.toLocaleLowerCase('fr')}. Quel est votre meilleur prix pour ${quantity} ${selected.unit.toLocaleLowerCase('fr')}(s) ?`,
   `Bonjour ${client.firstName}, le lot est ${selected.availability === 'AVAILABLE' ? 'disponible' : 'à confirmer selon la planification'}. Le tarif indicatif est de ${selected.unitPrice.toLocaleString('fr-FR')} Ar par ${selected.unit.toLocaleLowerCase('fr')}.`,
   'Merci. Pouvez-vous préciser le délai, le conditionnement et les modalités de livraison ?',
   `Comptez ${3 + index % 10} jours ouvrés après confirmation. Nous pouvons organiser la livraison à ${city} et transmettre les documents du lot.`,
   'Merci pour ces précisions. Je compare les modalités avec mon équipe et je vous réponds rapidement.',
  ];
  if (index % 2 === 1) bodies.push('Nous restons à votre disposition pour un échantillon ou une visite du dépôt avant votre décision.');
  const senders = bodies.map((_, messageIndex) => messageIndex % 2 === 0 ? client.id : owner.id);
  bodies.forEach((body, messageIndex) => {
   const createdAt = at(addDays(startDay, Math.floor(messageIndex / 3)), (startHour + messageIndex * 2) % 24, messageIndex * 7 % 60);
   const unread = index % 3 !== 1 && messageIndex === bodies.length - 1;
   messages.push({
    id: `msg-demo-${String(index + 1).padStart(2, '0')}-${messageIndex + 1}`,
    conversationId, senderUserId: senders[messageIndex] ?? client.id, body, createdAt,
    readAt: unread ? undefined : at(addDays(createdAt.slice(0, 10), 0), Math.min(23, Number(createdAt.slice(11, 13)) + 1), Number(createdAt.slice(14, 16))),
   });
  });
  const thread = messages.filter(message => message.conversationId === conversationId);
  conversations.push({
   id: conversationId, companyId: company.id, clientId: client.id,
   subject: `Disponibilité et prix : ${selected.name}`,
   createdAt: thread[0]?.createdAt ?? at(startDay, startHour), updatedAt: thread.at(-1)?.createdAt ?? at(startDay, startHour),
  });
 }

 const favorites: SeedData['favorites'] = [];
 clients.forEach((client, clientIndex) => {
  for (let index = 0; index < 4; index += 1) {
   const company = approvedCompanies[(clientIndex * 3 + index * 4) % approvedCompanies.length];
   if (!company || favorites.some(favorite => favorite.userId === client.id && favorite.companyId === company.id)) continue;
   favorites.push({id: `fav-${client.id}-${index + 1}`, userId: client.id, companyId: company.id, createdAt: addDays('2026-09-12', clientIndex * 3 + index)});
  }
 });

 const purchasable = products.filter(item => item.status === 'PUBLISHED' && item.availability !== 'UNAVAILABLE' && companyById.get(item.companyId)?.status === 'APPROVED');
 const carts: SeedData['carts'] = clients.slice(0, 10).map((client, cartIndex) => ({
  id: `cart-${client.id}`, userId: client.id,
  items: Array.from({length: 3}, (_, itemIndex) => {
   const selected = purchasable[(cartIndex * 13 + itemIndex * 17) % purchasable.length];
   if (!selected) throw new Error('Aucun produit disponible pour le panier de démonstration');
   return {
    id: `cart-item-${client.id}-${itemIndex + 1}`, productId: selected.id,
    quantity: selected.unit === 'Kilogramme' ? itemIndex + 1 : (cartIndex % 4 + 1) * (itemIndex + 1),
    unitPriceSnapshot: itemIndex === 0 && cartIndex % 3 === 0 ? Math.round(selected.unitPrice * 0.95) : selected.unitPrice,
   };
  }),
 }));

 const activity: SeedData['activity'] = [];
 companies.forEach((company, companyIndex) => {
  const creationMonth = Number(company.createdAt.slice(5, 7));
  for (let month = Math.max(1, creationMonth); month <= 12; month += 1) {
   const monthKey = `${month}`.padStart(2, '0');
   const realMessages = messages.filter(message => companyById.get(conversations.find(conversation => conversation.id === message.conversationId)?.companyId ?? '')?.id === company.id && message.createdAt.slice(0, 7) === `2026-${monthKey}`).length;
   activity.push({
    id: `activity-${company.id}-${monthKey}`, companyId: company.id, date: `2026-${monthKey}-01`,
    profileViews: 42 + companyIndex * 9 + month * 8 + (companyIndex * month) % 17,
    productViews: 105 + companyIndex * 16 + month * 19 + (companyIndex * month) % 29,
    messages: realMessages + (companyIndex + month) % 7,
   });
  }
 });

 const auditLogs: SeedData['auditLogs'] = companies.filter(company => company.status !== 'PENDING').map((company, index) => ({
  id: `audit-company-${index + 1}`, actorId: 'u-4', action: `company.${company.status}`,
  targetId: company.id, createdAt: at(company.reviewedAt ?? addDays(company.createdAt, 7), 10 + index % 6),
 }));
 users.filter(user => !user.isActive).forEach((user, index) => {
  auditLogs.push({id: `audit-user-${index + 1}`, actorId: 'u-4', action: 'user.active.false', targetId: user.id, createdAt: at(addDays(user.createdAt, 20), 14)});
 });

 return {
  DEMO_PASSWORD: base.DEMO_PASSWORD, users, companies, companyMembers, categories: base.categories,
  products, favorites, conversations, messages, carts, activity, auditLogs,
 };
}
