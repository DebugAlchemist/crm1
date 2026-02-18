import { store } from './store.js';
import { Router } from './router.js';
import { ContractsView } from './modules/contracts.js';
import { DealsView } from './modules/deals.js';
import { TasksView } from './modules/tasks.js';

// --- Dashboard View (Keep inline for now as it aggregates all) ---

const DashboardView = {
    title: 'Dashboard',
    render: () => {
        const contracts = store.getContracts();
        const deals = store.getDeals();
        const tasks = store.getTasks();

        const totalValue = contracts.reduce((acc, c) => acc + c.value, 0);

        // Calculate recent activity
        const recentContracts = [...contracts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);
        const recentDeals = [...deals].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);

        return `
            <div class="stats-grid">
                <div class="card stat-card">
                    <div class="flex justify-between items-center">
                        <span class="stat-label">Total Contract Value</span>
                        <i data-lucide="dollar-sign" class="text-secondary" size="18"></i>
                    </div>
                    <span class="stat-value">$${totalValue.toLocaleString()}</span>
                    <span class="stat-trend trend-up">
                        <i data-lucide="trending-up" size="14"></i>
                        <span>+12.5% vs last month</span>
                    </span>
                </div>
                
                <div class="card stat-card">
                    <div class="flex justify-between items-center">
                        <span class="stat-label">Active Deals</span>
                        <i data-lucide="briefcase" class="text-secondary" size="18"></i>
                    </div>
                    <span class="stat-value">${deals.length}</span>
                    <span class="stat-trend trend-up">
                        <i data-lucide="trending-up" size="14"></i>
                        <span>3 new this week</span>
                    </span>
                </div>
                
                <div class="card stat-card">
                    <div class="flex justify-between items-center">
                        <span class="stat-label">Pending Tasks</span>
                        <i data-lucide="check-square" class="text-secondary" size="18"></i>
                    </div>
                    <span class="stat-value">${tasks.filter(t => t.status !== 'Completed').length}</span>
                    <span class="stat-trend trend-down">
                        <i data-lucide="alert-circle" size="14"></i>
                        <span>2 overdue</span>
                    </span>
                </div>
            </div>

            <div class="flex gap-4 mb-4" style="flex-wrap: wrap;">
                <div class="card" style="flex: 2; min-width: 300px;">
                    <h3 class="mb-4">Recent Activity</h3>
                    <div class="table-container" style="border: none; background: transparent;">
                        <table>
                            <thead>
                                <tr>
                                    <th>Type</th>
                                    <th>Title</th>
                                    <th>Status/Stage</th>
                                    <th>Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${recentContracts.map(c => `
                                    <tr>
                                        <td><span class="badge badge-info">Contract</span></td>
                                        <td>${c.title}</td>
                                        <td><span class="badge badge-success">${c.status}</span></td>
                                        <td>$${c.value.toLocaleString()}</td>
                                    </tr>
                                `).join('')}
                                ${recentDeals.map(d => `
                                    <tr>
                                        <td><span class="badge badge-warning">Deal</span></td>
                                        <td>${d.title}</td>
                                        <td>${d.stage}</td>
                                        <td>$${d.value.toLocaleString()}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },
    afterRender: () => {
        lucide.createIcons();
    }
};

// --- App Initialization ---

const routes = {
    '#/': DashboardView,
    '#/contracts': ContractsView,
    '#/contracts/new': ContractsView, // Placeholder for now
    '#/deals': DealsView,
    '#/tasks': TasksView
};

const app = new Router(routes);
console.log('App Initialized');
