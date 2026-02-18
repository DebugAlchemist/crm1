import { store } from '../store.js';
import { Modal } from '../modal.js';

export const DealsView = {
    title: 'Deals Pipeline',
    render: () => {
        const deals = store.getDeals();
        const stages = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won'];

        // Helper to get stage totals
        const getStageTotal = (dealList) => dealList.reduce((sum, d) => sum + d.value, 0);

        return `
            <div class="flex justify-between items-center mb-4">
                <div class="flex gap-2">
                    <button class="btn btn-secondary active">Kanban</button>
                    <button class="btn btn-secondary">List</button>
                </div>
                <button class="btn btn-primary" onclick="createNewDeal()">
                    <i data-lucide="plus"></i> New Deal
                </button>
            </div>
            
            <div class="kanban-board" id="kanban-board" style="display: flex; gap: var(--spacing-md); overflow-x: auto; padding-bottom: var(--spacing-md); min-height: calc(100vh - 200px);">
                ${stages.map((stage) => {
            const stageDeals = deals.filter(d => d.stage === stage);
            const totalValue = getStageTotal(stageDeals);
            const stageId = stage.replace(/\s+/g, '-').toLowerCase();

            return `
                        <div class="kanban-column" 
                             data-stage="${stage}"
                             id="col-${stageId}"
                             style="min-width: 280px; width: 300px; background: var(--bg-panel); border-radius: var(--radius-lg); padding: var(--spacing-sm); display: flex; flex-direction: column;">
                            
                            <div class="column-header flex justify-between items-center p-2 mb-2 pointer-events-none">
                                <span class="font-bold text-sm uppercase text-secondary">${stage}</span>
                                <span class="text-xs text-secondary">${stageDeals.length}</span>
                            </div>
                            
                            <div class="column-content flex flex-col gap-2 flex-1 transition-colors duration-200" style="min-height: 100px;">
                                ${stageDeals.map(d => `
                                    <div class="card deal-card p-3 cursor-grab hover:border-primary transition-all active:cursor-grabbing relative group" 
                                         draggable="true" 
                                         data-deal-id="${d.id}"
                                         style="background: var(--bg-card);">
                                        
                                        <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                             <button class="btn-icon text-xs text-danger" style="width:20px;height:20px;" onclick="event.stopPropagation(); deleteDeal('${d.id}')">
                                                <i data-lucide="x" size="12"></i>
                                             </button>
                                        </div>

                                        <div class="flex justify-between mb-2 pointer-events-none">
                                            <span class="badge badge-neutral text-xs">${d.client}</span>
                                            <span class="text-xs text-secondary">${d.expectedClose}</span>
                                        </div>
                                        <h4 class="mb-2 text-sm pointer-events-none">${d.title}</h4>
                                        <div class="flex justify-between items-center mt-2 pointer-events-none">
                                            <span class="font-bold text-success">$${d.value.toLocaleString()}</span>
                                            <div class="flex items-center gap-1 text-xs text-secondary">
                                                <i data-lucide="activity" size="12"></i> ${d.probability}%
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                                ${stageDeals.length === 0 ? '<div class="empty-state text-center p-4 text-secondary text-sm border border-dashed border-opacity-10 rounded pointer-events-none">No deals</div>' : ''}
                            </div>
                            
                            <div class="column-footer p-2 mt-2 border-t border-opacity-10 pointer-events-none">
                                <div class="flex justify-between text-xs font-bold">
                                    <span>Total</span>
                                    <span>$${totalValue.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    `;
        }).join('')}
            </div>
             <style>.group:hover .group-hover\\:opacity-100 { opacity: 1; }</style>
        `;
    },
    afterRender: () => {
        lucide.createIcons();

        // --- Store Subscription ---
        const unsubscribe = store.subscribe(() => {
            if (window.location.hash === '#/deals') {
                const root = document.getElementById('router-outlet');
                if (root) {
                    // Quick re-render. Note: this resets scroll and kills active drags if triggered mid-drag (which shouldn't happen unless external update)
                    root.innerHTML = DealsView.render();
                    DealsView.afterRender();
                }
            }
        });

        // --- Drag and Drop Logic ---
        const board = document.getElementById('kanban-board');
        let draggedItem = null;

        if (board) {
            board.addEventListener('dragstart', (e) => {
                const card = e.target.closest('.deal-card');
                if (card) {
                    draggedItem = card;
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', card.dataset.dealId);
                    // Add dragging class with slight delay to ensure ghost image is captured first
                    setTimeout(() => card.classList.add('dragging'), 0);
                }
            });

            board.addEventListener('dragend', (e) => {
                if (draggedItem) {
                    draggedItem.classList.remove('dragging');
                    draggedItem = null;
                }
                // Cleanup drag-over styles
                document.querySelectorAll('.kanban-column').forEach(col => {
                    col.classList.remove('drag-over');
                });
            });

            board.addEventListener('dragover', (e) => {
                e.preventDefault(); // Required for drop
                e.dataTransfer.dropEffect = 'move';

                const column = e.target.closest('.kanban-column');
                if (column) {
                    column.classList.add('drag-over');
                }
            });

            board.addEventListener('dragleave', (e) => {
                const column = e.target.closest('.kanban-column');
                if (column) {
                    column.classList.remove('drag-over');
                }
            });

            board.addEventListener('drop', (e) => {
                e.preventDefault();
                const column = e.target.closest('.kanban-column');
                if (column) {
                    column.classList.remove('drag-over');
                    const dealId = e.dataTransfer.getData('text/plain');
                    const newStage = column.dataset.stage;

                    if (dealId && newStage) {
                        // This updates the store, which triggers the subscription, which acts as a re-render
                        store.updateDealStage(dealId, newStage);
                    }
                }
            });
        }

        // --- Existing Modal Logic ---
        window.createNewDeal = () => {
            if (typeof Modal !== 'undefined') {
                const modal = new Modal();
                modal.create('New Deal', `
                    <div class="input-group">
                        <label class="input-label">Title</label>
                        <input type="text" id="d-title" class="input-field" placeholder="Deal Name">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Client</label>
                        <input type="text" id="d-client" class="input-field" placeholder="Client Name">
                    </div>
                    <div class="flex gap-4">
                        <div class="input-group w-full">
                            <label class="input-label">Value ($)</label>
                            <input type="number" id="d-value" class="input-field" placeholder="0.00">
                        </div>
                        <div class="input-group w-full">
                            <label class="input-label">Probability (%)</label>
                            <input type="number" id="d-prob" class="input-field" value="50" min="0" max="100">
                        </div>
                    </div>
                    <div class="flex gap-4">
                         <div class="input-group w-full">
                            <label class="input-label">Stage</label>
                            <select id="d-stage" class="input-field">
                                <option value="Lead">Lead</option>
                                <option value="Qualified">Qualified</option>
                                <option value="Proposal">Proposal</option>
                                <option value="Negotiation">Negotiation</option>
                                <option value="Closed Won">Closed Won</option>
                            </select>
                        </div>
                        <div class="input-group w-full">
                            <label class="input-label">Expected Close</label>
                            <input type="date" id="d-date" class="input-field">
                        </div>
                    </div>
                `, () => {
                    const title = document.getElementById('d-title').value;
                    const client = document.getElementById('d-client').value;
                    const value = parseFloat(document.getElementById('d-value').value) || 0;
                    const probability = parseInt(document.getElementById('d-prob').value) || 0;
                    const stage = document.getElementById('d-stage').value;
                    const expectedClose = document.getElementById('d-date').value;

                    if (!title || !client) { alert('Fill required fields'); return false; }

                    store.addDeal({ title, client, value, probability, stage, expectedClose });
                    // No need to reload, store subscription handles it
                    return true;
                });
            } else {
                console.error('Modal module not loaded');
            }
        };

        window.deleteDeal = (id) => {
            if (confirm('Delete this deal?')) {
                store.deleteDeal(id);
                // No need to reload, store subscription handles it
            }
        };
    }
};
