# 🥖 BakeryPro - Système de Gestion de Boulangerie

## 📋 Description

BakeryPro est une application web complète de gestion pour boulangeries et pâtisseries. Elle permet de gérer tous les aspects de votre entreprise : production, stock, distribution, finances et ressources humaines.

## ✨ Fonctionnalités

### 🍞 Production
- **Production Pains** : Suivi quotidien de la production de pains
- **Production Pâtisseries** : Gestion de la production de pâtisseries
- **Production Individuelle** : Suivi par produit et par responsable
- Calcul automatique des pertes et conformités

### 📦 Stock & Inventaire
- **Stock Matières Premières** : Gestion complète du stock
- **Suivi Hebdomadaire** : Fiches de suivi régulier
- **Inventaire Matériel** : Gestion du matériel et équipements
- **Réception Commandes** : Enregistrement des livraisons fournisseurs
- Alertes automatiques pour stocks faibles

### 🚚 Distribution
- **Bordereau de Ravitaillement** : Création et suivi des livraisons
- **Décharge Livreur** : Suivi journalier par livreur
- **Fiche Mensuelle Livreur** : Récapitulatif mensuel automatique
- **Récapitulatif Distribution** : Statistiques globales
- **Contrats Livreurs** : Gestion des contrats

### 💰 Finances
- **Registre de Caisse** : Toutes les opérations financières
- **Décharge Recettes** : Remise des recettes
- **Versement Directeur** : Suivi des versements
- **Décharge Achats** : Traçabilité des achats
- **Consommation Carburant** : Suivi du carburant (four, véhicules)
- Rapports financiers automatiques

### 📊 Tableau de Bord
- Statistiques en temps réel
- Graphiques de production
- Alertes de stock
- Top des livreurs
- Activités récentes

## 🚀 Installation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Edge, Safari)
- Compte Supabase (gratuit) pour la base de données

### Étapes d'installation

1. **Télécharger le projet**
   ```bash
   # Téléchargez tous les fichiers du projet
   ```

2. **Créer un compte Supabase**
   - Allez sur [supabase.com](https://supabase.com)
   - Créez un compte gratuit
   - Créez un nouveau projet

3. **Configurer la base de données**
   
   Dans l'éditeur SQL de Supabase, exécutez les requêtes suivantes :

   ```sql
   -- Table Production Pains
   CREATE TABLE production_pains (
       id BIGSERIAL PRIMARY KEY,
       date_production DATE NOT NULL,
       responsable TEXT NOT NULL,
       service TEXT NOT NULL,
       produit TEXT NOT NULL,
       quantite_produite INTEGER NOT NULL,
       quantite_conforme INTEGER,
       perte INTEGER DEFAULT 0,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Production Pâtisseries
   CREATE TABLE production_patisseries (
       id BIGSERIAL PRIMARY KEY,
       date_production DATE NOT NULL,
       responsable TEXT NOT NULL,
       service TEXT NOT NULL,
       produit TEXT NOT NULL,
       quantite_produite INTEGER NOT NULL,
       quantite_conforme INTEGER,
       perte INTEGER DEFAULT 0,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Production Individuelle
   CREATE TABLE production_individuelle (
       id BIGSERIAL PRIMARY KEY,
       date_production DATE NOT NULL,
       responsable TEXT NOT NULL,
       produit TEXT NOT NULL,
       quantite_produite INTEGER NOT NULL,
       quantite_conforme INTEGER,
       perte INTEGER DEFAULT 0,
       matieres_premieres JSONB,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Stock Matières Premières
   CREATE TABLE stock_matieres_premieres (
       id BIGSERIAL PRIMARY KEY,
       produit TEXT NOT NULL,
       quantite DECIMAL(10,2) NOT NULL,
       unite TEXT NOT NULL,
       seuil_minimal DECIMAL(10,2) DEFAULT 0,
       prix_unitaire DECIMAL(10,2) DEFAULT 0,
       fournisseur TEXT,
       date_derniere_entree DATE,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Suivi Hebdomadaire Stock
   CREATE TABLE suivi_hebdomadaire_stock (
       id BIGSERIAL PRIMARY KEY,
       semaine INTEGER NOT NULL,
       annee INTEGER NOT NULL,
       responsable TEXT NOT NULL,
       stocks_details JSONB,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Inventaire Matériel
   CREATE TABLE inventaire_materiel (
       id BIGSERIAL PRIMARY KEY,
       nom_materiel TEXT NOT NULL,
       reference TEXT,
       quantite INTEGER NOT NULL,
       etat TEXT DEFAULT 'Bon',
       date_acquisition DATE,
       valeur DECIMAL(10,2) DEFAULT 0,
       localisation TEXT,
       responsable TEXT,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Réception Commandes
   CREATE TABLE reception_commandes (
       id BIGSERIAL PRIMARY KEY,
       numero_commande TEXT,
       date_reception DATE NOT NULL,
       fournisseur TEXT NOT NULL,
       responsable_reception TEXT NOT NULL,
       produits_recus JSONB,
       montant_total DECIMAL(10,2) DEFAULT 0,
       mode_paiement TEXT,
       statut TEXT DEFAULT 'Reçu',
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Bordereau Ravitaillement
   CREATE TABLE bordereau_ravitaillement (
       id BIGSERIAL PRIMARY KEY,
       numero_bordereau TEXT UNIQUE NOT NULL,
       date_livraison DATE NOT NULL,
       responsable_ravitaillement TEXT NOT NULL,
       client_destinataire TEXT NOT NULL,
       adresse_destinataire TEXT,
       telephone_destinataire TEXT,
       produits JSONB,
       montant_total DECIMAL(10,2) DEFAULT 0,
       responsable_expedition TEXT,
       responsable_reception TEXT,
       statut TEXT DEFAULT 'En attente',
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Décharge Livreur
   CREATE TABLE decharge_livreur (
       id BIGSERIAL PRIMARY KEY,
       date DATE NOT NULL,
       nom_livreur TEXT NOT NULL,
       secteur_livraison TEXT,
       produits_livres JSONB,
       total_livre DECIMAL(10,2) DEFAULT 0,
       recettes DECIMAL(10,2) DEFAULT 0,
       ecart DECIMAL(10,2) DEFAULT 0,
       signature_livreur BOOLEAN DEFAULT FALSE,
       signature_chef BOOLEAN DEFAULT FALSE,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Fiche Mensuelle Livreur
   CREATE TABLE fiche_mensuelle_livreur (
       id BIGSERIAL PRIMARY KEY,
       mois INTEGER NOT NULL,
       annee INTEGER NOT NULL,
       nom_livreur TEXT NOT NULL,
       nombre_livraisons INTEGER DEFAULT 0,
       total_livre DECIMAL(10,2) DEFAULT 0,
       total_recettes DECIMAL(10,2) DEFAULT 0,
       total_ecarts DECIMAL(10,2) DEFAULT 0,
       details_journaliers JSONB,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Récapitulatif Distribution
   CREATE TABLE recapitulatif_distribution (
       id BIGSERIAL PRIMARY KEY,
       periode_debut DATE NOT NULL,
       periode_fin DATE NOT NULL,
       type_periode TEXT NOT NULL,
       total_livraisons INTEGER DEFAULT 0,
       total_montant DECIMAL(10,2) DEFAULT 0,
       details_par_livreur JSONB,
       details_par_secteur JSONB,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Contrat Livreur
   CREATE TABLE contrat_livreur (
       id BIGSERIAL PRIMARY KEY,
       nom_livreur TEXT NOT NULL,
       telephone TEXT NOT NULL,
       cni TEXT,
       adresse TEXT,
       caution_versee DECIMAL(10,2) DEFAULT 0,
       zone_livraison TEXT,
       date_debut DATE NOT NULL,
       date_fin DATE,
       statut TEXT DEFAULT 'Actif',
       signature_livreur BOOLEAN DEFAULT FALSE,
       signature_direction BOOLEAN DEFAULT FALSE,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Registre de Caisse
   CREATE TABLE registre_caisse (
       id BIGSERIAL PRIMARY KEY,
       date DATE NOT NULL,
       type_operation TEXT NOT NULL,
       categorie TEXT NOT NULL,
       montant DECIMAL(10,2) NOT NULL,
       mode_paiement TEXT DEFAULT 'Espèces',
       reference TEXT,
       responsable TEXT NOT NULL,
       description TEXT,
       piece_jointe TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Décharge Recettes
   CREATE TABLE decharge_recettes (
       id BIGSERIAL PRIMARY KEY,
       date_remise DATE NOT NULL,
       livreur_concerne TEXT NOT NULL,
       secteur_livraison TEXT,
       cni TEXT,
       details_livraison JSONB,
       montant_total DECIMAL(10,2) DEFAULT 0,
       responsable_reception TEXT NOT NULL,
       signature_livreur BOOLEAN DEFAULT FALSE,
       signature_responsable BOOLEAN DEFAULT FALSE,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Versement Directeur
   CREATE TABLE versement_directeur (
       id BIGSERIAL PRIMARY KEY,
       date_versement DATE NOT NULL,
       montant DECIMAL(10,2) NOT NULL,
       periode_concernee TEXT,
       chef_production TEXT NOT NULL,
       directeur TEXT DEFAULT 'Directeur',
       mode_paiement TEXT DEFAULT 'Espèces',
       signature_chef BOOLEAN DEFAULT FALSE,
       signature_directeur BOOLEAN DEFAULT FALSE,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Décharge Achat
   CREATE TABLE decharge_achat (
       id BIGSERIAL PRIMARY KEY,
       date_achat DATE NOT NULL,
       numero_recu TEXT,
       fournisseur TEXT NOT NULL,
       acheteur TEXT NOT NULL,
       produits_achetes JSONB,
       montant_total DECIMAL(10,2) NOT NULL,
       mode_paiement TEXT DEFAULT 'Espèces',
       tva DECIMAL(10,2) DEFAULT 0,
       signature_acheteur BOOLEAN DEFAULT FALSE,
       signature_fournisseur BOOLEAN DEFAULT FALSE,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Table Consommation Carburant
   CREATE TABLE consommation_carburant (
       id BIGSERIAL PRIMARY KEY,
       date DATE NOT NULL,
       type_carburant TEXT NOT NULL,
       equipement TEXT NOT NULL,
       quantite DECIMAL(10,2) NOT NULL,
       unite TEXT DEFAULT 'Litres',
       prix_unitaire DECIMAL(10,2) DEFAULT 0,
       montant_total DECIMAL(10,2) DEFAULT 0,
       compteur_avant DECIMAL(10,2),
       compteur_apres DECIMAL(10,2),
       responsable TEXT NOT NULL,
       fournisseur TEXT,
       observations TEXT,
       created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Activer Row Level Security (RLS) sur toutes les tables
   ALTER TABLE production_pains ENABLE ROW LEVEL SECURITY;
   ALTER TABLE production_patisseries ENABLE ROW LEVEL SECURITY;
   ALTER TABLE production_individuelle ENABLE ROW LEVEL SECURITY;
   ALTER TABLE stock_matieres_premieres ENABLE ROW LEVEL SECURITY;
   ALTER TABLE suivi_hebdomadaire_stock ENABLE ROW LEVEL SECURITY;
   ALTER TABLE inventaire_materiel ENABLE ROW LEVEL SECURITY;
   ALTER TABLE reception_commandes ENABLE ROW LEVEL SECURITY;
   ALTER TABLE bordereau_ravitaillement ENABLE ROW LEVEL SECURITY;
   ALTER TABLE decharge_livreur ENABLE ROW LEVEL SECURITY;
   ALTER TABLE fiche_mensuelle_livreur ENABLE ROW LEVEL SECURITY;
   ALTER TABLE recapitulatif_distribution ENABLE ROW LEVEL SECURITY;
   ALTER TABLE contrat_livreur ENABLE ROW LEVEL SECURITY;
   ALTER TABLE registre_caisse ENABLE ROW LEVEL SECURITY;
   ALTER TABLE decharge_recettes ENABLE ROW LEVEL SECURITY;
   ALTER TABLE versement_directeur ENABLE ROW LEVEL SECURITY;
   ALTER TABLE decharge_achat ENABLE ROW LEVEL SECURITY;
   ALTER TABLE consommation_carburant ENABLE ROW LEVEL SECURITY;

   -- Créer des politiques pour permettre toutes les opérations
   -- (À personnaliser selon vos besoins de sécurité)
   CREATE POLICY "Enable all for authenticated users" ON production_pains FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON production_patisseries FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON production_individuelle FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON stock_matieres_premieres FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON suivi_hebdomadaire_stock FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON inventaire_materiel FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON reception_commandes FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON bordereau_ravitaillement FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON decharge_livreur FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON fiche_mensuelle_livreur FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON recapitulatif_distribution FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON contrat_livreur FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON registre_caisse FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON decharge_recettes FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON versement_directeur FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON decharge_achat FOR ALL USING (true);
   CREATE POLICY "Enable all for authenticated users" ON consommation_carburant FOR ALL USING (true);
   ```

4. **Récupérer les identifiants Supabase**
   - Dans votre projet Supabase, allez dans `Settings > API`
   - Copiez votre `URL` et votre `anon/public key`

5. **Configurer l'application**
   - Ouvrez `index.html` dans votre navigateur
   - Allez dans le menu `Paramètres`
   - Collez votre URL et clé Supabase
   - Cliquez sur "Tester la connexion" puis "Enregistrer"

6. **Démarrer l'application**
   - L'application est maintenant prête à être utilisée !
   - Vous pouvez l'héberger sur n'importe quel serveur web ou l'utiliser localement

## 🎨 Technologies Utilisées

- **Frontend** : HTML5, CSS3, JavaScript (Vanilla)
- **Base de données** : Supabase (PostgreSQL)
- **Polices** : Montserrat, Work Sans
- **Icônes** : Font Awesome 6
- **Graphiques** : Chart.js (optionnel)

## 📁 Structure du Projet

```
bakery-management/
├── index.html              # Page principale
├── css/
│   └── styles.css         # Styles de l'application
├── js/
│   ├── app.js            # Application principale
│   ├── config.js         # Configuration
│   ├── database.js       # Gestionnaire de base de données
│   ├── utils.js          # Fonctions utilitaires
│   ├── models/           # Modèles de données (MVC)
│   │   ├── production.model.js
│   │   ├── stock.model.js
│   │   ├── distribution.model.js
│   │   └── finance.model.js
│   ├── views/            # Vues (MVC)
│   │   ├── dashboard.view.js
│   │   ├── production.view.js
│   │   ├── stock.view.js
│   │   ├── distribution.view.js
│   │   └── finance.view.js
│   └── controllers/      # Contrôleurs (MVC)
│       ├── production.controller.js
│       ├── stock.controller.js
│       ├── distribution.controller.js
│       └── finance.controller.js
└── README.md             # Ce fichier
```

## 🎯 Utilisation

### Tableau de Bord
Visualisez les statistiques clés de votre boulangerie en un coup d'œil.

### Production
Enregistrez chaque production quotidienne avec les quantités, les pertes et les observations.

### Stock
Gérez votre inventaire de matières premières avec des alertes automatiques pour les stocks faibles.

### Distribution
Suivez les livraisons de vos livreurs avec des bordereaux et des fiches de décharge.

### Finances
Tenez un registre complet de toutes vos opérations financières.

## 🔐 Sécurité

- Les données sont stockées de manière sécurisée sur Supabase
- Row Level Security (RLS) activé sur toutes les tables
- Connexion HTTPS obligatoire

## 📱 Responsive

L'application est entièrement responsive et fonctionne sur :
- 💻 Ordinateurs de bureau
- 📱 Tablettes
- 📱 Smartphones

## 🆘 Support

Pour toute question ou problème :
1. Vérifiez que votre configuration Supabase est correcte
2. Consultez la console du navigateur pour les erreurs
3. Assurez-vous que toutes les tables sont créées correctement

## 📝 Licence

Ce projet est sous licence MIT.

## 🚀 Développements Futurs

- Export PDF des rapports
- Notifications push
- Application mobile native
- Intégration avec systèmes de paiement
- Module de gestion des employés
- Système de commandes en ligne
- Analytics avancés

## 👨‍💻 Auteur

Développé avec ❤️ pour optimiser la gestion des boulangeries

---

**Note** : Cette application est en constante évolution. N'hésitez pas à suggérer des améliorations !
