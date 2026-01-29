// Vues de stock
const StockView = {
    renderStockMatieres() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-boxes"></i>
                        Stock Matières Premières
                    </h2>
                    <div class="card-actions">
                        <button class="btn btn-primary">
                            <i class="fas fa-plus"></i>
                            Ajouter Matière
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderSuiviHebdo() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-calendar-week"></i>
                        Suivi Hebdomadaire Stock
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderInventaire() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-tools"></i>
                        Inventaire Matériel
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderReceptionCommande() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-truck-loading"></i>
                        Réception de Commandes
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    }
};

// Vues de distribution
const DistributionView = {
    renderBordereau() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-shipping-fast"></i>
                        Bordereau de Ravitaillement
                    </h2>
                    <div class="card-actions">
                        <button class="btn btn-primary">
                            <i class="fas fa-plus"></i>
                            Nouveau Bordereau
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderDechargeLivreur() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-file-signature"></i>
                        Décharge Livreur
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderFicheMensuelle() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-calendar-alt"></i>
                        Fiche Mensuelle Livreur
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderRecapitulatif() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-chart-bar"></i>
                        Récapitulatif Distribution
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderContratLivreur() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-id-card"></i>
                        Contrat Livreur
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    }
};

// Vues de finances
const FinanceView = {
    renderRegistreCaisse() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-cash-register"></i>
                        Registre de Caisse
                    </h2>
                    <div class="card-actions">
                        <button class="btn btn-primary">
                            <i class="fas fa-plus"></i>
                            Nouvelle Opération
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderDechargeRecettes() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-money-bill-wave"></i>
                        Décharge Recettes
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderVersementDirecteur() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-hand-holding-usd"></i>
                        Versement Directeur
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderDechargeAchat() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-receipt"></i>
                        Décharge Achats
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    renderConsommationCarburant() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-gas-pump"></i>
                        Consommation Carburant
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    }
};
