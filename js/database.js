// Gestionnaire de base de données avec Supabase
class Database {
    constructor() {
        this.supabase = null;
        this.initialized = false;
    }

    // Initialiser la connexion à Supabase
    async init() {
        try {
            if (!SUPABASE_CONFIG.url || !SUPABASE_CONFIG.anonKey) {
                console.warn('Configuration Supabase manquante. Utilisation du mode démonstration.');
                this.initialized = false;
                return false;
            }

            this.supabase = supabase.createClient(
                SUPABASE_CONFIG.url,
                SUPABASE_CONFIG.anonKey
            );
            
            this.initialized = true;
            console.log('Connexion à Supabase établie');
            return true;
        } catch (error) {
            console.error('Erreur d\'initialisation Supabase:', error);
            this.initialized = false;
            return false;
        }
    }

    // Méthodes CRUD génériques
    async getAll(table, options = {}) {
        if (!this.initialized) return this.getMockData(table);

        try {
            let query = this.supabase.from(table).select('*');
            
            if (options.filter) {
                Object.keys(options.filter).forEach(key => {
                    query = query.eq(key, options.filter[key]);
                });
            }
            
            if (options.orderBy) {
                query = query.order(options.orderBy, { ascending: options.ascending !== false });
            }
            
            if (options.limit) {
                query = query.limit(options.limit);
            }

            const { data, error } = await query;
            
            if (error) throw error;
            return data;
        } catch (error) {
            console.error(`Erreur lors de la récupération de ${table}:`, error);
            throw error;
        }
    }

    async getById(table, id) {
        if (!this.initialized) return null;

        try {
            const { data, error } = await this.supabase
                .from(table)
                .select('*')
                .eq('id', id)
                .single();
            
            if (error) throw error;
            return data;
        } catch (error) {
            console.error(`Erreur lors de la récupération de l'enregistrement ${id}:`, error);
            throw error;
        }
    }

    async create(table, data) {
        if (!this.initialized) {
            console.log('Mode démonstration - Données simulées:', data);
            return { ...data, id: Date.now() };
        }

        try {
            const { data: result, error } = await this.supabase
                .from(table)
                .insert([data])
                .select()
                .single();
            
            if (error) throw error;
            return result;
        } catch (error) {
            console.error(`Erreur lors de la création dans ${table}:`, error);
            throw error;
        }
    }

    async update(table, id, data) {
        if (!this.initialized) {
            console.log('Mode démonstration - Mise à jour simulée:', data);
            return data;
        }

        try {
            const { data: result, error } = await this.supabase
                .from(table)
                .update(data)
                .eq('id', id)
                .select()
                .single();
            
            if (error) throw error;
            return result;
        } catch (error) {
            console.error(`Erreur lors de la mise à jour de ${table}:`, error);
            throw error;
        }
    }

    async delete(table, id) {
        if (!this.initialized) {
            console.log('Mode démonstration - Suppression simulée');
            return true;
        }

        try {
            const { error } = await this.supabase
                .from(table)
                .delete()
                .eq('id', id);
            
            if (error) throw error;
            return true;
        } catch (error) {
            console.error(`Erreur lors de la suppression de ${table}:`, error);
            throw error;
        }
    }

    // Requêtes spécifiques
    async query(table, queryFn) {
        if (!this.initialized) return [];

        try {
            const query = this.supabase.from(table).select('*');
            const result = await queryFn(query);
            
            if (result.error) throw result.error;
            return result.data;
        } catch (error) {
            console.error(`Erreur lors de la requête sur ${table}:`, error);
            throw error;
        }
    }

    // Statistiques et agrégations
    async getStats(table, dateField = 'created_at') {
        if (!this.initialized) return this.getMockStats();

        try {
            const today = new Date().toISOString().split('T')[0];
            const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
            const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

            const [todayData, weekData, monthData, totalData] = await Promise.all([
                this.supabase.from(table).select('*', { count: 'exact' }).gte(dateField, today),
                this.supabase.from(table).select('*', { count: 'exact' }).gte(dateField, weekAgo),
                this.supabase.from(table).select('*', { count: 'exact' }).gte(dateField, monthAgo),
                this.supabase.from(table).select('*', { count: 'exact' })
            ]);

            return {
                today: todayData.count || 0,
                week: weekData.count || 0,
                month: monthData.count || 0,
                total: totalData.count || 0
            };
        } catch (error) {
            console.error(`Erreur lors du calcul des statistiques:`, error);
            return this.getMockStats();
        }
    }

    // Données de démonstration
    getMockData(table) {
        const mockData = {
            production_pains: [
                {
                    id: 1,
                    date: '2026-01-29',
                    responsable: 'Jean Dupont',
                    service: 'Matin',
                    produit: 'Baguette',
                    quantite: 150,
                    created_at: new Date().toISOString()
                }
            ],
            stock_matieres: [
                {
                    id: 1,
                    produit: 'Farine',
                    quantite: 500,
                    unite: 'Kg',
                    seuil_minimal: 100,
                    created_at: new Date().toISOString()
                }
            ]
        };

        return mockData[table] || [];
    }

    getMockStats() {
        return {
            today: 12,
            week: 78,
            month: 324,
            total: 1250
        };
    }
}

// Instance globale de la base de données
const db = new Database();

// Initialiser la base de données au chargement
document.addEventListener('DOMContentLoaded', async () => {
    await db.init();
});
