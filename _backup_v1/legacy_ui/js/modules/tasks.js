import { store } from '../store.js';
import { Modal } from '../modal.js';

export const TasksView = {
    title: 'Tasks',
    render: () => {
        const tasks = store.getTasks();
        // Sort: Pending first, then by due date
        const sortedTasks = [...tasks].sort((a, b) => {
            if (a.status === 'Completed' && b.status !== 'Completed') return 1;
            if (a.status !== 'Completed' && b.status === 'Completed') return -1;
            return new Date(a.dueDate) - new Date(b.dueDate);
        });

        return `
            <div class="flex justify-between items-center mb-4">
                <div class="flex gap-2">
                    <button class="btn btn-secondary text-sm">All Tasks</button>
                    <button class="btn btn-secondary text-sm">My Tasks</button>
                </div>
                <button class="btn btn-primary" onclick="createNewTask()">
                    <i data-lucide="plus"></i> New Task
                </button>
            </div>
            
            <div class="grid-layout" style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--spacing-lg);">
                <div class="card p-0">
                    <div class="task-list">
                        ${sortedTasks.map(t => `
                            <div class="task-item flex items-center justify-between p-3 border-b border-border transition-colors hover:bg-white/5 group">
                                <div class="flex items-center gap-3">
                                    <div class="checkbox-wrapper" onclick="toggleTask('${t.id}')">
                                        ${t.status === 'Completed'
                ? '<i data-lucide="check-circle" class="text-success cursor-pointer"></i>'
                : '<i data-lucide="circle" class="text-secondary cursor-pointer hover:text-primary"></i>'}
                                    </div>
                                    <div class="flex flex-col">
                                        <span class="${t.status === 'Completed' ? 'line-through text-secondary' : 'font-medium'}">${t.title}</span>
                                        <span class="text-xs text-secondary flex items-center gap-1">
                                            <i data-lucide="calendar" size="10"></i> ${t.dueDate}
                                            ${t.relatedTo ? `<span class="px-1">•</span> <i data-lucide="link" size="10"></i> ${t.relatedTo}` : ''}
                                        </span>
                                    </div>
                                </div>
                                <div class="flex items-center gap-3">
                                    <span class="badge badge-${getPriorityColor(t.priority)}">${t.priority}</span>
                                    <button class="btn-icon text-sm opacity-0 group-hover:opacity-100 text-danger" onclick="deleteTask('${t.id}')"><i data-lucide="trash-2" size="16"></i></button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="calendar-widget card p-4">
                    <h3 class="font-bold mb-4 flex items-center gap-2">
                        <i data-lucide="calendar"></i> Upcoming
                    </h3>
                    <!-- Minimal Calendar Placeholder -->
                    <div class="mini-calendar" style="background: var(--bg-input); height: 200px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; color: var(--text-secondary);">
                        Generic Calendar View
                    </div>
                </div>
            </div>
            
            <style>
                .task-item:hover .task-actions { opacity: 1; }
            </style>
        `;
    },
    afterRender: () => {
        lucide.createIcons();

        // Expose toggle function globally for the inline onclick handler
        window.toggleTask = (id) => {
            const task = store.getTasks().find(t => t.id === id);
            if (task) {
                task.status = task.status === 'Completed' ? 'Pending' : 'Completed';
                store.saveState();
                window.location.reload(); // Simple reload to reflect state
            }
        };

        window.createNewTask = () => {
            const modal = new Modal();
            modal.create('New Task', `
                <div class="input-group">
                    <label class="input-label">Task Title</label>
                    <input type="text" id="t-title" class="input-field" placeholder="What needs to be done?">
                </div>
                <div class="flex gap-4">
                    <div class="input-group w-full">
                        <label class="input-label">Priority</label>
                        <select id="t-prio" class="input-field">
                            <option value="Low">Low</option>
                            <option value="Medium" selected>Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                    <div class="input-group w-full">
                        <label class="input-label">Due Date</label>
                        <input type="date" id="t-date" class="input-field">
                    </div>
                </div>
                <div class="input-group">
                    <label class="input-label">Related To (ID)</label>
                    <input type="text" id="t-rel" class="input-field" placeholder="Optional Contract/Deal ID">
                </div>
            `, () => {
                const title = document.getElementById('t-title').value;
                const priority = document.getElementById('t-prio').value;
                const dueDate = document.getElementById('t-date').value;
                const relatedTo = document.getElementById('t-rel').value;

                if (!title) { alert('Title required'); return false; }

                store.addTask({ title, priority, dueDate, relatedTo, status: 'Pending' });
                window.location.reload();
                return true;
            });
        };

        window.deleteTask = (id) => {
            if (confirm('Delete this task?')) {
                store.deleteTask(id);
                window.location.reload();
            }
        };
    }
};

function getPriorityColor(priority) {
    switch (priority.toLowerCase()) {
        case 'high': return 'danger';
        case 'medium': return 'warning';
        case 'low': return 'info';
        default: return 'neutral';
    }
}
