// Modèle pour la gestion des finances
class FinanceModel {
    constructor() {
        this.tableCaisse = 'registre_caisse';
        this.tableDechargeRecettes = 'decharge_recettes';
        this.tableVersementDirecteur = 'versement_directeur';
        this.tableDechargeAchat = 'decharge_achat';
        this.tableCarburant = 'consommation_carburant';
    }

    // Registre de caisse
    async createRegistreCaisse(data) {
        const registre = {
            date: data.date,
            type_operation: data.type_operation, // 'Entrée' ou 'Sortie'
            categorie: data.categorie, // 'Vente', 'Achat', 'Salaire', etc.
            montant: parseFloat(data.montant),
            mode_paiement: data.mode_paiement || 'Espèces',
            reference: data.reference || '',
            responsable: data.responsable,
            description: data.description || '',
            piece_jointe: data.piece_jointe || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableCaisse, registre);
    }

    async getRegistresCaisse(filters = {}) {
        const options = {
            orderBy: 'date',
            ascending: false
        };

        if (filters.type_operation) {
            options.filter = { type_operation: filters.type_operation };
        }

        if (filters.date_debut && filters.date_fin) {
            // Filtrage par période sera géré dans la requête
        }

        return await db.getAll(this.tableCaisse, options);
    }

    async updateRegistreCaisse(id, data) {
        return await db.update(this.tableCaisse, id, data);
    }

    async deleteRegistreCaisse(id) {
        return await db.delete(this.tableCaisse, id);
    }

    // Calculer le solde de caisse
    async calculerSoldeCaisse(dateDebut = null, dateFin = null) {
        try {
            let registres;

            if (dateDebut && dateFin) {
                registres = await db.query(this.tableCaisse, query =>
                    query
                        .gte('date', dateDebut)
                        .lte('date', dateFin)
                );
            } else {
                registres = await this.getRegistresCaisse();
            }

            const entrees = registres
                .filter(r => r.type_operation === 'Entrée')
                .reduce((sum, r) => sum + parseFloat(r.montant || 0), 0);

            const sorties = registres
                .filter(r => r.type_operation === 'Sortie')
                .reduce((sum, r) => sum + parseFloat(r.montant || 0), 0);

            return {
                entrees,
                sorties,
                solde: entrees - sorties
            };
        } catch (error) {
            console.error('Erreur lors du calcul du solde:', error);
            return { entrees: 0, sorties: 0, solde: 0 };
        }
    }

    // Décharge des recettes
    async createDechargeRecettes(data) {
        const decharge = {
            date_remise: data.date_remise,
            livreur_concerne: data.livreur_concerne,
            secteur_livraison: data.secteur_livraison || '',
            cni: data.cni || '',
            details_livraison: JSON.stringify(data.details_livraison || []),
            montant_total: parseFloat(data.montant_total || 0),
            responsable_reception: data.responsable_reception,
            signature_livreur: data.signature_livreur || false,
            signature_responsable: data.signature_responsable || false,
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableDechargeRecettes, decharge);
    }

    async getDechargesRecettes(filters = {}) {
        const options = {
            orderBy: 'date_remise',
            ascending: false
        };

        if (filters.livreur_concerne) {
            options.filter = { livreur_concerne: filters.livreur_concerne };
        }

        return await db.getAll(this.tableDechargeRecettes, options);
    }

    async updateDechargeRecettes(id, data) {
        return await db.update(this.tableDechargeRecettes, id, data);
    }

    // Versement au directeur
    async createVersementDirecteur(data) {
        const versement = {
            date_versement: data.date_versement,
            montant: parseFloat(data.montant),
            periode_concernee: data.periode_concernee || '',
            chef_production: data.chef_production,
            directeur: data.directeur || 'Directeur',
            mode_paiement: data.mode_paiement || 'Espèces',
            signature_chef: data.signature_chef || false,
            signature_directeur: data.signature_directeur || false,
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableVersementDirecteur, versement);
    }

    async getVersementsDirecteur(filters = {}) {
        const options = {
            orderBy: 'date_versement',
            ascending: false
        };

        if (filters.chef_production) {
            options.filter = { chef_production: filters.chef_production };
        }

        return await db.getAll(this.tableVersementDirecteur, options);
    }

    // Calculer total des versements
    async calculerTotalVersements(dateDebut = null, dateFin = null) {
        try {
            let versements;

            if (dateDebut && dateFin) {
                versements = await db.query(this.tableVersementDirecteur, query =>
                    query
                        .gte('date_versement', dateDebut)
                        .lte('date_versement', dateFin)
                );
            } else {
                versements = await this.getVersementsDirecteur();
            }

            return versements.reduce((sum, v) => sum + parseFloat(v.montant || 0), 0);
        } catch (error) {
            console.error('Erreur lors du calcul des versements:', error);
            return 0;
        }
    }

    // Décharge d'achat
    async createDechargeAchat(data) {
        const decharge = {
            date_achat: data.date_achat,
            numero_recu: data.numero_recu || '',
            fournisseur: data.fournisseur,
            acheteur: data.acheteur,
            produits_achetes: JSON.stringify(data.produits_achetes || []),
            montant_total: parseFloat(data.montant_total || 0),
            mode_paiement: data.mode_paiement || 'Espèces',
            tva: parseFloat(data.tva || 0),
            signature_acheteur: data.signature_acheteur || false,
            signature_fournisseur: data.signature_fournisseur || false,
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableDechargeAchat, decharge);
    }

    async getDechargesAchat(filters = {}) {
        const options = {
            orderBy: 'date_achat',
            ascending: false
        };

        if (filters.fournisseur) {
            options.filter = { fournisseur: filters.fournisseur };
        }

        return await db.getAll(this.tableDechargeAchat, options);
    }

    async updateDechargeAchat(id, data) {
        return await db.update(this.tableDechargeAchat, id, data);
    }

    // Calculer total des achats
    async calculerTotalAchats(dateDebut = null, dateFin = null) {
        try {
            let achats;

            if (dateDebut && dateFin) {
                achats = await db.query(this.tableDechargeAchat, query =>
                    query
                        .gte('date_achat', dateDebut)
                        .lte('date_achat', dateFin)
                );
            } else {
                achats = await this.getDechargesAchat();
            }

            return achats.reduce((sum, a) => sum + parseFloat(a.montant_total || 0), 0);
        } catch (error) {
            console.error('Erreur lors du calcul des achats:', error);
            return 0;
        }
    }

    // Consommation de carburant
    async createConsommationCarburant(data) {
        const consommation = {
            date: data.date,
            type_carburant: data.type_carburant, // 'Pétrole' ou 'Gasoil'
            equipement: data.equipement, // 'Four', 'Véhicule', etc.
            quantite: parseFloat(data.quantite),
            unite: data.unite || 'Litres',
            prix_unitaire: parseFloat(data.prix_unitaire || 0),
            montant_total: parseFloat(data.quantite) * parseFloat(data.prix_unitaire || 0),
            compteur_avant: parseFloat(data.compteur_avant || 0),
            compteur_apres: parseFloat(data.compteur_apres || 0),
            responsable: data.responsable,
            fournisseur: data.fournisseur || '',
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableCarburant, consommation);
    }

    async getConsommationsCarburant(filters = {}) {
        const options = {
            orderBy: 'date',
            ascending: false
        };

        if (filters.type_carburant) {
            options.filter = { type_carburant: filters.type_carburant };
        }

        if (filters.equipement) {
            options.filter = { ...options.filter, equipement: filters.equipement };
        }

        return await db.getAll(this.tableCarburant, options);
    }

    async updateConsommationCarburant(id, data) {
        return await db.update(this.tableCarburant, id, data);
    }

    // Statistiques de consommation carburant
    async getStatistiquesCarburant(dateDebut, dateFin) {
        try {
            const consommations = await db.query(this.tableCarburant, query =>
                query
                    .gte('date', dateDebut)
                    .lte('date', dateFin)
            );

            const parType = {};
            const parEquipement = {};
            let totalQuantite = 0;
            let totalMontant = 0;

            consommations.forEach(c => {
                // Par type
                if (!parType[c.type_carburant]) {
                    parType[c.type_carburant] = { quantite: 0, montant: 0 };
                }
                parType[c.type_carburant].quantite += parseFloat(c.quantite || 0);
                parType[c.type_carburant].montant += parseFloat(c.montant_total || 0);

                // Par équipement
                if (!parEquipement[c.equipement]) {
                    parEquipement[c.equipement] = { quantite: 0, montant: 0 };
                }
                parEquipement[c.equipement].quantite += parseFloat(c.quantite || 0);
                parEquipement[c.equipement].montant += parseFloat(c.montant_total || 0);

                totalQuantite += parseFloat(c.quantite || 0);
                totalMontant += parseFloat(c.montant_total || 0);
            });

            return {
                total_quantite: totalQuantite,
                total_montant: totalMontant,
                par_type: parType,
                par_equipement: parEquipement
            };
        } catch (error) {
            console.error('Erreur lors du calcul des statistiques carburant:', error);
            return null;
        }
    }

    // Rapport financier global
    async genererRapportFinancier(dateDebut, dateFin) {
        try {
            const [soldeCaisse, totalVersements, totalAchats, statsCarburant] = await Promise.all([
                this.calculerSoldeCaisse(dateDebut, dateFin),
                this.calculerTotalVersements(dateDebut, dateFin),
                this.calculerTotalAchats(dateDebut, dateFin),
                this.getStatistiquesCarburant(dateDebut, dateFin)
            ]);

            return {
                periode: { debut: dateDebut, fin: dateFin },
                caisse: soldeCaisse,
                versements: totalVersements,
                achats: totalAchats,
                carburant: statsCarburant,
                benefice_estime: soldeCaisse.entrees - soldeCaisse.sorties
            };
        } catch (error) {
            console.error('Erreur lors de la génération du rapport financier:', error);
            return null;
        }
    }

    // Validation
    validateCaisseData(data) {
        const errors = [];

        if (!data.date) {
            errors.push('La date est obligatoire');
        }

        if (!data.type_operation) {
            errors.push('Le type d\'opération est obligatoire');
        }

        if (!data.montant || parseFloat(data.montant) <= 0) {
            errors.push('Le montant doit être supérieur à 0');
        }

        if (!data.responsable || data.responsable.trim() === '') {
            errors.push('Le responsable est obligatoire');
        }

        return errors;
    }

    validateVersementData(data) {
        const errors = [];

        if (!data.date_versement) {
            errors.push('La date de versement est obligatoire');
        }

        if (!data.montant || parseFloat(data.montant) <= 0) {
            errors.push('Le montant doit être supérieur à 0');
        }

        if (!data.chef_production || data.chef_production.trim() === '') {
            errors.push('Le nom du chef de production est obligatoire');
        }

        return errors;
    }
}

// Instance globale du modèle
const financeModel = new FinanceModel();
