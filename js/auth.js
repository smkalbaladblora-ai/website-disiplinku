// Authentication Module

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    
    const user = AppData.users.find(u => 
        u.username === username && 
        u.password === password && 
        u.role === role
    );
    
    if (user) {
        AppData.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showMainApp();
        showNotification('Login berhasil!', 'success');
    } else {
        showNotification('Username, password, atau role salah!', 'error');
    }
}

function logout() {
    if (confirm('Yakin ingin logout?')) {
        AppData.currentUser = null;
        localStorage.removeItem('currentUser');
        showLoginPage();
    }
}

function checkAuth() {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
        AppData.currentUser = JSON.parse(saved);
        return true;
    }
    return false;
}

function showLoginPage() {
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
}

function showMainApp() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainApp').style.display = 'flex';
    updateUserInfo();
    renderSidebar();
    initNotifications();
    showPage('dashboard');
}

function updateUserInfo() {
    const user = AppData.currentUser;
    document.getElementById('userName').textContent = user.nama;
    document.getElementById('userRole').textContent = getRoleName(user.role);
    
    const avatar = document.querySelector('.user-avatar');
    avatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.nama)}&background=4F46E5&color=fff`;
}

function getRoleName(role) {
    const roles = {
        'admin': 'Admin Sekolah',
        'guru': 'Guru',
        'wali': 'Wali Kelas',
        'siswa': 'Siswa'
    };
    return roles[role] || role;
}

function renderSidebar() {
    const nav = document.getElementById('sidebarNav');
    const userRole = AppData.currentUser.role;
    
    const menuItems = [
        { icon: 'home', text: 'Dashboard', page: 'dashboard', roles: ['admin', 'guru', 'wali', 'siswa'] },
        { icon: 'users', text: 'Data Siswa', page: 'siswa', roles: ['admin', 'guru', 'wali'] },
        { icon: 'chalkboard-teacher', text: 'Data Guru', page: 'guru', roles: ['admin'] },
        { icon: 'book', text: 'Data Jurusan', page: 'jurusan', roles: ['admin'] },
        { icon: 'door-open', text: 'Data Kelas', page: 'kelas', roles: ['admin'] },
        { icon: 'list', text: 'Jenis Pelanggaran', page: 'jenis-pelanggaran', roles: ['admin'] },
        { icon: 'exclamation-triangle', text: 'Input Pelanggaran', page: 'pelanggaran', roles: ['admin', 'guru', 'wali'] },
        { icon: 'chart-line', text: 'Monitoring', page: 'monitoring', roles: ['admin', 'guru', 'wali', 'siswa'] },
        { icon: 'clipboard-check', text: 'Pembinaan', page: 'pembinaan', roles: ['admin', 'guru', 'wali'] },
        { icon: 'file-alt', text: 'Laporan', page: 'laporan', roles: ['admin', 'wali'] },
        { icon: 'cog', text: 'Pengaturan', page: 'pengaturan', roles: ['admin', 'guru', 'wali', 'siswa'] }
    ];

    nav.innerHTML = menuItems
        .filter(item => item.roles.includes(userRole))
        .map(item => `
            <a href="#" class="nav-item" data-page="${item.page}">
                <i class="fas fa-${item.icon}"></i>
                <span>${item.text}</span>
            </a>
        `).join('');

    // Add click handlers
    nav.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            showPage(page);
        });
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
