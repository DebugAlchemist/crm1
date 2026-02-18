export class Router {
    constructor(routes) {
        this.routes = routes;
        this.root = document.getElementById('router-outlet');
        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    }

    handleRoute() {
        const hash = window.location.hash || '#/';
        const route = this.routes[hash] || this.routes['#/404'] || this.routes['#/'];

        // Update Active Nav State
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === hash);
        });

        // Set Page Title
        const title = route.title || 'CRM';
        document.getElementById('page-title').textContent = title;
        document.title = `${title} | Antigravity CRM`;

        // Render Content
        if (route.render) {
            this.root.innerHTML = route.render();
            if (route.afterRender) route.afterRender();
        } else {
            this.root.innerHTML = '<h1>404 - Not Found</h1>';
        }

        // Re-initialize icons
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    navigate(path) {
        window.location.hash = path;
    }
}
