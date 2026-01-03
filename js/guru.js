// Data Guru Module
function renderGuruPage() {
    const content = `<div class="page-header"><h1 class="page-title">Data Guru</h1><button class="btn btn-primary" onclick="openGuruModal()"><i class="fas fa-plus"></i> Tambah Guru</button></div><div class="card"><div class="table-responsive"><table class="table"><thead><tr><th>NIP</th><th>Nama</th><th>Jabatan</th><th>Email</th><th>Aksi</th></tr></thead><tbody>${renderGuruTable()}</tbody></table></div></div>`;
    document.getElementById('contentArea').innerHTML = content;
}

function renderGuruTable() {
    if (AppData.guru.length === 0) return '<tr><td colspan="5" class="text-center">Tidak ada data</td></tr>';
    return AppData.guru.map(g => `<tr><td>${g.nip}</td><td>${g.nama}</td><td>${g.jabatan}</td><td>${g.email}</td><td><button class="btn btn-sm btn-primary" onclick="editGuru(${g.id})"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger" onclick="deleteGuru(${g.id})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function openGuruModal(id = null) {
    const guru = id ? AppData.guru.find(g => g.id === id) : null;
    const isEdit = !!guru;
    const modal = `<div class="modal active" id="guruModal"><div class="modal-content"><div class="modal-header"><h2>${isEdit ? 'Edit' : 'Tambah'} Guru</h2><button class="close-modal" onclick="closeModal('guruModal')">&times;</button></div><form onsubmit="saveGuru(event, ${id})"><div style="padding: 24px;"><div class="form-grid"><div class="form-group"><label>NIP *</label><input type="text" class="form-control" name="nip" value="${guru?.nip || ''}" required></div><div class="form-group"><label>Nama Lengkap *</label><input type="text" class="form-control" name="nama" value="${guru?.nama || ''}" required></div><div class="form-group"><label>Jabatan *</label><select class="form-control" name="jabatan" required><option value="">Pilih Jabatan</option><option value="Wali Kelas" ${guru?.jabatan === 'Wali Kelas' ? 'selected' : ''}>Wali Kelas</option><option value="Guru BK" ${guru?.jabatan === 'Guru BK' ? 'selected' : ''}>Guru BK</option><option value="Guru Piket" ${guru?.jabatan === 'Guru Piket' ? 'selected' : ''}>Guru Piket</option><option value="Guru Disiplin" ${guru?.jabatan === 'Guru Disiplin' ? 'selected' : ''}>Guru Disiplin</option></select></div><div class="form-group"><label>Email *</label><input type="email" class="form-control" name="email" value="${guru?.email || ''}" required></div></div></div><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('guruModal')">Batal</button><button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>`;
    document.getElementById('modalsContainer').innerHTML = modal;
}

function saveGuru(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const guru = {id: id || generateId(), nip: formData.get('nip'), nama: formData.get('nama'), jabatan: formData.get('jabatan'), email: formData.get('email')};
    if (id) {const index = AppData.guru.findIndex(g => g.id === id); AppData.guru[index] = guru;} else {AppData.guru.push(guru);}
    saveData(); closeModal('guruModal'); renderGuruPage(); showNotification('Data guru berhasil disimpan!', 'success');
}

function editGuru(id) {openGuruModal(id);}
function deleteGuru(id) {if (confirm('Yakin ingin menghapus data guru ini?')) {AppData.guru = AppData.guru.filter(g => g.id !== id); saveData(); renderGuruPage(); showNotification('Data guru berhasil dihapus!', 'success');}}
