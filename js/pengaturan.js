// Pengaturan Module
function renderPengaturanPage() {
    const user = AppData.currentUser;
    const settings = AppData.settings;
    
    const content = `
        <div class="page active" id="pengaturanPage">
            <h2 class="page-title"><i class="fas fa-cog"></i> Pengaturan</h2>
            
            <!-- Data Sekolah -->
            ${user.role === 'admin' ? `
            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-school"></i> Data Sekolah</h3>
                </div>
                <form id="sekolahForm" style="padding: 24px;">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Nama Sekolah *</label>
                            <input type="text" id="namaSekolah" class="form-control" value="${settings.namaSekolah || ''}" placeholder="SMA NEGERI 1 KOTA">
                        </div>
                        <div class="form-group">
                            <label>Tahun Ajaran *</label>
                            <input type="text" id="tahunAjaran" class="form-control" value="${settings.tahunAjaran || ''}" placeholder="2024/2025">
                        </div>
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Alamat Sekolah *</label>
                            <input type="text" id="alamatSekolah" class="form-control" value="${settings.alamatSekolah || ''}" placeholder="Jl. Pendidikan No. 123, Kota">
                        </div>
                        <div class="form-group">
                            <label>Kota *</label>
                            <input type="text" id="kota" class="form-control" value="${settings.kota || ''}" placeholder="Nama Kota">
                        </div>
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Nama Kepala Sekolah *</label>
                            <input type="text" id="kepalaSekolah" class="form-control" value="${settings.kepalaSekolah || ''}" placeholder="Dr. H. Ahmad Suryadi, M.Pd">
                        </div>
                        <div class="form-group">
                            <label>NIP Kepala Sekolah *</label>
                            <input type="text" id="nipKepalaSekolah" class="form-control" value="${settings.nipKepalaSekolah || ''}" placeholder="196505121990031007">
                        </div>
                    </div>
                    <div class="form-actions" style="margin-top: 20px;">
                        <button type="button" class="btn btn-primary" onclick="updateDataSekolah()">
                            <i class="fas fa-save"></i> Simpan Data Sekolah
                        </button>
                    </div>
                </form>
            </div>
            ` : ''}
            
            <!-- Profil Guru (untuk guru dan wali) -->
            ${(user.role === 'guru' || user.role === 'wali') ? `
            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-chalkboard-teacher"></i> Profil ${user.role === 'guru' ? 'Guru' : 'Wali Kelas'}</h3>
                </div>
                <form id="profilGuruForm" style="padding: 24px;">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Nama Lengkap *</label>
                            <input type="text" id="namaGuru" class="form-control" value="${user.nama}" placeholder="Nama lengkap dengan gelar">
                        </div>
                        <div class="form-group">
                            <label>NIP *</label>
                            <input type="text" id="nipGuru" class="form-control" value="${user.nip || ''}" placeholder="Nomor Induk Pegawai">
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" id="emailGuru" class="form-control" value="${user.email}" placeholder="email@sekolah.com">
                        </div>
                        <div class="form-group">
                            <label>No. Telepon</label>
                            <input type="text" id="teleponGuru" class="form-control" value="${user.telepon || ''}" placeholder="08xxxxxxxxxx">
                        </div>
                        <div class="form-group">
                            <label>Mata Pelajaran</label>
                            <input type="text" id="mataPelajaranGuru" class="form-control" value="${user.mataPelajaran || ''}" placeholder="Contoh: Matematika">
                        </div>
                        <div class="form-group">
                            <label>Jabatan</label>
                            <select id="jabatanGuru" class="form-control">
                                <option value="">Pilih Jabatan</option>
                                <option value="Guru Mata Pelajaran" ${user.jabatan === 'Guru Mata Pelajaran' ? 'selected' : ''}>Guru Mata Pelajaran</option>
                                <option value="Wali Kelas" ${user.jabatan === 'Wali Kelas' ? 'selected' : ''}>Wali Kelas</option>
                                <option value="Guru BK" ${user.jabatan === 'Guru BK' ? 'selected' : ''}>Guru BK</option>
                                <option value="Guru Piket" ${user.jabatan === 'Guru Piket' ? 'selected' : ''}>Guru Piket</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Alamat</label>
                        <textarea id="alamatGuru" class="form-control" rows="2" placeholder="Alamat lengkap">${user.alamat || ''}</textarea>
                    </div>
                    <div class="form-actions" style="margin-top: 20px;">
                        <button type="button" class="btn btn-primary" onclick="updateProfilGuru()">
                            <i class="fas fa-save"></i> Simpan Profil Guru
                        </button>
                    </div>
                </form>
            </div>
            ` : ''}
            
            <!-- Profil Pengguna -->
            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-user"></i> Profil Pengguna</h3>
                </div>
                <form id="profilForm" style="padding: 24px;">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Nama Lengkap</label>
                            <input type="text" id="namaLengkap" class="form-control" value="${user.nama}">
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" id="email" class="form-control" value="${user.email}">
                        </div>
                        <div class="form-group">
                            <label>${user.role === 'siswa' ? 'NIS' : 'NIP'}</label>
                            <input type="text" id="nipPengguna" class="form-control" value="${user.nip || user.nis || ''}" placeholder="${user.role === 'siswa' ? 'Nomor Induk Siswa' : 'Nomor Induk Pegawai'}">
                        </div>
                        ${(user.role === 'admin' || user.role === 'guru' || user.role === 'wali') ? `
                        <div class="form-group">
                            <label>Jabatan</label>
                            <select id="jabatanPengguna" class="form-control">
                                <option value="">Pilih Jabatan</option>
                                <option value="Guru Mata Pelajaran" ${user.jabatan === 'Guru Mata Pelajaran' ? 'selected' : ''}>Guru Mata Pelajaran</option>
                                <option value="Wali Kelas" ${user.jabatan === 'Wali Kelas' ? 'selected' : ''}>Wali Kelas</option>
                                <option value="Guru BK" ${user.jabatan === 'Guru BK' ? 'selected' : ''}>Guru BK</option>
                                <option value="Kepala Sekolah" ${user.jabatan === 'Kepala Sekolah' ? 'selected' : ''}>Kepala Sekolah</option>
                                <option value="Wakil Kepala Sekolah" ${user.jabatan === 'Wakil Kepala Sekolah' ? 'selected' : ''}>Wakil Kepala Sekolah</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Mata Pelajaran</label>
                            <input type="text" id="mataPelajaranPengguna" class="form-control" value="${user.mataPelajaran || ''}" placeholder="Contoh: Matematika">
                        </div>
                        <div class="form-group">
                            <label>Telepon</label>
                            <input type="text" id="teleponPengguna" class="form-control" value="${user.telepon || ''}" placeholder="08xxxxxxxxxx">
                        </div>
                        <div class="form-group">
                            <label>Alamat</label>
                            <textarea id="alamatPengguna" class="form-control" rows="2" placeholder="Alamat lengkap">${user.alamat || ''}</textarea>
                        </div>
                        ` : ''}
                        <div class="form-group">
                            <label>Username</label>
                            <input type="text" id="usernameSettings" class="form-control" value="${user.username}" disabled>
                        </div>
                        <div class="form-group">
                            <label>Role</label>
                            <input type="text" id="roleSettings" class="form-control" value="${getRoleName(user.role)}" disabled>
                        </div>
                    </div>
                    <div class="form-actions" style="margin-top: 20px;">
                        <button type="button" class="btn btn-primary" onclick="updateProfil()">
                            <i class="fas fa-save"></i> Simpan Perubahan
                        </button>
                    </div>
                </form>
            </div>
            
            <!-- Ubah Password -->
            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-key"></i> Ubah Password</h3>
                </div>
                <form id="passwordForm" style="padding: 24px;">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Password Lama</label>
                            <input type="password" id="oldPassword" class="form-control" placeholder="Masukkan password lama">
                        </div>
                        <div class="form-group">
                            <label>Password Baru</label>
                            <input type="password" id="newPassword" class="form-control" placeholder="Minimal 6 karakter">
                        </div>
                        <div class="form-group">
                            <label>Konfirmasi Password Baru</label>
                            <input type="password" id="confirmPassword" class="form-control" placeholder="Ulangi password baru">
                        </div>
                    </div>
                    <div class="form-actions" style="margin-top: 20px;">
                        <button type="button" class="btn btn-primary" onclick="updatePassword()">
                            <i class="fas fa-key"></i> Ubah Password
                        </button>
                    </div>
                </form>
            </div>
            
            <!-- Pengaturan Aplikasi -->
            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-sliders-h"></i> Pengaturan Aplikasi</h3>
                </div>
                <div style="padding: 24px;">
                    <div class="settings-list">
                        <div class="setting-item">
                            <div class="setting-info">
                                <h4>Dark Mode</h4>
                                <p>Aktifkan tema gelap</p>
                            </div>
                            <label class="switch">
                                <input type="checkbox" id="darkModeToggle" ${AppData.settings.darkMode ? 'checked' : ''} onchange="toggleDarkMode()">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <div class="setting-item">
                            <div class="setting-info">
                                <h4>Notifikasi</h4>
                                <p>Terima notifikasi pelanggaran baru</p>
                            </div>
                            <label class="switch">
                                <input type="checkbox" id="notifToggle" ${AppData.settings.notifications ? 'checked' : ''} onchange="toggleNotifications()">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <div class="setting-item">
                            <div class="setting-info">
                                <h4>Batas Poin Pelanggaran</h4>
                                <p>Poin maksimal sebelum tindakan lanjut</p>
                            </div>
                            <div style="display: flex; gap: 10px; align-items: center;">
                                <input type="number" id="batasPoin" class="form-control" value="${AppData.settings.batasPoin}" style="width: 100px;">
                                <button class="btn btn-primary" onclick="saveSettings()">
                                    <i class="fas fa-save"></i> Simpan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('contentArea').innerHTML = content;
}

function updateProfilGuru() {
    const nama = document.getElementById('namaGuru').value;
    const nip = document.getElementById('nipGuru').value;
    const email = document.getElementById('emailGuru').value;
    const telepon = document.getElementById('teleponGuru').value;
    const mataPelajaran = document.getElementById('mataPelajaranGuru').value;
    const jabatan = document.getElementById('jabatanGuru').value;
    const alamat = document.getElementById('alamatGuru').value;
    
    if (!nama || !nip) {
        showNotification('Nama dan NIP harus diisi!', 'error');
        return;
    }
    
    // Update currentUser
    AppData.currentUser.nama = nama;
    AppData.currentUser.nip = nip;
    AppData.currentUser.email = email;
    AppData.currentUser.telepon = telepon;
    AppData.currentUser.mataPelajaran = mataPelajaran;
    AppData.currentUser.jabatan = jabatan;
    AppData.currentUser.alamat = alamat;
    
    // Update users array
    const userIndex = AppData.users.findIndex(u => u.username === AppData.currentUser.username);
    if (userIndex !== -1) {
        AppData.users[userIndex].nama = nama;
        AppData.users[userIndex].nip = nip;
        AppData.users[userIndex].email = email;
        AppData.users[userIndex].telepon = telepon;
        AppData.users[userIndex].mataPelajaran = mataPelajaran;
        AppData.users[userIndex].jabatan = jabatan;
        AppData.users[userIndex].alamat = alamat;
    }
    
    // Update atau tambah ke data guru
    const guruIndex = AppData.guru.findIndex(g => g.nama === nama || g.nip === nip);
    if (guruIndex !== -1) {
        // Update existing
        AppData.guru[guruIndex].nama = nama;
        AppData.guru[guruIndex].nip = nip;
        AppData.guru[guruIndex].email = email;
        AppData.guru[guruIndex].telepon = telepon;
        AppData.guru[guruIndex].mataPelajaran = mataPelajaran;
        AppData.guru[guruIndex].jabatan = jabatan;
        AppData.guru[guruIndex].alamat = alamat;
    } else {
        // Add new
        AppData.guru.push({
            id: AppData.guru.length + 1,
            nama: nama,
            nip: nip,
            email: email,
            telepon: telepon,
            mataPelajaran: mataPelajaran,
            jabatan: jabatan,
            alamat: alamat
        });
    }
    
    localStorage.setItem('currentUser', JSON.stringify(AppData.currentUser));
    saveData();
    updateUserInfo();
    showNotification('Profil guru berhasil diperbarui!', 'success');
}

function updateProfil() {
    const nama = document.getElementById('namaLengkap').value;
    const email = document.getElementById('email').value;
    const nipPenggunaInput = document.getElementById('nipPengguna');
    const nipPengguna = nipPenggunaInput ? nipPenggunaInput.value : null;
    
    // Get additional fields for guru/wali
    const jabatanInput = document.getElementById('jabatanPengguna');
    const mataPelajaranInput = document.getElementById('mataPelajaranPengguna');
    const teleponInput = document.getElementById('teleponPengguna');
    const alamatInput = document.getElementById('alamatPengguna');
    
    const jabatan = jabatanInput ? jabatanInput.value : null;
    const mataPelajaran = mataPelajaranInput ? mataPelajaranInput.value : null;
    const telepon = teleponInput ? teleponInput.value : null;
    const alamat = alamatInput ? alamatInput.value : null;
    
    AppData.currentUser.nama = nama;
    AppData.currentUser.email = email;
    
    // Simpan sebagai NIP atau NIS tergantung role
    if (nipPengguna !== null && nipPengguna !== '') {
        if (AppData.currentUser.role === 'siswa') {
            AppData.currentUser.nis = nipPengguna;
        } else {
            AppData.currentUser.nip = nipPengguna;
        }
    }
    
    // Simpan field tambahan untuk admin/guru/wali
    if (AppData.currentUser.role === 'admin' || AppData.currentUser.role === 'guru' || AppData.currentUser.role === 'wali') {
        if (jabatan) AppData.currentUser.jabatan = jabatan;
        if (mataPelajaran) AppData.currentUser.mataPelajaran = mataPelajaran;
        if (telepon) AppData.currentUser.telepon = telepon;
        if (alamat) AppData.currentUser.alamat = alamat;
    }
    
    const userIndex = AppData.users.findIndex(u => u.username === AppData.currentUser.username);
    if (userIndex !== -1) {
        AppData.users[userIndex].nama = nama;
        AppData.users[userIndex].email = email;
        if (nipPengguna !== null && nipPengguna !== '') {
            if (AppData.currentUser.role === 'siswa') {
                AppData.users[userIndex].nis = nipPengguna;
            } else {
                AppData.users[userIndex].nip = nipPengguna;
            }
        }
        
        // Update field tambahan di users array
        if (AppData.currentUser.role === 'admin' || AppData.currentUser.role === 'guru' || AppData.currentUser.role === 'wali') {
            if (jabatan) AppData.users[userIndex].jabatan = jabatan;
            if (mataPelajaran) AppData.users[userIndex].mataPelajaran = mataPelajaran;
            if (telepon) AppData.users[userIndex].telepon = telepon;
            if (alamat) AppData.users[userIndex].alamat = alamat;
        }
    }
    
    // Update data guru jika user adalah guru/wali
    if ((AppData.currentUser.role === 'guru' || AppData.currentUser.role === 'wali') && nipPengguna) {
        const guruIndex = AppData.guru.findIndex(g => g.nama === nama || g.nip === nipPengguna);
        if (guruIndex !== -1) {
            AppData.guru[guruIndex].nip = nipPengguna;
            if (jabatan) AppData.guru[guruIndex].jabatan = jabatan;
            if (mataPelajaran) AppData.guru[guruIndex].mataPelajaran = mataPelajaran;
            if (telepon) AppData.guru[guruIndex].telepon = telepon;
            if (alamat) AppData.guru[guruIndex].alamat = alamat;
        }
    }
    
    // Update data siswa jika user adalah siswa
    if (AppData.currentUser.role === 'siswa' && nipPengguna) {
        const siswaIndex = AppData.siswa.findIndex(s => s.nama === nama || s.nis === nipPengguna);
        if (siswaIndex !== -1) {
            AppData.siswa[siswaIndex].nis = nipPengguna;
        }
    }
    
    localStorage.setItem('currentUser', JSON.stringify(AppData.currentUser));
    saveData();
    updateUserInfo();
    showNotification('Profil berhasil diperbarui!', 'success');
}

function updatePassword() {
    const oldPass = document.getElementById('oldPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    if (!oldPass || !newPass || !confirmPass) {showNotification('Semua field harus diisi!', 'error'); return;}
    if (oldPass !== AppData.currentUser.password) {showNotification('Password lama salah!', 'error'); return;}
    if (newPass !== confirmPass) {showNotification('Password baru tidak cocok!', 'error'); return;}
    if (newPass.length < 6) {showNotification('Password minimal 6 karakter!', 'error'); return;}
    AppData.currentUser.password = newPass;
    const userIndex = AppData.users.findIndex(u => u.username === AppData.currentUser.username);
    if (userIndex !== -1) {AppData.users[userIndex].password = newPass;}
    localStorage.setItem('currentUser', JSON.stringify(AppData.currentUser));
    saveData();
    document.getElementById('oldPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
    showNotification('Password berhasil diubah!', 'success');
}

function toggleDarkMode() {
    AppData.settings.darkMode = document.getElementById('darkModeToggle').checked;
    document.body.classList.toggle('dark-mode', AppData.settings.darkMode);
    saveData();
}

function toggleNotifications() {
    AppData.settings.notifications = document.getElementById('notifToggle').checked;
    saveData();
}

function saveSettings() {
    AppData.settings.batasPoin = parseInt(document.getElementById('batasPoin').value);
    saveData();
    showNotification('Pengaturan berhasil disimpan!', 'success');
}

function updateDataSekolah() {
    const namaSekolah = document.getElementById('namaSekolah').value;
    const alamatSekolah = document.getElementById('alamatSekolah').value;
    const kota = document.getElementById('kota').value;
    const kepalaSekolah = document.getElementById('kepalaSekolah').value;
    const nipKepalaSekolah = document.getElementById('nipKepalaSekolah').value;
    const tahunAjaran = document.getElementById('tahunAjaran').value;
    
    if (!namaSekolah || !alamatSekolah || !kota || !kepalaSekolah || !nipKepalaSekolah || !tahunAjaran) {
        showNotification('Semua field harus diisi!', 'error');
        return;
    }
    
    AppData.settings.namaSekolah = namaSekolah;
    AppData.settings.alamatSekolah = alamatSekolah;
    AppData.settings.kota = kota;
    AppData.settings.kepalaSekolah = kepalaSekolah;
    AppData.settings.nipKepalaSekolah = nipKepalaSekolah;
    AppData.settings.tahunAjaran = tahunAjaran;
    
    saveData();
    showNotification('Data sekolah berhasil disimpan!', 'success');
}

function getRoleName(role) {
    const roles = {
        'admin': 'Administrator',
        'guru': 'Guru',
        'wali': 'Wali Kelas',
        'siswa': 'Siswa'
    };
    return roles[role] || role;
}

