// Notifications Module

// Toggle notification dropdown
function toggleNotificationDropdown() {
    const dropdown = document.getElementById('notificationDropdown');
    dropdown.classList.toggle('show');
    
    if (dropdown.classList.contains('show')) {
        renderNotifications();
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const notifIcon = document.getElementById('notificationIcon');
    const dropdown = document.getElementById('notificationDropdown');
    
    if (notifIcon && dropdown && !notifIcon.contains(event.target) && !dropdown.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// Add notification
function addNotification(type, title, message) {
    const notification = {
        id: Date.now(),
        type: type, // 'warning', 'danger', 'success', 'info'
        title: title,
        message: message,
        timestamp: new Date().toISOString(),
        read: false
    };
    
    AppData.notifications.unshift(notification);
    
    // Keep only last 50 notifications
    if (AppData.notifications.length > 50) {
        AppData.notifications = AppData.notifications.slice(0, 50);
    }
    
    saveData();
    updateNotificationBadge();
    
    return notification;
}

// Update notification badge count
function updateNotificationBadge() {
    const unreadCount = AppData.notifications.filter(n => !n.read).length;
    const badge = document.getElementById('notifCount');
    
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'block' : 'none';
    }
}

// Render notifications
function renderNotifications() {
    const listContainer = document.getElementById('notificationList');
    
    if (!listContainer) return;
    
    if (AppData.notifications.length === 0) {
        listContainer.innerHTML = `
            <div class="notification-empty">
                <i class="fas fa-bell-slash"></i>
                <p>Tidak ada notifikasi</p>
            </div>
        `;
        return;
    }
    
    // Show only last 10 notifications
    const recentNotifications = AppData.notifications.slice(0, 10);
    
    listContainer.innerHTML = recentNotifications.map(notif => `
        <div class="notification-item ${notif.read ? '' : 'unread'}" onclick="markAsRead(${notif.id})">
            <div class="notification-icon-wrapper ${notif.type}">
                <i class="fas ${getNotificationIcon(notif.type)}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${notif.title}</div>
                <div class="notification-message">${notif.message}</div>
                <div class="notification-time">${formatNotificationTime(notif.timestamp)}</div>
            </div>
        </div>
    `).join('');
}

// Get icon based on notification type
function getNotificationIcon(type) {
    const icons = {
        'warning': 'fa-exclamation-triangle',
        'danger': 'fa-exclamation-circle',
        'success': 'fa-check-circle',
        'info': 'fa-info-circle'
    };
    return icons[type] || 'fa-bell';
}

// Format notification time
function formatNotificationTime(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now - time) / 1000); // seconds
    
    if (diff < 60) return 'Baru saja';
    if (diff < 3600) return `${Math.floor(diff / 60)} menit yang lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} jam yang lalu`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} hari yang lalu`;
    
    return time.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Mark notification as read
function markAsRead(notifId) {
    const notif = AppData.notifications.find(n => n.id === notifId);
    if (notif) {
        notif.read = true;
        saveData();
        updateNotificationBadge();
        renderNotifications();
    }
}

// Clear all notifications
function clearAllNotifications() {
    AppData.notifications.forEach(n => n.read = true);
    saveData();
    updateNotificationBadge();
    renderNotifications();
    showNotification('Semua notifikasi ditandai sebagai dibaca', 'success');
}

// Show all notifications (placeholder)
function showAllNotifications() {
    event.preventDefault();
    document.getElementById('notificationDropdown').classList.remove('show');
    showNotification('Fitur lihat semua notifikasi akan segera hadir', 'info');
}

// Auto-generate notifications for new violations
function notifyNewViolation(siswa, jenisPelanggaran) {
    const title = 'Pelanggaran Baru';
    const message = `${siswa.nama} melakukan ${jenisPelanggaran.nama}`;
    addNotification('warning', title, message);
}

// Auto-generate notifications for high points
function notifyHighPoints(siswa) {
    const batasPoin = AppData.settings.batasPoin || 50;
    if (siswa.totalPoin >= batasPoin) {
        const title = 'Peringatan Poin Tinggi';
        const message = `${siswa.nama} telah mencapai ${siswa.totalPoin} poin (Batas: ${batasPoin})`;
        addNotification('danger', title, message);
    }
}

// Auto-generate notifications for guidance
function notifyNewGuidance(siswa, pembinaan) {
    const title = 'Pembinaan Baru';
    const message = `Pembinaan untuk ${siswa.nama}: ${pembinaan.tindakan}`;
    addNotification('info', title, message);
}

// Initialize notifications on page load
function initNotifications() {
    // Add click event to notification icon
    const notifIcon = document.getElementById('notificationIcon');
    if (notifIcon) {
        notifIcon.addEventListener('click', toggleNotificationDropdown);
    }
    
    updateNotificationBadge();
    
    // Generate demo notifications if empty
    if (AppData.notifications.length === 0) {
        generateDemoNotifications();
    }
}

// Generate demo notifications
function generateDemoNotifications() {
    const demoNotifs = [
        {
            type: 'warning',
            title: 'Pelanggaran Baru',
            message: 'Andi Pratama terlambat masuk sekolah'
        },
        {
            type: 'danger',
            title: 'Peringatan Poin Tinggi',
            message: 'Doni Firmansyah telah mencapai 60 poin'
        },
        {
            type: 'success',
            title: 'Pembinaan Berhasil',
            message: 'Budi Setiawan menunjukkan perbaikan perilaku'
        },
        {
            type: 'info',
            title: 'Laporan Bulanan',
            message: 'Laporan disiplin bulan ini siap diunduh'
        }
    ];
    
    demoNotifs.forEach(notif => {
        addNotification(notif.type, notif.title, notif.message);
    });
}
