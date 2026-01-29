// Vues de production
const ProductionView = {
    renderPains() {
        const content = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-bread-slice"></i>
                        Production de Pains
                    </h2>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="ProductionView.openAddModal('pains')">
                            <i class="fas fa-plus"></i>
                            Nouvelle Production
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Responsable</th>
                                    <th>Service</th>
                                    <th>Produit</th>
                                    <th>Quantité</th>
                                    <th>Conforme</th>
                                    <th>Perte</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody id="productions-table-body">
                                <tr>
                                    <td colspan="8" style="text-align: center; padding: 40px; color: var(--gray-dark);">
                                        <i class="fas fa-inbox" style="font-size: 48px; opacity: 0.3; display: block; margin-bottom: 15px;"></i>
                                        Aucune production enregistrée
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('contentArea').innerHTML = content;
        this.loadProductions('pains');
    },

    renderPatisseries() {
        const content = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-birthday-cake"></i>
                        Production de Pâtisseries
                    </h2>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="ProductionView.openAddModal('patisseries')">
                            <i class="fas fa-plus"></i>
                            Nouvelle Production
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Responsable</th>
                                    <th>Service</th>
                                    <th>Produit</th>
                                    <th>Quantité</th>
                                    <th>Conforme</th>
                                    <th>Perte</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody id="productions-table-body">
                                <tr>
                                    <td colspan="8" style="text-align: center; padding: 40px; color: var(--gray-dark);">
                                        <i class="fas fa-inbox" style="font-size: 48px; opacity: 0.3; display: block; margin-bottom: 15px;"></i>
                                        Aucune production enregistrée
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('contentArea').innerHTML = content;
        this.loadProductions('patisseries');
    },

    renderIndividuelle() {
        document.getElementById('contentArea').innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-clipboard-list"></i>
                        Production Individuelle
                    </h2>
                </div>
                <div class="card-body">
                    <p>Module en développement...</p>
                </div>
            </div>
        `;
    },

    async loadProductions(type) {
        // Charger et afficher les productions
        try {
            const productions = type === 'pains' 
                ? await productionModel.getProductionsPain()
                : await productionModel.getProductionsPatisserie();

            // Afficher dans le tableau
            // TODO: Implémenter l'affichage
        } catch (error) {
            console.error('Erreur lors du chargement:', error);
        }
    },

    openAddModal(type) {
        const produits = type === 'pains' ? PRODUCT_TYPES.pains : PRODUCT_TYPES.patisseries;
        
        const modalContent = `
            <form id="productionForm">
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label required">Date de production</label>
                        <input type="date" class="form-control" name="date_production" 
                               value="${Utils.getTodayDate()}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label required">Service</label>
                        <select class="form-control form-select" name="service" required>
                            ${SERVICES.map(s => `<option value="${s}">${s}</option>`).join('')}
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label required">Responsable</label>
                    <input type="text" class="form-control" name="responsable" required>
                </div>
                <div class="form-group">
                    <label class="form-label required">Produit</label>
                    <select class="form-control form-select" name="produit" required>
                        ${produits.map(p => `<option value="${p}">${p}</option>`).join('')}
                    </select>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label required">Quantité produite</label>
                        <input type="number" class="form-control" name="quantite_produite" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Quantité conforme</label>
                        <input type="number" class="form-control" name="quantite_conforme">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Perte</label>
                        <input type="number" class="form-control" name="perte">
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Observations</label>
                    <textarea class="form-control" name="observations"></textarea>
                </div>
            </form>
        `;

        Utils.createModal(
            `Nouvelle Production - ${type === 'pains' ? 'Pains' : 'Pâtisseries'}`,
            modalContent,
            [
                {
                    label: 'Annuler',
                    class: 'btn-outline',
                    onclick: "Utils.closeModal('dynamicModal')"
                },
                {
                    label: 'Enregistrer',
                    class: 'btn-primary',
                    icon: 'fas fa-save',
                    onclick: `ProductionView.saveProduction('${type}')`
                }
            ]
        );
    },

    async saveProduction(type) {
        const form = document.getElementById('productionForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        try {
            Utils.showLoader();

            if (type === 'pains') {
                await productionModel.createProductionPain(data);
            } else {
                await productionModel.createProductionPatisserie(data);
            }

            Utils.hideLoader();
            Utils.closeModal('dynamicModal');
            Utils.showToast('Production enregistrée avec succès', 'success');
            
            // Recharger la vue
            type === 'pains' ? this.renderPains() : this.renderPatisseries();
        } catch (error) {
            Utils.hideLoader();
            Utils.showToast('Erreur lors de l\'enregistrement', 'error');
        }
    }
};
