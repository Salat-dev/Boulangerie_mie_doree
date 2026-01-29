// Modèle pour la gestion de la production
class ProductionModel {
    constructor() {
        this.tablePains = 'production_pains';
        this.tablePatisseries = 'production_patisseries';
        this.tableIndividuelle = 'production_individuelle';
    }

    // Production de pains
    async createProductionPain(data) {
        const production = {
            date_production: data.date_production,
            responsable: data.responsable,
            service: data.service,
            produit: data.produit,
            quantite_produite: parseInt(data.quantite_produite),
            quantite_conforme: parseInt(data.quantite_conforme || data.quantite_produite),
            perte: parseInt(data.perte || 0),
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tablePains, production);
    }

    async getProductionsPain(filters = {}) {
        const options = {
            orderBy: 'date_production',
            ascending: false
        };

        if (filters.date) {
            options.filter = { date_production: filters.date };
        }

        return await db.getAll(this.tablePains, options);
    }

    async updateProductionPain(id, data) {
        return await db.update(this.tablePains, id, data);
    }

    async deleteProductionPain(id) {
        return await db.delete(this.tablePains, id);
    }

    // Production de pâtisseries
    async createProductionPatisserie(data) {
        const production = {
            date_production: data.date_production,
            responsable: data.responsable,
            service: data.service,
            produit: data.produit,
            quantite_produite: parseInt(data.quantite_produite),
            quantite_conforme: parseInt(data.quantite_conforme || data.quantite_produite),
            perte: parseInt(data.perte || 0),
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tablePatisseries, production);
    }

    async getProductionsPatisserie(filters = {}) {
        const options = {
            orderBy: 'date_production',
            ascending: false
        };

        if (filters.date) {
            options.filter = { date_production: filters.date };
        }

        return await db.getAll(this.tablePatisseries, options);
    }

    async updateProductionPatisserie(id, data) {
        return await db.update(this.tablePatisseries, id, data);
    }

    async deleteProductionPatisserie(id) {
        return await db.delete(this.tablePatisseries, id);
    }

    // Production individuelle
    async createProductionIndividuelle(data) {
        const production = {
            date_production: data.date_production,
            responsable: data.responsable,
            produit: data.produit,
            quantite_produite: parseInt(data.quantite_produite),
            quantite_conforme: parseInt(data.quantite_conforme || data.quantite_produite),
            perte: parseInt(data.perte || 0),
            matieres_premieres: JSON.stringify(data.matieres_premieres || []),
            observations: data.observations || '',
            created_at: new Date().toISOString()
        };

        return await db.create(this.tableIndividuelle, production);
    }

    async getProductionsIndividuelle(filters = {}) {
        const options = {
            orderBy: 'date_production',
            ascending: false
        };

        if (filters.responsable) {
            options.filter = { responsable: filters.responsable };
        }

        return await db.getAll(this.tableIndividuelle, options);
    }

    // Statistiques de production
    async getStatistiquesProduction(startDate, endDate) {
        try {
            const [pains, patisseries] = await Promise.all([
                db.query(this.tablePains, query => 
                    query
                        .gte('date_production', startDate)
                        .lte('date_production', endDate)
                ),
                db.query(this.tablePatisseries, query => 
                    query
                        .gte('date_production', startDate)
                        .lte('date_production', endDate)
                )
            ]);

            // Calculer les totaux
            const totalPains = pains.reduce((sum, p) => sum + (p.quantite_produite || 0), 0);
            const totalPatisseries = patisseries.reduce((sum, p) => sum + (p.quantite_produite || 0), 0);
            const totalPertePains = pains.reduce((sum, p) => sum + (p.perte || 0), 0);
            const totalPertePatisseries = patisseries.reduce((sum, p) => sum + (p.perte || 0), 0);

            return {
                pains: {
                    total: totalPains,
                    perte: totalPertePains,
                    tauxPerte: totalPains > 0 ? ((totalPertePains / totalPains) * 100).toFixed(2) : 0
                },
                patisseries: {
                    total: totalPatisseries,
                    perte: totalPertePatisseries,
                    tauxPerte: totalPatisseries > 0 ? ((totalPertePatisseries / totalPatisseries) * 100).toFixed(2) : 0
                },
                total: {
                    production: totalPains + totalPatisseries,
                    perte: totalPertePains + totalPertePatisseries
                }
            };
        } catch (error) {
            console.error('Erreur lors du calcul des statistiques:', error);
            return null;
        }
    }

    // Production par produit
    async getProductionParProduit(produit, startDate, endDate) {
        try {
            const productions = await db.query(this.tablePains, query =>
                query
                    .eq('produit', produit)
                    .gte('date_production', startDate)
                    .lte('date_production', endDate)
            );

            return productions;
        } catch (error) {
            console.error('Erreur lors de la récupération par produit:', error);
            return [];
        }
    }

    // Validation des données
    validateProductionData(data) {
        const errors = [];

        if (!data.date_production) {
            errors.push('La date de production est obligatoire');
        }

        if (!data.responsable || data.responsable.trim() === '') {
            errors.push('Le nom du responsable est obligatoire');
        }

        if (!data.produit || data.produit.trim() === '') {
            errors.push('Le nom du produit est obligatoire');
        }

        if (!data.quantite_produite || parseInt(data.quantite_produite) <= 0) {
            errors.push('La quantité produite doit être supérieure à 0');
        }

        if (data.quantite_conforme && parseInt(data.quantite_conforme) > parseInt(data.quantite_produite)) {
            errors.push('La quantité conforme ne peut pas être supérieure à la quantité produite');
        }

        return errors;
    }
}

// Instance globale du modèle
const productionModel = new ProductionModel();
