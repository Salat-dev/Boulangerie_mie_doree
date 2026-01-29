// Fonctions utilitaires
const Utils = {
    // Formater la devise
    formatCurrency(amount) {
        return new Intl.NumberFormat('fr-FR', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    },

    // Formater la date
    formatDate(date, format = 'DD/MM/YYYY') {
        if (!date) return '';
        
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        
        return format
            .replace('DD', day)
            .replace('MM', month)
            .replace('YYYY', year);
    },

    // Formater l'heure
    formatTime(date) {
        if (!date) return '';
        
        const d = new Date(date);
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        
        return `${hours}:${minutes}`;
    },

    // Obtenir la date du jour
    getTodayDate() {
        return new Date().toISOString().split('T')[0];
    },

    // Obtenir le début de la semaine
    getWeekStart() {
        const today = new Date();
        const first = today.getDate() - today.getDay() + 1;
        const monday = new Date(today.setDate(first));
        return monday.toISOString().split('T')[0];
    },

    // Obtenir la fin de la semaine
    getWeekEnd() {
        const today = new Date();
        const first = today.getDate() - today.getDay() + 1;
        const sunday = new Date(today.setDate(first + 6));
        return sunday.toISOString().split('T')[0];
    },

    // Obtenir le début du mois
    getMonthStart() {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
    },

    // Obtenir la fin du mois
    getMonthEnd() {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];
    },

    // Afficher un toast de notification
    showToast(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const icons = {
            success: 'fa-check-circle',
            error: 'fa-times-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas ${icons[type]} toast-icon"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },

    // Afficher le loader
    showLoader() {
        const loader = document.getElementById('loadingOverlay');
        if (loader) {
            loader.classList.add('active');
        }
    },

    // Masquer le loader
    hideLoader() {
        const loader = document.getElementById('loadingOverlay');
        if (loader) {
            loader.classList.remove('active');
        }
    },

    // Confirmer une action
    async confirm(message) {
        return new Promise((resolve) => {
            const result = window.confirm(message);
            resolve(result);
        });
    },

    // Créer un modal
    createModal(title, content, actions = []) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay active';
        overlay.id = 'dynamicModal';

        const actionsHtml = actions.map(action => `
            <button class="btn ${action.class || 'btn-primary'}" 
                    onclick="${action.onclick}"
                    ${action.id ? `id="${action.id}"` : ''}>
                ${action.icon ? `<i class="${action.icon}"></i>` : ''}
                ${action.label}
            </button>
        `).join('');

        overlay.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h2 class="modal-title">${title}</h2>
                    <button class="modal-close" onclick="Utils.closeModal('dynamicModal')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                ${actions.length > 0 ? `
                    <div class="modal-footer">
                        ${actionsHtml}
                    </div>
                ` : ''}
            </div>
        `;

        document.body.appendChild(overlay);

        // Fermer au clic sur l'overlay
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeModal('dynamicModal');
            }
        });

        return overlay;
    },

    // Fermer un modal
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        }
    },

    // Valider un email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Valider un téléphone
    validatePhone(phone) {
        const re = /^[0-9]{9,}$/;
        return re.test(phone.replace(/\s/g, ''));
    },

    // Générer un ID unique
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Exporter en CSV
    exportToCSV(data, filename) {
        if (!data || data.length === 0) {
            this.showToast('Aucune donnée à exporter', 'warning');
            return;
        }

        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => 
                headers.map(header => 
                    JSON.stringify(row[header] || '')
                ).join(',')
            )
        ].join('\n');

        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${filename}_${this.getTodayDate()}.csv`;
        link.click();

        this.showToast('Export CSV réussi', 'success');
    },

    // Imprimer
    print(elementId) {
        const element = document.getElementById(elementId);
        if (!element) {
            this.showToast('Élément à imprimer non trouvé', 'error');
            return;
        }

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Impression - BakeryPro</title>
                <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Work+Sans:wght@400;500&display=swap" rel="stylesheet">
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body { font-family: 'Work Sans', sans-serif; padding: 20px; }
                    h1, h2, h3 { font-family: 'Montserrat', sans-serif; color: #5C3A21; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
                    th { background: #5C3A21; color: white; }
                    @media print {
                        button { display: none; }
                    }
                </style>
            </head>
            <body>
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="color: #5C3A21;">BakeryPro</h1>
                    <p style="color: #CFA766;">Système de Gestion de Boulangerie</p>
                </div>
                ${element.innerHTML}
                <div style="margin-top: 30px; text-align: center; color: #666;">
                    <p>Imprimé le ${this.formatDate(new Date())} à ${this.formatTime(new Date())}</p>
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
        
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 500);
    },

    // Calculer le pourcentage
    calculatePercentage(value, total) {
        if (total === 0) return 0;
        return ((value / total) * 100).toFixed(2);
    },

    // Débounce pour limiter les appels de fonction
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Sanitize HTML pour éviter les injections XSS
    sanitizeHTML(str) {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    },

    // Générer une couleur aléatoire
    randomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    },

    // Copier dans le presse-papier
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast('Copié dans le presse-papier', 'success');
        } catch (err) {
            console.error('Erreur lors de la copie:', err);
            this.showToast('Erreur lors de la copie', 'error');
        }
    },

    // Calculer la différence en jours entre deux dates
    daysDifference(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const diffTime = Math.abs(d2 - d1);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    },

    // Formater un nombre avec des espaces
    formatNumber(num) {
        return new Intl.NumberFormat('fr-FR').format(num);
    },

    // Obtenir le nom du mois
    getMonthName(monthIndex) {
        const months = [
            'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
            'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
        ];
        return months[monthIndex];
    },

    // Obtenir le numéro de semaine
    getWeekNumber(date) {
        const d = new Date(date);
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() + 4 - (d.getDay() || 7));
        const yearStart = new Date(d.getFullYear(), 0, 1);
        return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    }
};

// Gestion des erreurs globales
window.addEventListener('error', (e) => {
    console.error('Erreur globale:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Promise rejetée:', e.reason);
});
