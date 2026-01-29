// Configuration de Supabase
const SUPABASE_CONFIG = {
    url: 'VOTRE_SUPABASE_URL', // À remplacer par votre URL Supabase
    anonKey: 'VOTRE_SUPABASE_ANON_KEY' // À remplacer par votre clé anonyme Supabase
};

// Instructions pour configurer Supabase:
// 1. Créez un compte sur https://supabase.com
// 2. Créez un nouveau projet
// 3. Allez dans Settings > API
// 4. Copiez votre URL et votre anon/public key
// 5. Remplacez les valeurs ci-dessus

// Configuration de l'application
const APP_CONFIG = {
    name: 'BakeryPro',
    version: '1.0.0',
    currency: 'FCFA',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    language: 'fr',
    itemsPerPage: 20,
    autoSaveDelay: 3000, // millisecondes
};

// Messages de l'application
const MESSAGES = {
    success: {
        save: 'Données enregistrées avec succès',
        delete: 'Élément supprimé avec succès',
        update: 'Mise à jour effectuée avec succès',
        create: 'Création effectuée avec succès'
    },
    error: {
        save: 'Erreur lors de l\'enregistrement',
        delete: 'Erreur lors de la suppression',
        update: 'Erreur lors de la mise à jour',
        load: 'Erreur lors du chargement des données',
        network: 'Erreur de connexion au serveur',
        validation: 'Veuillez remplir tous les champs obligatoires'
    },
    warning: {
        unsaved: 'Vous avez des modifications non enregistrées',
        delete: 'Êtes-vous sûr de vouloir supprimer cet élément ?',
        empty: 'Aucune donnée disponible'
    },
    info: {
        loading: 'Chargement en cours...',
        processing: 'Traitement en cours...'
    }
};

// Configuration des produits
const PRODUCT_TYPES = {
    pains: [
        'Pain simple',
        'Pain complet',
        'Pain au chocolat',
        'Croissant',
        'Baguette',
        'Pain de mie'
    ],
    patisseries: [
        'Gâteau',
        'Tarte',
        'Éclair',
        'Macaron',
        'Mille-feuille',
        'Chausson aux pommes'
    ]
};

// Configuration des unités
const UNITS = [
    'Kg',
    'g',
    'L',
    'mL',
    'Pièce',
    'Sac',
    'Boîte',
    'Carton'
];

// Configuration des services
const SERVICES = [
    'Matin',
    'Après-midi',
    'Nuit'
];

// Export de la configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SUPABASE_CONFIG,
        APP_CONFIG,
        MESSAGES,
        PRODUCT_TYPES,
        UNITS,
        SERVICES
    };
}
