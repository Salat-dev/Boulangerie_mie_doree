// Application principale
const App = {
    currentPage: 'dashboard',
    initialized: false,

    // Initialiser l'application
    async init() {
        if (this.initialized) return;

        console.log('🚀 Initialisation de BakeryPro...');

        try {
            // Initialiser la base de données
            await db.init();

            // Configurer la navigation
            this.setupNavigation();

            // Configurer les événements
            this.setupEvents();

            // Charger la page par défaut
            await this.navigate('dashboard');

            this.initialized = true;
            console.log('✅ BakeryPro initialisé avec succès');

            Utils.showToast('Application chargée avec succès', 'success');
        } catch (error) {
            console.error('❌ Erreur lors de l\'initialisation:', error);
            Utils.showToast('Erreur lors de l\'initialisation de l\'application', 'error');
        }
    },

    // Configuration de la navigation
    setupNavigation() {
        const menuItems = document.querySelectorAll('.menu-item');
        
        menuItems.forEach(item => {
            item.addEventListener('click', async (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                
                if (page) {
                    await this.navigate(page);
                }
            });
        });

        // Navigation depuis l'URL
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.substring(1);
            if (hash) {
                this.navigate(hash);
            }
        });
    },

    // Configuration des événements
    setupEvents() {
        // Toggle sidebar mobile
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const sidebar = document.getElementById('sidebar');
        
        if (mobileMenuToggle && sidebar) {
            mobileMenuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
        }

        // Toggle sidebar desktop
        const sidebarToggle = document.getElementById('sidebarToggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.style.width = sidebar.style.width === '80px' ? '280px' : '80px';
            });
        }

        // Fermer le sidebar au clic à l'extérieur (mobile)
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                const sidebar = document.getElementById('sidebar');
                const toggle = document.getElementById('mobileMenuToggle');
                
                if (sidebar && !sidebar.contains(e.target) && !toggle.contains(e.target)) {
                    sidebar.classList.remove('active');
                }
            }
        });

        // Gestion de la recherche
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.handleSearch(e.target.value);
            }, 500));
        }
    },

    // Navigation entre les pages
    async navigate(page) {
        if (this.currentPage === page) return;

        Utils.showLoader();

        try {
            // Mettre à jour la classe active dans le menu
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('data-page') === page) {
                    item.classList.add('active');
                }
            });

            // Mettre à jour le titre de la page
            const pageTitle = this.getPageTitle(page);
            document.getElementById('pageTitle').textContent = pageTitle;

            // Charger la vue correspondante
            await this.loadView(page);

            // Mettre à jour l'URL
            window.location.hash = page;

            this.currentPage = page;
        } catch (error) {
            console.error('Erreur lors de la navigation:', error);
            Utils.showToast('Erreur lors du chargement de la page', 'error');
        } finally {
            Utils.hideLoader();
        }
    },

    // Charger la vue
    async loadView(page) {
        const views = {
            'dashboard': DashboardView,
            'production-pains': ProductionView.renderPains,
            'production-patisseries': ProductionView.renderPatisseries,
            'production-individuelle': ProductionView.renderIndividuelle,
            'stock-matiere': StockView.renderStockMatieres,
            'suivi-hebdo-stock': StockView.renderSuiviHebdo,
            'inventaire-materiel': StockView.renderInventaire,
            'reception-commande': StockView.renderReceptionCommande,
            'bordereau-ravitaillement': DistributionView.renderBordereau,
            'decharge-livreur': DistributionView.renderDechargeLivreur,
            'fiche-mensuelle-livreur': DistributionView.renderFicheMensuelle,
            'recapitulatif-distribution': DistributionView.renderRecapitulatif,
            'registre-caisse': FinanceView.renderRegistreCaisse,
            'decharge-recettes': FinanceView.renderDechargeRecettes,
            'versement-directeur': FinanceView.renderVersementDirecteur,
            'decharge-achat': FinanceView.renderDechargeAchat,
            'consommation-carburant': FinanceView.renderConsommationCarburant,
            'contrat-livreur': DistributionView.renderContratLivreur,
            'parametres': this.renderParametres
        };

        const viewFunction = views[page];

        if (viewFunction) {
            if (typeof viewFunction === 'function') {
                if (viewFunction.constructor.name === 'AsyncFunction') {
                    await viewFunction.call(viewFunction.prototype || this);
                } else {
                    viewFunction.call(viewFunction.prototype || this);
                }
            } else if (viewFunction.render) {
                await viewFunction.render();
            }
        } else {
            this.renderNotFound();
        }
    },

    // Obtenir le titre de la page
    getPageTitle(page) {
        const titles = {
            'dashboard': 'Tableau de bord',
            'production-pains': 'Production Pains',
            'production-patisseries': 'Production Pâtisseries',
            'production-individuelle': 'Production Individuelle',
            'stock-matiere': 'Stock Matières Premières',
            'suivi-hebdo-stock': 'Suivi Hebdomadaire Stock',
            'inventaire-materiel': 'Inventaire Matériel',
            'reception-commande': 'Réception Commandes',
            'bordereau-ravitaillement': 'Bordereau Ravitaillement',
            'decharge-livreur': 'Décharge Livreur',
            'fiche-mensuelle-livreur': 'Fiche Mensuelle Livreur',
            'recapitulatif-distribution': 'Récapitulatif Distribution',
            'registre-caisse': 'Registre de Caisse',
            'decharge-recettes': 'Décharge Recettes',
            'versement-directeur': 'Versement Directeur',
            'decharge-achat': 'Décharge Achats',
            'consommation-carburant': 'Consommation Carburant',
            'contrat-livreur': 'Contrat Livreur',
            'parametres': 'Paramètres'
        };

        return titles[page] || 'Page';
    },

    // Gérer la recherche
    handleSearch(query) {
        console.log('Recherche:', query);
        // TODO: Implémenter la logique de recherche
    },

    // Render page 404
    renderNotFound() {
        const content = `
            <div class="card" style="text-align: center; padding: 60px;">
                <i class="fas fa-exclamation-triangle" style="font-size: 80px; color: var(--warning); margin-bottom: 20px;"></i>
                <h1 style="color: var(--primary-brown); margin-bottom: 15px;">Page non trouvée</h1>
                <p style="color: var(--gray-dark); margin-bottom: 30px;">
                    La page que vous recherchez n'existe pas ou a été déplacée.
                </p>
                <button class="btn btn-primary" onclick="App.navigate('dashboard')">
                    <i class="fas fa-home"></i>
                    Retour au tableau de bord
                </button>
            </div>
        `;

        document.getElementById('contentArea').innerHTML = content;
    },

    // Render paramètres
    renderParametres() {
        const content = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-cog"></i>
                        Paramètres de l'Application
                    </h2>
                </div>
                <div class="card-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Nom de l'entreprise</label>
                            <input type="text" class="form-control" value="BakeryPro" id="entreprise-nom">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Devise</label>
                            <select class="form-control form-select" id="devise">
                                <option selected>FCFA</option>
                                <option>EUR</option>
                                <option>USD</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Format de date</label>
                            <select class="form-control form-select" id="date-format">
                                <option selected>DD/MM/YYYY</option>
                                <option>MM/DD/YYYY</option>
                                <option>YYYY-MM-DD</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Langue</label>
                            <select class="form-control form-select" id="langue">
                                <option selected>Français</option>
                                <option>English</option>
                            </select>
                        </div>
                    </div>

                    <h3 style="margin: 30px 0 20px; color: var(--primary-brown);">
                        <i class="fas fa-database"></i> Configuration Supabase
                    </h3>

                    <div class="form-group">
                        <label class="form-label">URL Supabase</label>
                        <input type="text" class="form-control" id="supabase-url" 
                               placeholder="https://votre-projet.supabase.co">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Clé Anonyme Supabase</label>
                        <input type="password" class="form-control" id="supabase-key" 
                               placeholder="Votre clé anonyme">
                    </div>

                    <div style="padding: 15px; background: rgba(52, 152, 219, 0.1); border-left: 4px solid var(--info); border-radius: 6px; margin: 20px 0;">
                        <h4 style="color: var(--info); margin-bottom: 10px;">
                            <i class="fas fa-info-circle"></i> Comment configurer Supabase
                        </h4>
                        <ol style="margin: 0; padding-left: 20px; color: var(--gray-dark);">
                            <li>Créez un compte sur <a href="https://supabase.com" target="_blank">supabase.com</a></li>
                            <li>Créez un nouveau projet</li>
                            <li>Allez dans Settings > API</li>
                            <li>Copiez votre URL et votre anon/public key</li>
                            <li>Collez-les dans les champs ci-dessus et enregistrez</li>
                        </ol>
                    </div>

                    <div style="display: flex; gap: 15px; margin-top: 30px;">
                        <button class="btn btn-primary" onclick="App.saveSettings()">
                            <i class="fas fa-save"></i>
                            Enregistrer les paramètres
                        </button>
                        <button class="btn btn-outline" onclick="App.testConnection()">
                            <i class="fas fa-plug"></i>
                            Tester la connexion
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('contentArea').innerHTML = content;
    },

    // Sauvegarder les paramètres
    saveSettings() {
        const settings = {
            entrepriseNom: document.getElementById('entreprise-nom').value,
            devise: document.getElementById('devise').value,
            dateFormat: document.getElementById('date-format').value,
            langue: document.getElementById('langue').value,
            supabaseUrl: document.getElementById('supabase-url').value,
            supabaseKey: document.getElementById('supabase-key').value
        };

        // Sauvegarder dans le localStorage
        localStorage.setItem('bakeryProSettings', JSON.stringify(settings));

        Utils.showToast('Paramètres enregistrés avec succès', 'success');
    },

    // Tester la connexion Supabase
    async testConnection() {
        Utils.showLoader();

        try {
            const url = document.getElementById('supabase-url').value;
            const key = document.getElementById('supabase-key').value;

            if (!url || !key) {
                Utils.showToast('Veuillez remplir l\'URL et la clé', 'warning');
                return;
            }

            const testClient = supabase.createClient(url, key);
            const { data, error } = await testClient.from('production_pains').select('count');

            if (error) throw error;

            Utils.showToast('Connexion réussie à Supabase !', 'success');
        } catch (error) {
            console.error('Erreur de connexion:', error);
            Utils.showToast('Échec de la connexion. Vérifiez vos identifiants.', 'error');
        } finally {
            Utils.hideLoader();
        }
    }
};

// Initialiser l'application au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Exporter pour utilisation globale
window.App = App;
