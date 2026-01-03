// Jurusan Management Module

function renderJurusanPage() {
    const content = `
        <div class="page active" id="jurusanPage">
            <h2 class="page-title"><i class="fas fa-book"></i> Data Jurusan</h2>
            
            <div class="card">
                <div class="card-header">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchJurusan" placeholder="Cari jurusan...">
                    </div>
                    <button class="btn btn-primary" onclick="showAddJurusanModal()">
                        <i class="fas fa-plus"></i> Tambah Jurusan
                    </button>
                </div>
                
                <div class="table-responsive">
                    <table class="table" id="jurusanTable">
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Kode</th>
                                <th>Nama Jurusan</th>
                                <th>Deskripsi</th>
                                <th>Jumlah Kelas</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="jurusanTableBody"></tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('contentArea').innerHTML = content;
    renderJurusanTable();
    
    // Search functionality
    document.getElementById('searchJurusan').addEventListener('input', (e) => {
        renderJurusanTable(e.target.value);
    });
}

function renderJurusanTable(searchTerm = '') {
    const tbody = document.getElementById('jurusanTableBody');
    let filteredJurusan = AppData.jurusan;
    
    if (searchTerm) {
        filteredJurusan = AppData.jurusan.filter(j => 
            j.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
            j.kode.toLowerCase().includes(searchTerm.toLowerCase()) ||
            j.deskripsi.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    if (filteredJurusan.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">Tidak ada data jurusan</td></tr>';
        return;
    }
    
    tbody.innerHTML = filteredJurusan.map((jurusan, index) => `
        <tr>
            <td>${index + 1}</td>
            <td><span class="badge badge-info">${jurusan.kode}</span></td>
            <td><strong>${jurusan.nama}</strong></td>
            <td>${jurusan.deskripsi}</td>
            <td><span class="badge badge-success">${jurusan.jumlahKelas} Kelas</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="showEditJurusanModal(${jurusan.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteJurusan(${jurusan.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function showAddJurusanModal() {
    const modal = `
        <div class="modal active" id="jurusanModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Tambah Jurusan</h2>
                    <button class="close-modal" onclick="closeModal('jurusanModal')">&times;</button>
                </div>
                <form onsubmit="saveJurusan(event)">
                    <div style="padding: 24px;">
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Kode Jurusan *</label>
                                <input type="text" class="form-control" id="kodeJurusan" required placeholder="Contoh: IPA, IPS, TKJ">
                            </div>
                            <div class="form-group">
                                <label>Nama Jurusan *</label>
                                <input type="text" class="form-control" id="namaJurusan" required placeholder="Contoh: Ilmu Pengetahuan Alam">
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Deskripsi</label>
                            <textarea class="form-control" id="deskripsiJurusan" rows="3" placeholder="Deskripsi singkat tentang jurusan ini..."></textarea>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="closeModal('jurusanModal')">Batal</button>
                        <button type="submit" class="btn btn-primary">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modalsContainer').innerHTML = modal;
}

function showEditJurusanModal(id) {
    const jurusan = AppData.jurusan.find(j => j.id === id);
    if (!jurusan) return;
    
    const modal = `
        <div class="modal active" id="jurusanModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Edit Jurusan</h2>
                    <button class="close-modal" onclick="closeModal('jurusanModal')">&times;</button>
                </div>
                <form onsubmit="updateJurusan(event, ${id})">
                    <div style="padding: 24px;">
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Kode Jurusan *</label>
                                <input type="text" class="form-control" id="kodeJurusan" value="${jurusan.kode}" required>
                            </div>
                            <div class="form-group">
                                <label>Nama Jurusan *</label>
                                <input type="text" class="form-control" id="namaJurusan" value="${jurusan.nama}" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Deskripsi</label>
                            <textarea class="form-control" id="deskripsiJurusan" rows="3">${jurusan.deskripsi}</textarea>
                        </div>
                        <div class="alert alert-info">
                            <i class="fas fa-info-circle"></i> Jurusan ini memiliki <strong>${jurusan.jumlahKelas} kelas</strong>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="closeModal('jurusanModal')">Batal</button>
                        <button type="submit" class="btn btn-primary">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modalsContainer').innerHTML = modal;
}

function saveJurusan(event) {
    event.preventDefault();
    
    const kode = document.getElementById('kodeJurusan').value.trim().toUpperCase();
    const nama = document.getElementById('namaJurusan').value.trim();
    const deskripsi = document.getElementById('deskripsiJurusan').value.trim();
    
    // Check if kode already exists
    const exists = AppData.jurusan.some(j => j.kode === kode);
    if (exists) {
        showNotification('Kode jurusan sudah digunakan!', 'error');
        return;
    }
    
    const newJurusan = {
        id: generateId(),
        kode: kode,
        nama: nama,
        deskripsi: deskripsi,
        jumlahKelas: 0
    };
    
    AppData.jurusan.push(newJurusan);
    saveData();
    
    closeModal('jurusanModal');
    renderJurusanTable();
    showNotification('Jurusan berhasil ditambahkan!', 'success');
}

function updateJurusan(event, id) {
    event.preventDefault();
    
    const jurusan = AppData.jurusan.find(j => j.id === id);
    if (!jurusan) return;
    
    const kode = document.getElementById('kodeJurusan').value.trim().toUpperCase();
    const nama = document.getElementById('namaJurusan').value.trim();
    const deskripsi = document.getElementById('deskripsiJurusan').value.trim();
    
    // Check if kode already exists (excluding current jurusan)
    const exists = AppData.jurusan.some(j => j.kode === kode && j.id !== id);
    if (exists) {
        showNotification('Kode jurusan sudah digunakan!', 'error');
        return;
    }
    
    const oldKode = jurusan.kode;
    jurusan.kode = kode;
    jurusan.nama = nama;
    jurusan.deskripsi = deskripsi;
    
    // Update related kelas
    AppData.kelas.forEach(kelas => {
        if (kelas.jurusanId === id) {
            kelas.jurusan = kode;
        }
    });
    
    saveData();
    
    closeModal('jurusanModal');
    renderJurusanTable();
    showNotification('Jurusan berhasil diupdate!', 'success');
}

function deleteJurusan(id) {
    const jurusan = AppData.jurusan.find(j => j.id === id);
    if (!jurusan) return;
    
    // Check if jurusan has classes
    const hasClasses = AppData.kelas.some(k => k.jurusanId === id);
    
    if (hasClasses) {
        if (!confirm(`Jurusan "${jurusan.nama}" memiliki ${jurusan.jumlahKelas} kelas. Yakin ingin menghapus? Kelas akan tetap ada tapi tidak terhubung dengan jurusan.`)) {
            return;
        }
        
        // Remove jurusan reference from classes
        AppData.kelas.forEach(kelas => {
            if (kelas.jurusanId === id) {
                kelas.jurusan = '-';
                kelas.jurusanId = null;
            }
        });
    } else {
        if (!confirm(`Yakin ingin menghapus jurusan "${jurusan.nama}"?`)) {
            return;
        }
    }
    
    AppData.jurusan = AppData.jurusan.filter(j => j.id !== id);
    saveData();
    
    renderJurusanTable();
    showNotification('Jurusan berhasil dihapus!', 'success');
}

// Update jumlah kelas when kelas data changes
function updateJurusanKelasCount() {
    AppData.jurusan.forEach(jurusan => {
        jurusan.jumlahKelas = AppData.kelas.filter(k => k.jurusanId === jurusan.id).length;
    });
    saveData();
}
