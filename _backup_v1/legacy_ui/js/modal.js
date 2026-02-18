export class Modal {
    constructor() {
        this.overlay = null;
        this.container = null;
    }

    create(title, content, onSave) {
        this.remove(); // Clean up existing

        this.overlay = document.createElement('div');
        this.overlay.className = 'modal-overlay';
        Object.assign(this.overlay.style, {
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
            opacity: 0, transition: 'opacity 0.2s ease'
        });

        const modal = document.createElement('div');
        modal.className = 'modal-card card';
        Object.assign(modal.style, {
            width: '500px', maxWidth: '90%', maxHeight: '90vh', overflowY: 'auto',
            transform: 'scale(0.95)', transition: 'transform 0.2s ease'
        });

        modal.innerHTML = `
            <div class="flex justify-between items-center mb-4 pb-2 border-b border-white/10">
                <h3 class="font-bold text-lg">${title}</h3>
                <button class="btn-icon" id="modal-close"><i data-lucide="x"></i></button>
            </div>
            <div class="modal-body mb-4">
                ${content}
            </div>
            <div class="flex justify-end gap-2 pt-2 border-t border-white/10">
                <button class="btn btn-secondary" id="modal-cancel">Cancel</button>
                <button class="btn btn-primary" id="modal-save">Save</button>
            </div>
        `;

        this.overlay.appendChild(modal);
        document.body.appendChild(this.overlay);

        // Re-init icons in modal
        if (window.lucide) lucide.createIcons();

        // Animate in
        requestAnimationFrame(() => {
            this.overlay.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        });

        // Event Listeners
        const close = () => this.remove();
        this.overlay.querySelector('#modal-close').onclick = close;
        this.overlay.querySelector('#modal-cancel').onclick = close;
        this.overlay.querySelector('#modal-save').onclick = () => {
            if (onSave()) close();
        };
        this.overlay.onclick = (e) => {
            if (e.target === this.overlay) close();
        };
    }

    remove() {
        if (this.overlay) {
            this.overlay.style.opacity = '0';
            setTimeout(() => {
                if (this.overlay && this.overlay.parentNode) {
                    this.overlay.parentNode.removeChild(this.overlay);
                }
                this.overlay = null;
            }, 200);
        }
    }
}

export const modal = new Modal();
