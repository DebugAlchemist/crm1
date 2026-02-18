/**
 * Simple State Management with LocalStorage persistence
 */

const STORAGE_KEY = 'antigravity_crm_data';

// Initial Mock Data
const INITIAL_DATA = {
    contracts: [
        {
            id: 'c-1',
            title: 'Web Development Retainer',
            client: 'Acme Corp',
            value: 5000,
            status: 'Active',
            startDate: '2023-01-01',
            endDate: '2023-12-31'
        },
        {
            id: 'c-2',
            title: 'SEO Consultation',
            client: 'TechStart Inc',
            value: 1200,
            status: 'Draft',
            startDate: '2023-02-15',
            endDate: '2023-03-31'
        }
    ],
    deals: [
        {
            id: 'd-1',
            title: 'Enterprise License',
            client: 'Global Dynamics',
            value: 25000,
            stage: 'Negotiation',
            probability: 75,
            expectedClose: '2023-04-01'
        },
        {
            id: 'd-2',
            title: 'Q2 Marketing Campaign',
            client: 'BrightSide',
            value: 8500,
            stage: 'Proposal',
            probability: 40,
            expectedClose: '2023-04-15'
        },
        {
            id: 'd-3',
            title: 'Mobile App Redesign',
            client: 'FastTrack',
            value: 15000,
            stage: 'Lead',
            probability: 20,
            expectedClose: '2023-05-20'
        }
    ],
    tasks: [
        {
            id: 't-1',
            title: 'Send contract renewal',
            dueDate: '2023-03-01',
            status: 'Pending',
            priority: 'High',
            relatedTo: 'c-1'
        },
        {
            id: 't-2',
            title: 'Prepare presentation deck',
            dueDate: '2023-03-05',
            status: 'In Progress',
            priority: 'Medium',
            relatedTo: 'd-1'
        },
        {
            id: 't-3',
            title: 'Follow up call',
            dueDate: '2023-02-28',
            status: 'Completed',
            priority: 'Low',
            relatedTo: 'd-2'
        }
    ]
};

class Store {
    constructor() {
        this.state = this.loadState();
        this.listeners = [];
    }

    loadState() {
        try {
            const serialized = localStorage.getItem(STORAGE_KEY);
            return serialized ? JSON.parse(serialized) : INITIAL_DATA;
        } catch (e) {
            console.error('Failed to load state', e);
            return INITIAL_DATA;
        }
    }

    saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
            this.notify();
        } catch (e) {
            console.error('Failed to save state', e);
        }
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Getters
    getContracts() { return this.state.contracts; }
    getDeals() { return this.state.deals; }
    getTasks() { return this.state.tasks; }

    // Actions
    addContract(contract) {
        this.state.contracts.push({ ...contract, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
        this.saveState();
    }

    addDeal(deal) {
        this.state.deals.push({ ...deal, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
        this.saveState();
    }

    addTask(task) {
        this.state.tasks.push({ ...task, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
        this.saveState();
    }

    deleteContract(id) {
        this.state.contracts = this.state.contracts.filter(c => c.id !== id);
        this.saveState();
    }

    deleteDeal(id) {
        this.state.deals = this.state.deals.filter(d => d.id !== id);
        this.saveState();
    }

    deleteTask(id) {
        this.state.tasks = this.state.tasks.filter(t => t.id !== id);
        this.saveState();
    }

    updateDealStage(id, newStage) {
        const deal = this.state.deals.find(d => d.id === id);
        if (deal) {
            deal.stage = newStage;
            this.saveState();
        }
    }
}

export const store = new Store();
