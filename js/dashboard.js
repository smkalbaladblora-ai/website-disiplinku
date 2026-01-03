// Dashboard Module

function renderDashboard() {
    const content = `
        <h1 class="page-title">Dashboard</h1>
        
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon blue">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <h3>${AppData.siswa.length}</h3>
                    <p>Total Siswa</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="stat-info">
                    <h3>${AppData.pelanggaran.length}</h3>
                    <p>Total Pelanggaran</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon yellow">
                    <i class="fas fa-clock"></i>
                </div>
                <div class="stat-info">
                    <h3>${getPelanggaranBulanIni()}</h3>
                    <p>Pelanggaran Bulan Ini</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="stat-info">
                    <h3>${getPembinaanSelesai()}</h3>
                    <p>Pembinaan Selesai</p>
                </div>
            </div>
        </div>

        <div class="charts-grid">
            <div class="chart-card">
                <h3>Pelanggaran Per Bulan</h3>
                <canvas id="pelanggaranChart"></canvas>
            </div>
            <div class="chart-card">
                <h3>Jenis Pelanggaran</h3>
                <canvas id="jenisPelanggaranChart"></canvas>
            </div>
        </div>

        <div class="card">
            <h3>Pelanggaran Terbaru</h3>
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Siswa</th>
                            <th>Kelas</th>
                            <th>Jenis Pelanggaran</th>
                            <th>Poin</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${renderRecentPelanggaran()}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    
    document.getElementById('contentArea').innerHTML = content;
    
    // Update notification
    updateNotificationCount();
    
    // Render charts after DOM update
    setTimeout(() => {
        renderPelanggaranChart();
        renderJenisPelanggaranChart();
    }, 100);
}

function getPelanggaranBulanIni() {
    const today = new Date();
    const thisMonth = today.getMonth();
    const thisYear = today.getFullYear();
    
    return AppData.pelanggaran.filter(p => {
        const date = new Date(p.tanggal);
        return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
    }).length;
}

function getPembinaanSelesai() {
    return AppData.pembinaan.filter(p => p.status === 'selesai').length;
}

function renderRecentPelanggaran() {
    const recent = AppData.pelanggaran.slice(-5).reverse();
    
    if (recent.length === 0) {
        return '<tr><td colspan="6" class="text-center">Tidak ada data</td></tr>';
    }
    
    return recent.map(p => `
        <tr>
            <td>${formatDate(p.tanggal)}</td>
            <td>${p.siswa}</td>
            <td>${p.kelas}</td>
            <td>${p.jenisPelanggaran}</td>
            <td><span class="badge badge-danger">${p.poin}</span></td>
            <td><span class="badge badge-${getStatusBadge(p.status)}">${p.status}</span></td>
        </tr>
    `).join('');
}

function renderPelanggaranChart() {
    const ctx = document.getElementById('pelanggaranChart');
    if (!ctx) return;

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const data = new Array(12).fill(0);
    
    AppData.pelanggaran.forEach(p => {
        const month = new Date(p.tanggal).getMonth();
        data[month]++;
    });

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: 'Jumlah Pelanggaran',
                data: data,
                borderColor: '#4F46E5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function renderJenisPelanggaranChart() {
    const ctx = document.getElementById('jenisPelanggaranChart');
    if (!ctx) return;

    const counts = {};
    AppData.pelanggaran.forEach(p => {
        counts[p.jenisPelanggaran] = (counts[p.jenisPelanggaran] || 0) + 1;
    });

    const labels = Object.keys(counts);
    const data = Object.values(counts);

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#4F46E5',
                    '#EF4444',
                    '#F59E0B',
                    '#10B981',
                    '#3B82F6',
                    '#8B5CF6',
                    '#EC4899',
                    '#14B8A6'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}
