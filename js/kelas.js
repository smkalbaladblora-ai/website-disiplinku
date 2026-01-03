// Data Kelas Module
function renderKelasPage() {
    const content = `
        <div class="page active" id="kelasPage">
            <h2 class="page-title"><i class="fas fa-door-open"></i> Data Kelas</h2>
            
            <div class="card">
                <div class="card-header">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="searchKelas" placeholder="Cari kelas...">
                    </div>
                    <button class="btn btn-primary" onclick="openKelasModal()">
                        <i class="fas fa-plus"></i> Tambah Kelas
                    </button>
                </div>
                
                <div class="table-responsive">
                    <table class="table" id="kelasTable">
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Nama Kelas</th>
                                <th>Jurusan</th>
                                <th>Wali Kelas</th>
                                <th>Jumlah Siswa</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="kelasTableBody"></tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('contentArea').innerHTML = content;
    renderKelasTable();
    
    // Search functionality
    document.getElementById('searchKelas').addEventListener('input', (e) => {
        renderKelasTable(e.target.value);
    });
}

function renderKelasTable(searchTerm = '') {
    const tbody = document.getElementById('kelasTableBody');
    let filteredKelas = AppData.kelas;
    
    if (searchTerm) {
        filteredKelas = AppData.kelas.filter(k => 
            k.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
            k.jurusan.toLowerCase().includes(searchTerm.toLowerCase()) ||
            k.waliKelas.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    if (filteredKelas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">Tidak ada data kelas</td></tr>';
        return;
    }
    
    tbody.innerHTML = filteredKelas.map((kelas, index) => `
        <tr>
            <td>${index + 1}</td>
            <td><strong>${kelas.nama}</strong></td>
            <td><span class="badge badge-info">${kelas.jurusan}</span></td>
            <td>${kelas.waliKelas}</td>
            <td><span class="badge badge-success">${kelas.jumlahSiswa} Siswa</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editKelas(${kelas.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteKelas(${kelas.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function openKelasModal(id = null) {
    const kelas = id ? AppData.kelas.find(k => k.id === id) : null;
    const isEdit = !!kelas;
    
    // Generate jurusan options from AppData.jurusan
    const jurusanOptions = AppData.jurusan.map(j => 
        `<option value="${j.kode}" data-id="${j.id}" ${kelas?.jurusan === j.kode ? 'selected' : ''}>${j.nama} (${j.kode})</option>`
    ).join('');
    
    const modal = `
        <div class="modal active" id="kelasModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${isEdit ? 'Edit' : 'Tambah'} Kelas</h2>
                    <button class="close-modal" onclick="closeModal('kelasModal')">&times;</button>
                </div>
                <form onsubmit="saveKelas(event, ${id})">
                    <div style="padding: 24px;">
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Nama Kelas *</label>
                                <input type="text" class="form-control" id="namaKelas" name="nama" value="${kelas?.nama || ''}" required placeholder="Contoh: X IPA 1">
                            </div>
                            <div class="form-group">
                                <label>Jurusan *</label>
                                <select class="form-control" id="jurusanKelas" name="jurusan" required>
                                    <option value="">Pilih Jurusan</option>
                                    ${jurusanOptions}
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Wali Kelas *</label>
                                <select class="form-control" id="waliKelas" name="waliKelas" required>
                                    <option value="">Pilih Wali Kelas</option>
                                    ${AppData.guru.map(g => `<option value="${g.nama}" ${kelas?.waliKelas === g.nama ? 'selected' : ''}>${g.nama}</option>`).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Jumlah Siswa</label>
                                <input type="number" class="form-control" id="jumlahSiswa" name="jumlahSiswa" value="${kelas?.jumlahSiswa || 0}" min="0">
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="closeModal('kelasModal')">Batal</button>
                        <button type="submit" class="btn btn-primary">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('modalsContainer').innerHTML = modal;
}

function saveKelas(e, id) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const jurusanSelect = document.getElementById('jurusanKelas');
    const selectedOption = jurusanSelect.options[jurusanSelect.selectedIndex];
    const jurusanId = selectedOption.dataset.id ? parseInt(selectedOption.dataset.id) : null;
    
    const kelasData = {
        id: id || generateId(),
        nama: formData.get('nama'),
        jurusan: formData.get('jurusan'),
        jurusanId: jurusanId,
        waliKelas: formData.get('waliKelas'),
        jumlahSiswa: parseInt(formData.get('jumlahSiswa')) || 0
    };
    
    if (id) {
        const index = AppData.kelas.findIndex(k => k.id === id);
        AppData.kelas[index] = kelasData;
    } else {
        AppData.kelas.push(kelasData);
    }
    
    // Update jumlah kelas di jurusan
    updateJurusanKelasCount();
    
    saveData();
    closeModal('kelasModal');
    renderKelasPage();
    showNotification('Data kelas berhasil disimpan!', 'success');
}

function editKelas(id) {
    openKelasModal(id);
}

function deleteKelas(id) {
    if (confirm('Yakin ingin menghapus data kelas ini?')) {
        AppData.kelas = AppData.kelas.filter(k => k.id !== id);
        
        // Update jumlah kelas di jurusan
        updateJurusanKelasCount();
        
        saveData();
        renderKelasPage();
        showNotification('Data kelas berhasil dihapus!', 'success');
    }
}
