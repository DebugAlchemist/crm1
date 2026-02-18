import { Router } from './router.js';
import { DealsView } from './modules/deals.js';

// Placeholder Views
const DashboardView = {
    title: 'Dashboard',
    render: () => '<h2 class="text-lg font-bold">Welcome to Antigravity CRM</h2><p class="text-secondary">Dashboard module not loaded.</p>'
};

const ContractsView = {
    title: 'Contracts',
    render: () => '<h2 class="text-lg font-bold">Contracts</h2><p class="text-secondary">Contracts module not loaded.</p>'
};

const TasksView = {
    title: 'Tasks',
    render: () => '<h2 class="text-lg font-bold">Tasks</h2><p class="text-secondary">Tasks module not loaded.</p>'
};

// Routes
const routes = {
    '#/': DashboardView,
    '#/contracts': ContractsView,
    '#/deals': DealsView,
    '#/tasks': TasksView,
    '#/404': { title: '404', render: () => '<h1>Page Not Found</h1>' }
};

// Initialize Router
new Router(routes);
