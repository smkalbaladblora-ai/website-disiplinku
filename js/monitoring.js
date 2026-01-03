// Monitoring Module
function renderMonitoringPage() {
    const content = `<h1 class="page-title">Monitoring & Statistik</h1><div class="charts-grid"><div class="chart-card"><h3>Pelanggaran Per Kelas</h3><canvas id="pelanggaranPerKelasChart"></canvas></div><div class="chart-card"><h3>Trend Pelanggaran 6 Bulan Terakhir</h3><canvas id="trendChart"></canvas></div></div><div class="card"><h3>Peringkat Siswa</h3><div class="tabs"><button class="tab-btn active" onclick="switchTab('terbaik')">Paling Disiplin</button><button class="tab-btn" onclick="switchTab('terburuk')">Paling Sering Melanggar</button></div><div class="tab-content active" id="terbaik"><div class="table-responsive"><table class="table"><thead><tr><th>Peringkat</th><th>Nama</th><th>Kelas</th><th>Total Poin</th></tr></thead><tbody>${renderSiswaTerbaik()}</tbody></table></div></div><div class="tab-content" id="terburuk"><div class="table-responsive"><table class="table"><thead><tr><th>Peringkat</th><th>Nama</th><th>Kelas</th><th>Total Poin</th></tr></thead><tbody>${renderSiswaTermelanggar()}</tbody></table></div></div></div>`;
    document.getElementById('contentArea').innerHTML = content;
    setTimeout(() => {renderPelanggaranPerKelasChart(); renderTrendChart();}, 100);
}

function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

function renderSiswaTerbaik() {
    const sorted = [...AppData.siswa].sort((a, b) => a.totalPoin - b.totalPoin).slice(0, 10);
    if (sorted.length === 0) return '<tr><td colspan="4" class="text-center">Tidak ada data</td></tr>';
    return sorted.map((s, i) => `<tr><td>${i + 1}</td><td>${s.nama}</td><td>${s.kelas}</td><td><span class="badge badge-success">${s.totalPoin}</span></td></tr>`).join('');
}

function renderSiswaTermelanggar() {
    const sorted = [...AppData.siswa].sort((a, b) => b.totalPoin - a.totalPoin).slice(0, 10);
    if (sorted.length === 0) return '<tr><td colspan="4" class="text-center">Tidak ada data</td></tr>';
    return sorted.map((s, i) => `<tr><td>${i + 1}</td><td>${s.nama}</td><td>${s.kelas}</td><td><span class="badge badge-danger">${s.totalPoin}</span></td></tr>`).join('');
}

function renderPelanggaranPerKelasChart() {
    const ctx = document.getElementById('pelanggaranPerKelasChart');
    if (!ctx) return;
    const kelasCounts = {};
    AppData.pelanggaran.forEach(p => {kelasCounts[p.kelas] = (kelasCounts[p.kelas] || 0) + 1;});
    const labels = Object.keys(kelasCounts);
    const data = Object.values(kelasCounts);
    new Chart(ctx, {type: 'bar', data: {labels: labels, datasets: [{label: 'Jumlah Pelanggaran', data: data, backgroundColor: '#4F46E5'}]}, options: {responsive: true, maintainAspectRatio: true, plugins: {legend: {display: false}}, scales: {y: {beginAtZero: true, ticks: {stepSize: 1}}}}});
}

function renderTrendChart() {
    const ctx = document.getElementById('trendChart');
    if (!ctx) return;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const data = new Array(12).fill(0);
    AppData.pelanggaran.forEach(p => {const month = new Date(p.tanggal).getMonth(); data[month]++;});
    new Chart(ctx, {type: 'line', data: {labels: months, datasets: [{label: 'Jumlah Pelanggaran', data: data, borderColor: '#EF4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', tension: 0.4, fill: true}]}, options: {responsive: true, maintainAspectRatio: true, plugins: {legend: {display: false}}, scales: {y: {beginAtZero: true, ticks: {stepSize: 1}}}}});
}
