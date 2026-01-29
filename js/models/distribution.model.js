// Modèle pour la gestion de la distribution
class DistributionModel {
    constructor() {
        this.tableBordereau = 'bordereau_ravitaillement';
        this.tableDechargeLivreur = 'decharge_livreur';
        this.tableMensuelLivreur = 'fiche_mensuelle_livreur';
        this.tableRecapDistribution = 'recapitulatif_distribution';
        this.tableContratLivreur = 'contrat_livreur';
    }

    // Bordereau de ravitaillement
    async createBordereauRavitaillement(data) {
        const bordereau = {
            numero_bordereau: data.numero_bordereau || `BR-${Date.now()}`,
            date_livraison: data.date_livraison,
            responsable_ravitaillement: data.responsable_ravitaillement,
            client_destinataire: data.client_destinataire,
            adresse_destinataire: data.adresse_destinataire || '',
            telephone_destinataire: data.telephone_destinataire || '',
            produits: JSON.stringify(data.produits || []),
            montant_total: parseFloat(data.montant_total || 0),
            responsable_expedition: data.responsable_expedition || '',
            responsable_reception: data.responsable_reception || '',
            statut: data.statut || 'En attente',
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableBordereau, bordereau);
    }

    async getBordereauxRavitaillement(filters = {}) {
        const options = {
            orderBy: 'date_livraison',
            ascending: false
        };

        if (filters.statut) {
            options.filter = { statut: filters.statut };
        }

        return await db.getAll(this.tableBordereau, options);
    }

    async updateBordereauRavitaillement(id, data) {
        return await db.update(this.tableBordereau, id, data);
    }

    async deleteBordereauRavitaillement(id) {
        return await db.delete(this.tableBordereau, id);
    }

    // Décharge par livreur (journalière)
    async createDechargeLivreur(data) {
        const decharge = {
            date: data.date,
            nom_livreur: data.nom_livreur,
            secteur_livraison: data.secteur_livraison || '',
            produits_livres: JSON.stringify(data.produits_livres || []),
            total_livre: parseFloat(data.total_livre || 0),
            recettes: parseFloat(data.recettes || 0),
            ecart: parseFloat((data.recettes || 0) - (data.total_livre || 0)),
            signature_livreur: data.signature_livreur || false,
            signature_chef: data.signature_chef || false,
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableDechargeLivreur, decharge);
    }

    async getDechargesLivreur(filters = {}) {
        const options = {
            orderBy: 'date',
            ascending: false
        };

        if (filters.nom_livreur) {
            options.filter = { nom_livreur: filters.nom_livreur };
        }

        if (filters.date) {
            options.filter = { ...options.filter, date: filters.date };
        }

        return await db.getAll(this.tableDechargeLivreur, options);
    }

    async updateDechargeLivreur(id, data) {
        return await db.update(this.tableDechargeLivreur, id, data);
    }

    // Fiche mensuelle par livreur
    async createFicheMensuelleLivreur(data) {
        const fiche = {
            mois: data.mois,
            annee: data.annee || new Date().getFullYear(),
            nom_livreur: data.nom_livreur,
            nombre_livraisons: parseInt(data.nombre_livraisons || 0),
            total_livre: parseFloat(data.total_livre || 0),
            total_recettes: parseFloat(data.total_recettes || 0),
            total_ecarts: parseFloat(data.total_ecarts || 0),
            details_journaliers: JSON.stringify(data.details_journaliers || []),
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableMensuelLivreur, fiche);
    }

    async getFichesMensuellesLivreur(filters = {}) {
        const options = {
            orderBy: 'created_at',
            ascending: false
        };

        if (filters.nom_livreur) {
            options.filter = { nom_livreur: filters.nom_livreur };
        }

        if (filters.annee) {
            options.filter = { ...options.filter, annee: filters.annee };
        }

        return await db.getAll(this.tableMensuelLivreur, options);
    }

    // Générer automatiquement la fiche mensuelle
    async genererFicheMensuelle(nomLivreur, mois, annee) {
        try {
            // Récupérer toutes les décharges du mois
            const decharges = await db.query(this.tableDechargeLivreur, query =>
                query
                    .eq('nom_livreur', nomLivreur)
                    .gte('date', `${annee}-${mois.toString().padStart(2, '0')}-01`)
                    .lt('date', `${annee}-${(parseInt(mois) + 1).toString().padStart(2, '0')}-01`)
            );

            if (decharges.length === 0) {
                throw new Error('Aucune décharge trouvée pour ce livreur ce mois-ci');
            }

            // Calculer les totaux
            const nombreLivraisons = decharges.length;
            const totalLivre = decharges.reduce((sum, d) => sum + parseFloat(d.total_livre || 0), 0);
            const totalRecettes = decharges.reduce((sum, d) => sum + parseFloat(d.recettes || 0), 0);
            const totalEcarts = totalRecettes - totalLivre;

            // Créer la fiche mensuelle
            return await this.createFicheMensuelleLivreur({
                mois,
                annee,
                nom_livreur: nomLivreur,
                nombre_livraisons: nombreLivraisons,
                total_livre: totalLivre,
                total_recettes: totalRecettes,
                total_ecarts: totalEcarts,
                details_journaliers: decharges
            });
        } catch (error) {
            console.error('Erreur lors de la génération de la fiche mensuelle:', error);
            throw error;
        }
    }

    // Récapitulatif de distribution
    async createRecapDistribution(data) {
        const recap = {
            periode_debut: data.periode_debut,
            periode_fin: data.periode_fin,
            type_periode: data.type_periode, // 'hebdomadaire' ou 'mensuelle'
            total_livraisons: parseInt(data.total_livraisons || 0),
            total_montant: parseFloat(data.total_montant || 0),
            details_par_livreur: JSON.stringify(data.details_par_livreur || []),
            details_par_secteur: JSON.stringify(data.details_par_secteur || []),
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableRecapDistribution, recap);
    }

    async getRecapsDistribution(filters = {}) {
        const options = {
            orderBy: 'periode_debut',
            ascending: false
        };

        if (filters.type_periode) {
            options.filter = { type_periode: filters.type_periode };
        }

        return await db.getAll(this.tableRecapDistribution, options);
    }

    // Générer récapitulatif automatique
    async genererRecapDistribution(periodeDebut, periodeFin, typePeriode) {
        try {
            const decharges = await db.query(this.tableDechargeLivreur, query =>
                query
                    .gte('date', periodeDebut)
                    .lte('date', periodeFin)
            );

            // Regrouper par livreur
            const parLivreur = {};
            const parSecteur = {};

            decharges.forEach(decharge => {
                // Par livreur
                if (!parLivreur[decharge.nom_livreur]) {
                    parLivreur[decharge.nom_livreur] = {
                        nom: decharge.nom_livreur,
                        livraisons: 0,
                        montant: 0,
                        recettes: 0
                    };
                }
                parLivreur[decharge.nom_livreur].livraisons++;
                parLivreur[decharge.nom_livreur].montant += parseFloat(decharge.total_livre || 0);
                parLivreur[decharge.nom_livreur].recettes += parseFloat(decharge.recettes || 0);

                // Par secteur
                const secteur = decharge.secteur_livraison || 'Non défini';
                if (!parSecteur[secteur]) {
                    parSecteur[secteur] = {
                        secteur: secteur,
                        livraisons: 0,
                        montant: 0
                    };
                }
                parSecteur[secteur].livraisons++;
                parSecteur[secteur].montant += parseFloat(decharge.total_livre || 0);
            });

            const totalLivraisons = decharges.length;
            const totalMontant = decharges.reduce((sum, d) => sum + parseFloat(d.total_livre || 0), 0);

            return await this.createRecapDistribution({
                periode_debut: periodeDebut,
                periode_fin: periodeFin,
                type_periode: typePeriode,
                total_livraisons: totalLivraisons,
                total_montant: totalMontant,
                details_par_livreur: Object.values(parLivreur),
                details_par_secteur: Object.values(parSecteur)
            });
        } catch (error) {
            console.error('Erreur lors de la génération du récapitulatif:', error);
            throw error;
        }
    }

    // Contrat livreur
    async createContratLivreur(data) {
        const contrat = {
            nom_livreur: data.nom_livreur,
            telephone: data.telephone,
            cni: data.cni || '',
            adresse: data.adresse || '',
            caution_versee: parseFloat(data.caution_versee || 0),
            zone_livraison: data.zone_livraison || '',
            date_debut: data.date_debut,
            date_fin: data.date_fin || null,
            statut: data.statut || 'Actif',
            signature_livreur: data.signature_livreur || false,
            signature_direction: data.signature_direction || false,
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableContratLivreur, contrat);
    }

    async getContratsLivreur(filters = {}) {
        const options = {
            orderBy: 'nom_livreur',
            ascending: true
        };

        if (filters.statut) {
            options.filter = { statut: filters.statut };
        }

        return await db.getAll(this.tableContratLivreur, options);
    }

    async updateContratLivreur(id, data) {
        return await db.update(this.tableContratLivreur, id, data);
    }

    // Obtenir la liste des livreurs actifs
    async getLivreursActifs() {
        try {
            const contrats = await db.query(this.tableContratLivreur, query =>
                query.eq('statut', 'Actif')
            );
            return contrats.map(c => c.nom_livreur);
        } catch (error) {
            console.error('Erreur lors de la récupération des livreurs:', error);
            return [];
        }
    }

    // Validation
    validateBordereauData(data) {
        const errors = [];

        if (!data.date_livraison) {
            errors.push('La date de livraison est obligatoire');
        }

        if (!data.client_destinataire || data.client_destinataire.trim() === '') {
            errors.push('Le destinataire est obligatoire');
        }

        if (!data.produits || data.produits.length === 0) {
            errors.push('Au moins un produit doit être ajouté');
        }

        return errors;
    }

    validateDechargeData(data) {
        const errors = [];

        if (!data.date) {
            errors.push('La date est obligatoire');
        }

        if (!data.nom_livreur || data.nom_livreur.trim() === '') {
            errors.push('Le nom du livreur est obligatoire');
        }

        if (!data.produits_livres || data.produits_livres.length === 0) {
            errors.push('Au moins un produit doit être livré');
        }

        return errors;
    }
}

// Instance globale du modèle
const distributionModel = new DistributionModel();
