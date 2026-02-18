import { store } from '../store.js';
import { Modal } from '../modal.js';

export const ContractsView = {
    title: 'Contracts',
    render: () => {
        const contracts = store.getContracts();
        return `
            <div class="flex justify-between items-center mb-4">
                <div class="input-group" style="width: 300px; margin-bottom: 0;">
                    <i data-lucide="search" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--text-secondary);"></i>
                    <input type="text" placeholder="Search contracts..." class="input-field" style="padding-left: 36px;">
                </div>
                <button class="btn btn-primary" onclick="createNewContract()">
                    <i data-lucide="plus"></i> New Contract
                </button>
            </div>
            
            <div class="card table-container">
                <table class="w-full">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Client</th>
                            <th>Value</th>
                            <th>Status</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${contracts.length ? contracts.map(c => `
                            <tr>
                                <td class="font-bold">${c.title}</td>
                                <td>${c.client}</td>
                                <td>$${c.value.toLocaleString()}</td>
                                <td><span class="badge badge-${getStatusColor(c.status)}">${c.status}</span></td>
                                <td class="text-secondary text-sm">${c.startDate}</td>
                                <td class="text-secondary text-sm">${c.endDate}</td>
                                <td>
                                    <div class="flex gap-2">
                                        <button class="btn-icon text-sm" onclick="alert('Edit ${c.id} implementation pending')"><i data-lucide="edit-2" size="16"></i></button>
                                        <button class="btn-icon text-sm text-danger" onclick="deleteContract('${c.id}')"><i data-lucide="trash-2" size="16"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `).join('') : `<tr><td colspan="7" class="text-center p-4 text-secondary">No contracts found</td></tr>`}
                    </tbody>
                </table>
            </div>
        `;
    },
    afterRender: () => {
        lucide.createIcons();
        window.createNewContract = () => {
            const modal = new Modal();
            modal.create('New Contract', `
                <div class="input-group">
                    <label class="input-label">Title</label>
                    <input type="text" id="c-title" class="input-field" placeholder="e.g. Website Retainer">
                </div>
                <div class="input-group">
                    <label class="input-label">Client</label>
                    <input type="text" id="c-client" class="input-field" placeholder="Client Name">
                </div>
                <div class="flex gap-4">
                    <div class="input-group w-full">
                        <label class="input-label">Value ($)</label>
                        <input type="number" id="c-value" class="input-field" placeholder="0.00">
                    </div>
                    <div class="input-group w-full">
                        <label class="input-label">Status</label>
                        <select id="c-status" class="input-field">
                            <option value="Draft">Draft</option>
                            <option value="Active">Active</option>
                        </select>
                    </div>
                </div>
                <div class="flex gap-4">
                    <div class="input-group w-full">
                        <label class="input-label">Start Date</label>
                        <input type="date" id="c-start" class="input-field">
                    </div>
                    <div class="input-group w-full">
                        <label class="input-label">End Date</label>
                        <input type="date" id="c-end" class="input-field">
                    </div>
                </div>
            `, () => {
                const title = document.getElementById('c-title').value;
                const client = document.getElementById('c-client').value;
                const value = parseFloat(document.getElementById('c-value').value) || 0;
                const status = document.getElementById('c-status').value;
                const startDate = document.getElementById('c-start').value;
                const endDate = document.getElementById('c-end').value;

                if (!title || !client) {
                    alert('Please fill in required fields');
                    return false;
                }

                store.addContract({ title, client, value, status, startDate, endDate });
                window.location.reload();
                return true;
            });
        };

        window.deleteContract = (id) => {
            if (confirm('Are you sure you want to delete this contract?')) {
                store.deleteContract(id);
                window.location.reload();
            }
        };
    }
};

function getStatusColor(status) {
    switch (status.toLowerCase()) {
        case 'active': return 'success';
        case 'draft': return 'neutral';
        case 'expired': return 'warning';
        case 'terminated': return 'danger';
        default: return 'info';
    }
}
