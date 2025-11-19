// Chart Configuration Defaults
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.1)';
Chart.defaults.font.family = "'Outfit', sans-serif";

// Revenue Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');

// Create gradient
const gradientRevenue = revenueCtx.createLinearGradient(0, 0, 0, 400);
gradientRevenue.addColorStop(0, 'rgba(99, 102, 241, 0.5)'); // Start color
gradientRevenue.addColorStop(1, 'rgba(99, 102, 241, 0.0)'); // End color

const revenueChart = new Chart(revenueCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Revenue',
            data: [32000, 45000, 42000, 56000, 52000, 68000, 62000, 74000, 78000, 85000, 92000, 98000],
            backgroundColor: gradientRevenue,
            borderColor: '#6366f1',
            borderWidth: 2,
            pointBackgroundColor: '#6366f1',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#6366f1',
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                titleColor: '#f8fafc',
                bodyColor: '#f8fafc',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1,
                padding: 10,
                displayColors: false,
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    borderDash: [5, 5]
                },
                ticks: {
                    callback: function(value) {
                        return '$' + value / 1000 + 'k';
                    }
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

// Traffic Chart
const trafficCtx = document.getElementById('trafficChart').getContext('2d');

const trafficChart = new Chart(trafficCtx, {
    type: 'doughnut',
    data: {
        labels: ['Direct', 'Social', 'Referral', 'Organic'],
        datasets: [{
            data: [35, 25, 20, 20],
            backgroundColor: [
                '#6366f1', // Indigo
                '#8b5cf6', // Violet
                '#ec4899', // Pink
                '#10b981'  // Emerald
            ],
            borderWidth: 0,
            hoverOffset: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20
                }
            }
        }
    }
});

// Mock Transactions Data
const transactions = [
    { customer: 'Alice Freeman', date: 'Oct 24, 2023', amount: '$120.50', status: 'Completed' },
    { customer: 'Bob Smith', date: 'Oct 24, 2023', amount: '$85.00', status: 'Pending' },
    { customer: 'Charlie Davis', date: 'Oct 23, 2023', amount: '$240.00', status: 'Completed' },
    { customer: 'Diana Prince', date: 'Oct 23, 2023', amount: '$54.20', status: 'Failed' },
    { customer: 'Evan Wright', date: 'Oct 22, 2023', amount: '$310.00', status: 'Completed' }
];

const transactionsBody = document.getElementById('transactions-body');

function renderTransactions() {
    transactionsBody.innerHTML = transactions.map(tx => {
        let statusClass = '';
        switch(tx.status) {
            case 'Completed': statusClass = 'status-completed'; break;
            case 'Pending': statusClass = 'status-pending'; break;
            case 'Failed': statusClass = 'status-failed'; break;
        }
        
        return `
            <tr>
                <td>${tx.customer}</td>
                <td>${tx.date}</td>
                <td>${tx.amount}</td>
                <td><span class="status-badge ${statusClass}">${tx.status}</span></td>
            </tr>
        `;
    }).join('');
}

renderTransactions();

// Simple interactivity for "active" nav items (demo only)
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
    });
});
