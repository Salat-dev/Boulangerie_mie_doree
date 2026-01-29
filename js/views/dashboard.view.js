// Vue du tableau de bord
const DashboardView = {
    async render() {
        const content = `
            <div class="dashboard">
                <!-- Statistiques principales -->
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-bread-slice"></i>
                        </div>
                        <div class="stat-details">
                            <div class="stat-label">Production Aujourd'hui</div>
                            <div class="stat-value" id="stat-production">0</div>
                            <div class="stat-change positive">
                                <i class="fas fa-arrow-up"></i>
                                <span>+12% cette semaine</span>
                            </div>
                        </div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-boxes"></i>
                        </div>
                        <div class="stat-details">
                            <div class="stat-label">Produits en Stock</div>
                            <div class="stat-value" id="stat-stock">0</div>
                            <div class="stat-change negative">
                                <i class="fas fa-exclamation-triangle"></i>
                                <span id="stat-stock-faible">0 faible</span>
                            </div>
                        </div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-truck"></i>
                        </div>
                        <div class="stat-details">
                            <div class="stat-label">Livraisons du Jour</div>
                            <div class="stat-value" id="stat-livraisons">0</div>
                            <div class="stat-change positive">
                                <i class="fas fa-check"></i>
                                <span>Toutes complétées</span>
                            </div>
                        </div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-money-bill-wave"></i>
                        </div>
                        <div class="stat-details">
                            <div class="stat-label">Recettes du Jour</div>
                            <div class="stat-value" id="stat-recettes">0 FCFA</div>
                            <div class="stat-change positive">
                                <i class="fas fa-arrow-up"></i>
                                <span>+8% par rapport à hier</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Graphiques et informations -->
                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 25px; margin-bottom: 25px;">
                    <!-- Graphique de production -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">
                                <i class="fas fa-chart-line"></i>
                                Production de la Semaine
                            </h2>
                        </div>
                        <div class="card-body">
                            <canvas id="productionChart" style="max-height: 300px;"></canvas>
                        </div>
                    </div>

                    <!-- Alertes de stock -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">
                                <i class="fas fa-exclamation-circle"></i>
                                Alertes Stock
                            </h2>
                        </div>
                        <div class="card-body">
                            <div id="stock-alerts">
                                <p style="text-align: center; color: var(--gray-dark); padding: 20px;">
                                    Chargement des alertes...
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Activités récentes et livreurs -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
                    <!-- Activités récentes -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">
                                <i class="fas fa-clock"></i>
                                Activités Récentes
                            </h2>
                        </div>
                        <div class="card-body">
                            <div id="recent-activities">
                                <div style="text-align: center; padding: 40px; color: var(--gray-dark);">
                                    <i class="fas fa-inbox" style="font-size: 48px; opacity: 0.3; margin-bottom: 15px;"></i>
                                    <p>Aucune activité récente</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Performance des livreurs -->
                    <div class="card">
                        <div class="card-header">
                            <h2 class="card-title">
                                <i class="fas fa-users"></i>
                                Top Livreurs du Mois
                            </h2>
                        </div>
                        <div class="card-body">
                            <div id="top-livreurs">
                                <div style="text-align: center; padding: 40px; color: var(--gray-dark);">
                                    <i class="fas fa-user-friends" style="font-size: 48px; opacity: 0.3; margin-bottom: 15px;"></i>
                                    <p>Aucune donnée disponible</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('contentArea').innerHTML = content;
        await this.loadData();
        this.initCharts();
    },

    async loadData() {
        try {
            // Charger les statistiques
            const stats = await db.getStats('production_pains');
            document.getElementById('stat-production').textContent = stats.today || 0;

            // Charger le stock
            const stocks = await stockModel.getStockMatieres();
            document.getElementById('stat-stock').textContent = stocks.length || 0;

            const stocksFaibles = await stockModel.getStocksFaibles();
            document.getElementById('stat-stock-faible').textContent = 
                `${stocksFaibles.length} ${stocksFaibles.length > 1 ? 'faibles' : 'faible'}`;

            // Afficher les alertes de stock
            this.displayStockAlerts(stocksFaibles);

            // Charger les livraisons
            const livraisons = await db.getStats('decharge_livreur');
            document.getElementById('stat-livraisons').textContent = livraisons.today || 0;

            // Calculer les recettes
            const recettes = await financeModel.calculerSoldeCaisse(
                new Date().toISOString().split('T')[0],
                new Date().toISOString().split('T')[0]
            );
            document.getElementById('stat-recettes').textContent = 
                `${Utils.formatCurrency(recettes.entrees)} FCFA`;

        } catch (error) {
            console.error('Erreur lors du chargement des données:', error);
            Utils.showToast('Erreur lors du chargement des données', 'error');
        }
    },

    displayStockAlerts(stocksFaibles) {
        const container = document.getElementById('stock-alerts');

        if (stocksFaibles.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 20px; color: var(--success);">
                    <i class="fas fa-check-circle" style="font-size: 48px; margin-bottom: 10px;"></i>
                    <p>Tous les stocks sont au niveau optimal</p>
                </div>
            `;
            return;
        }

        const html = stocksFaibles.map(stock => `
            <div style="padding: 12px; border-left: 3px solid var(--warning); background: rgba(243, 156, 18, 0.1); margin-bottom: 10px; border-radius: 6px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${stock.produit}</strong>
                        <div style="font-size: 12px; color: var(--gray-dark); margin-top: 4px;">
                            Stock: ${stock.quantite} ${stock.unite} / Seuil: ${stock.seuil_minimal} ${stock.unite}
                        </div>
                    </div>
                    <span class="badge badge-warning">
                        <i class="fas fa-exclamation-triangle"></i> Faible
                    </span>
                </div>
            </div>
        `).join('');

        container.innerHTML = html;
    },

    initCharts() {
        // Vérifier si Chart.js est disponible
        if (typeof Chart === 'undefined') {
            console.warn('Chart.js n\'est pas chargé');
            return;
        }

        const ctx = document.getElementById('productionChart');
        if (!ctx) return;

        // Données d'exemple pour le graphique
        const labels = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
        const data = {
            labels: labels,
            datasets: [
                {
                    label: 'Pains',
                    data: [650, 590, 800, 810, 560, 550, 400],
                    borderColor: '#5C3A21',
                    backgroundColor: 'rgba(92, 58, 33, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Pâtisseries',
                    data: [280, 320, 350, 390, 280, 300, 250],
                    borderColor: '#CFA766',
                    backgroundColor: 'rgba(207, 167, 102, 0.1)',
                    tension: 0.4
                }
            ]
        };

        new Chart(ctx, {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                    },
                    title: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
};
