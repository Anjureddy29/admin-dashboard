// Admin Dashboard App
class AdminDashboard {
    constructor() {
        this.currentPage = 'dashboard';
        this.sidebarCollapsed = false;
        this.users = this.generateUsers();
        this.products = this.generateProducts();
        this.orders = this.generateOrders();
        
        this.initElements();
        this.bindEvents();
        this.loadTheme();
        this.updateDashboardStats();
        this.renderCharts();
        this.renderTables();
    }

    initElements() {
        this.sidebar = document.getElementById('sidebar');
        this.sidebarToggle = document.getElementById('sidebarToggle');
        this.mobileToggle = document.getElementById('mobileToggle');
        this.themeToggle = document.getElementById('themeToggle');
        this.profileBtn = document.getElementById('profileBtn');
        this.profileMenu = document.getElementById('profileMenu');
        this.navItems = document.querySelectorAll('.nav-item');
        this.pages = document.querySelectorAll('.page');
    }

    bindEvents() {
        // Sidebar toggle
        this.sidebarToggle.addEventListener('click', () => this.toggleSidebar());
        this.mobileToggle.addEventListener('click', () => this.toggleMobileSidebar());
        
        // Navigation
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                if (page) this.switchPage(page);
            });
        });
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        document.getElementById('themeSwitch').addEventListener('change', () => this.toggleTheme());
        
        // Profile dropdown
        this.profileBtn.addEventListener('click', () => {
            this.profileMenu.classList.toggle('show');
        });
        
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.profile-dropdown')) {
                this.profileMenu.classList.remove('show');
            }
        });
        
        // Table search
        document.getElementById('userSearch')?.addEventListener('input', (e) => {
            this.searchTable('users', e.target.value);
        });
        
        // Logout
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                alert('Logged out successfully!');
            }
        });
    }

    // Sidebar
    toggleSidebar() {
        this.sidebar.classList.toggle('collapsed');
        this.sidebarCollapsed = !this.sidebarCollapsed;
        localStorage.setItem('sidebarCollapsed', this.sidebarCollapsed);
    }

    toggleMobileSidebar() {
        this.sidebar.classList.toggle('show');
    }

    // Page Navigation
    switchPage(page) {
        this.pages.forEach(p => p.classList.remove('active'));
        this.navItems.forEach(item => item.classList.remove('active'));
        
        document.getElementById(`${page}Page`).classList.add('active');
        document.querySelector(`[data-page="${page}"]`).classList.add('active');
        
        this.currentPage = page;
    }

    // Theme
    loadTheme() {
        const theme = localStorage.getItem('adminTheme') || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        this.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        document.getElementById('themeSwitch').checked = theme === 'dark';
    }

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        this.themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        document.getElementById('themeSwitch').checked = newTheme === 'dark';
        localStorage.setItem('adminTheme', newTheme);
    }

    // Dashboard Stats
    updateDashboardStats() {
        const stats = {
            users: this.users.length,
            orders: this.orders.length,
            revenue: this.orders.reduce((sum, o) => sum + o.amount, 0),
            conversion: 3.2
        };
        
        this.animateValue('totalUsers', 0, stats.users, 1000);
        this.animateValue('totalOrders', 0, stats.orders, 1000);
        this.animateValue('totalRevenue', 0, stats.revenue, 1000, '$');
        this.animateValue('conversionRate', 0, stats.conversion, 1000, '', '%');
    }

    animateValue(id, start, end, duration, prefix = '', suffix = '') {
        const element = document.getElementById(id);
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            
            const value = Math.floor(current);
            element.textContent = `${prefix}${value.toLocaleString()}${suffix}`;
        }, 16);
    }

    // Charts
    renderCharts() {
        this.renderLineChart();
        this.renderBarChart();
        this.renderPieChart();
    }

    renderLineChart() {
        const canvas = document.getElementById('lineChart');
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = 300;
        
        const data = [30, 45, 35, 50, 45, 60, 55, 70, 65, 80, 75, 90];
        const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;
        const max = Math.max(...data);
        
        // Draw axes
        ctx.strokeStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, canvas.height - padding);
        ctx.lineTo(canvas.width - padding, canvas.height - padding);
        ctx.stroke();
        
        // Draw line
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        data.forEach((value, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            const y = canvas.height - padding - (value / max) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
        
        // Draw points
        ctx.fillStyle = '#6366f1';
        data.forEach((value, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            const y = canvas.height - padding - (value / max) * chartHeight;
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // Draw labels
        ctx.fillStyle = '#64748b';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        labels.forEach((label, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            ctx.fillText(label, x, canvas.height - padding + 20);
        });
    }

    renderBarChart() {
        const canvas = document.getElementById('barChart');
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = 300;
        
        const data = [120, 150, 180, 140, 200, 170, 190, 210, 180, 220, 200, 240];
        const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;
        const max = Math.max(...data);
        const barWidth = chartWidth / data.length - 10;
        
        // Draw bars
        data.forEach((value, index) => {
            const x = padding + (chartWidth / data.length) * index + 5;
            const barHeight = (value / max) * chartHeight;
            const y = canvas.height - padding - barHeight;
            
            ctx.fillStyle = '#6366f1';
            ctx.fillRect(x, y, barWidth, barHeight);
        });
        
        // Draw labels
        ctx.fillStyle = '#64748b';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        labels.forEach((label, index) => {
            const x = padding + (chartWidth / data.length) * index + barWidth / 2 + 5;
            ctx.fillText(label, x, canvas.height - padding + 20);
        });
    }

    renderPieChart() {
        const canvas = document.getElementById('pieChart');
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = 300;
        
        const data = [
            { label: 'Active', value: 450, color: '#10b981' },
            { label: 'Inactive', value: 150, color: '#ef4444' },
            { label: 'Pending', value: 100, color: '#f59e0b' }
        ];
        
        const total = data.reduce((sum, item) => sum + item.value, 0);
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 60;
        
        let currentAngle = -Math.PI / 2;
        
        data.forEach(item => {
            const sliceAngle = (item.value / total) * Math.PI * 2;
            
            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.closePath();
            ctx.fill();
            
            // Draw label
            const labelAngle = currentAngle + sliceAngle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
            const labelY = centerY + Math.sin(labelAngle) * (radius + 30);
            
            ctx.fillStyle = '#64748b';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${item.label} (${item.value})`, labelX, labelY);
            
            currentAngle += sliceAngle;
        });
    }

    // Data Generation
    generateUsers() {
        const names = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson', 'Diana Davis', 'Eve Martinez', 'Frank Garcia'];
        const roles = ['Admin', 'Manager', 'User', 'Viewer'];
        const statuses = ['active', 'inactive'];
        
        return Array.from({ length: 50 }, (_, i) => ({
            id: i + 1,
            name: names[Math.floor(Math.random() * names.length)],
            email: `user${i + 1}@example.com`,
            role: roles[Math.floor(Math.random() * roles.length)],
            status: statuses[Math.floor(Math.random() * statuses.length)]
        }));
    }

    generateProducts() {
        const products = [
            'MacBook Pro', 'iPhone 15', 'iPad Air', 'AirPods Pro', 'Apple Watch', 'iMac',
            'Samsung Galaxy S24', 'Galaxy Tab', 'Galaxy Buds', 'Galaxy Watch', 'Samsung TV',
            'Dell XPS 15', 'HP Pavilion', 'Lenovo ThinkPad', 'Asus ROG', 'Acer Aspire',
            'Sony WH-1000XM5', 'Bose QuietComfort', 'JBL Flip 6', 'Marshall Speaker',
            'Canon EOS R6', 'Nikon Z6', 'Sony A7 III', 'GoPro Hero 12', 'DJI Mavic',
            'PlayStation 5', 'Xbox Series X', 'Nintendo Switch', 'Steam Deck',
            'Logitech MX Master', 'Razer DeathAdder', 'Corsair K95', 'SteelSeries Headset',
            'LG OLED TV', 'Samsung QLED', 'Sony Bravia', 'TCL 4K TV',
            'Kindle Paperwhite', 'iPad Mini', 'Surface Pro', 'Chromebook',
            'Ring Doorbell', 'Nest Thermostat', 'Philips Hue', 'Echo Dot',
            'Fitbit Charge', 'Garmin Forerunner', 'Polar Watch', 'Whoop Strap',
            'Dyson Vacuum', 'Roomba', 'Air Purifier', 'Humidifier'
        ];
        const categories = ['Electronics', 'Computers', 'Audio', 'Cameras', 'Gaming', 'Smart Home', 'Wearables', 'Appliances'];
        
        return Array.from({ length: 100 }, (_, i) => ({
            id: i + 1,
            name: products[i % products.length],
            category: categories[Math.floor(Math.random() * categories.length)],
            price: Math.floor(Math.random() * 2000) + 50,
            stock: Math.floor(Math.random() * 150)
        }));
    }

    generateOrders() {
        const statuses = ['pending', 'active', 'inactive'];
        
        return Array.from({ length: 100 }, (_, i) => ({
            id: `ORD-${1000 + i}`,
            customer: `Customer ${i + 1}`,
            date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toLocaleDateString(),
            amount: Math.floor(Math.random() * 500) + 50,
            status: statuses[Math.floor(Math.random() * statuses.length)]
        }));
    }

    // Tables
    renderTables() {
        this.renderUsersTable();
        this.renderProductsTable();
        this.renderOrdersTable();
    }

    renderUsersTable(page = 1, perPage = 10) {
        const tbody = document.getElementById('usersTableBody');
        const start = (page - 1) * perPage;
        const end = start + perPage;
        const pageData = this.users.slice(start, end);
        
        tbody.innerHTML = pageData.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td><span class="status-badge status-${user.status}">${user.status}</span></td>
                <td>
                    <button class="action-btn" title="Edit">✏️</button>
                    <button class="action-btn" title="Delete">🗑️</button>
                </td>
            </tr>
        `).join('');
        
        this.renderPagination('usersPagination', this.users.length, page, perPage, (p) => this.renderUsersTable(p));
    }

    renderProductsTable() {
        const tbody = document.getElementById('productsTableBody');
        tbody.innerHTML = this.products.slice(0, 20).map(product => `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>$${product.price}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="action-btn">✏️</button>
                    <button class="action-btn">🗑️</button>
                </td>
            </tr>
        `).join('');
    }

    renderOrdersTable() {
        const tbody = document.getElementById('ordersTableBody');
        tbody.innerHTML = this.orders.slice(0, 10).map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.date}</td>
                <td>$${order.amount}</td>
                <td><span class="status-badge status-${order.status}">${order.status}</span></td>
                <td>
                    <button class="action-btn">👁️</button>
                    <button class="action-btn">✏️</button>
                </td>
            </tr>
        `).join('');
    }

    renderPagination(containerId, total, current, perPage, callback) {
        const container = document.getElementById(containerId);
        const totalPages = Math.ceil(total / perPage);
        
        let html = '';
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="${i === current ? 'active' : ''}" onclick="dashboard.renderUsersTable(${i})">${i}</button>`;
        }
        
        container.innerHTML = html;
    }

    searchTable(table, query) {
        const tbody = document.getElementById(`${table}TableBody`);
        const data = this[table];
        
        const filtered = data.filter(item => 
            Object.values(item).some(val => 
                String(val).toLowerCase().includes(query.toLowerCase())
            )
        );
        
        tbody.innerHTML = filtered.slice(0, 10).map(item => {
            if (table === 'users') {
                return `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.name}</td>
                        <td>${item.email}</td>
                        <td>${item.role}</td>
                        <td><span class="status-badge status-${item.status}">${item.status}</span></td>
                        <td>
                            <button class="action-btn">✏️</button>
                            <button class="action-btn">🗑️</button>
                        </td>
                    </tr>
                `;
            }
        }).join('');
    }
}

// Initialize dashboard
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new AdminDashboard();
});
