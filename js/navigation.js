// Navigation & Page Management

function showPage(pageName) {
    // Update active nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageName) {
            item.classList.add('active');
        }
    });

    // Update page title in header
    updatePageTitle(pageName);

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('active');
    }

    // Render page content
    const contentArea = document.getElementById('contentArea');
    
    switch(pageName) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'siswa':
            renderSiswaPage();
            break;
        case 'guru':
            renderGuruPage();
            break;
        case 'jurusan':
            renderJurusanPage();
            break;
        case 'kelas':
            renderKelasPage();
            break;
        case 'jenis-pelanggaran':
            renderJenisPelanggaranPage();
            break;
        case 'pelanggaran':
            renderPelanggaranPage();
            break;
        case 'monitoring':
            renderMonitoringPage();
            break;
        case 'pembinaan':
            renderPembinaanPage();
            break;
        case 'laporan':
            renderLaporanPage();
            break;
        case 'pengaturan':
            renderPengaturanPage();
            break;
    }
}

function updatePageTitle(pageName) {
    const pageTitles = {
        'dashboard': 'Dashboard',
        'siswa': 'Data Siswa',
        'guru': 'Data Guru',
        'jurusan': 'Data Jurusan',
        'kelas': 'Data Kelas',
        'jenis-pelanggaran': 'Jenis Pelanggaran',
        'pelanggaran': 'Input Pelanggaran',
        'monitoring': 'Monitoring',
        'pembinaan': 'Pembinaan',
        'laporan': 'Laporan',
        'pengaturan': 'Pengaturan'
    };
    
    const titleElement = document.getElementById('pageTitle');
    if (titleElement) {
        titleElement.textContent = pageTitles[pageName] || 'DisiplinTrack';
    }
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

// Update notification count
function updateNotificationCount() {
    const newPelanggaran = AppData.pelanggaran.filter(p => p.status === 'tercatat').length;
    document.getElementById('notifCount').textContent = newPelanggaran;
}
