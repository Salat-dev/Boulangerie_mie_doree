// Modèle pour la gestion du stock
class StockModel {
    constructor() {
        this.tableMatieres = 'stock_matieres_premieres';
        this.tableSuiviHebdo = 'suivi_hebdomadaire_stock';
        this.tableInventaire = 'inventaire_materiel';
        this.tableReception = 'reception_commandes';
    }

    // Stock matières premières
    async createStockMatiere(data) {
        const stock = {
            produit: data.produit,
            quantite: parseFloat(data.quantite),
            unite: data.unite,
            seuil_minimal: parseFloat(data.seuil_minimal || 0),
            prix_unitaire: parseFloat(data.prix_unitaire || 0),
            fournisseur: data.fournisseur || '',
            date_derniere_entree: data.date_derniere_entree || new Date().toISOString().split('T')[0],
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableMatieres, stock);
    }

    async getStockMatieres() {
        return await db.getAll(this.tableMatieres, {
            orderBy: 'produit',
            ascending: true
        });
    }

    async updateStockMatiere(id, data) {
        return await db.update(this.tableMatieres, id, data);
    }

    async deleteStockMatiere(id) {
        return await db.delete(this.tableMatieres, id);
    }

    // Ajuster le stock (entrée/sortie)
    async ajusterStock(id, quantite, type = 'sortie') {
        try {
            const stock = await db.getById(this.tableMatieres, id);
            if (!stock) throw new Error('Stock non trouvé');

            let nouvelleQuantite = parseFloat(stock.quantite);
            
            if (type === 'entree') {
                nouvelleQuantite += parseFloat(quantite);
            } else {
                nouvelleQuantite -= parseFloat(quantite);
            }

            if (nouvelleQuantite < 0) {
                throw new Error('La quantité en stock ne peut pas être négative');
            }

            return await db.update(this.tableMatieres, id, {
                quantite: nouvelleQuantite,
                date_derniere_entree: type === 'entree' ? new Date().toISOString().split('T')[0] : stock.date_derniere_entree
            });
        } catch (error) {
            console.error('Erreur lors de l\'ajustement du stock:', error);
            throw error;
        }
    }

    // Vérifier les stocks faibles
    async getStocksFaibles() {
        try {
            const stocks = await this.getStockMatieres();
            return stocks.filter(stock => 
                parseFloat(stock.quantite) <= parseFloat(stock.seuil_minimal)
            );
        } catch (error) {
            console.error('Erreur lors de la vérification des stocks faibles:', error);
            return [];
        }
    }

    // Suivi hebdomadaire
    async createSuiviHebdo(data) {
        const suivi = {
            semaine: data.semaine,
            annee: data.annee || new Date().getFullYear(),
            responsable: data.responsable,
            stocks_details: JSON.stringify(data.stocks_details || []),
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableSuiviHebdo, suivi);
    }

    async getSuivisHebdo(filters = {}) {
        const options = {
            orderBy: 'created_at',
            ascending: false
        };

        if (filters.annee) {
            options.filter = { annee: filters.annee };
        }

        return await db.getAll(this.tableSuiviHebdo, options);
    }

    // Inventaire du matériel
    async createInventaireMateriel(data) {
        const inventaire = {
            nom_materiel: data.nom_materiel,
            reference: data.reference || '',
            quantite: parseInt(data.quantite),
            etat: data.etat || 'Bon',
            date_acquisition: data.date_acquisition,
            valeur: parseFloat(data.valeur || 0),
            localisation: data.localisation || '',
            responsable: data.responsable || '',
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableInventaire, inventaire);
    }

    async getInventaireMateriel() {
        return await db.getAll(this.tableInventaire, {
            orderBy: 'nom_materiel',
            ascending: true
        });
    }

    async updateInventaireMateriel(id, data) {
        return await db.update(this.tableInventaire, id, data);
    }

    async deleteInventaireMateriel(id) {
        return await db.delete(this.tableInventaire, id);
    }

    // Réception de commandes
    async createReceptionCommande(data) {
        const reception = {
            numero_commande: data.numero_commande,
            date_reception: data.date_reception,
            fournisseur: data.fournisseur,
            responsable_reception: data.responsable_reception,
            produits_recus: JSON.stringify(data.produits_recus || []),
            montant_total: parseFloat(data.montant_total || 0),
            mode_paiement: data.mode_paiement || '',
            statut: data.statut || 'Reçu',
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableReception, reception);
    }

    async getReceptionsCommandes(filters = {}) {
        const options = {
            orderBy: 'date_reception',
            ascending: false
        };

        if (filters.fournisseur) {
            options.filter = { fournisseur: filters.fournisseur };
        }

        return await db.getAll(this.tableReception, options);
    }

    async updateReceptionCommande(id, data) {
        return await db.update(this.tableReception, id, data);
    }

    // Statistiques du stock
    async getStatistiquesStock() {
        try {
            const stocks = await this.getStockMatieres();
            const stocksFaibles = stocks.filter(s => 
                parseFloat(s.quantite) <= parseFloat(s.seuil_minimal)
            );

            const valeurTotale = stocks.reduce((sum, s) => 
                sum + (parseFloat(s.quantite) * parseFloat(s.prix_unitaire || 0)), 0
            );

            return {
                total_produits: stocks.length,
                stocks_faibles: stocksFaibles.length,
                valeur_totale: valeurTotale,
                produits_critiques: stocksFaibles.map(s => ({
                    produit: s.produit,
                    quantite: s.quantite,
                    seuil: s.seuil_minimal
                }))
            };
        } catch (error) {
            console.error('Erreur lors du calcul des statistiques:', error);
            return null;
        }
    }

    // Validation
    validateStockData(data) {
        const errors = [];

        if (!data.produit || data.produit.trim() === '') {
            errors.push('Le nom du produit est obligatoire');
        }

        if (!data.quantite || parseFloat(data.quantite) < 0) {
            errors.push('La quantité doit être un nombre positif');
        }

        if (!data.unite || data.unite.trim() === '') {
            errors.push('L\'unité est obligatoire');
        }

        return errors;
    }

    validateInventaireData(data) {
        const errors = [];

        if (!data.nom_materiel || data.nom_materiel.trim() === '') {
            errors.push('Le nom du matériel est obligatoire');
        }

        if (!data.quantite || parseInt(data.quantite) <= 0) {
            errors.push('La quantité doit être supérieure à 0');
        }

        return errors;
    }
}

// Instance globale du modèle
const stockModel = new StockModel();
