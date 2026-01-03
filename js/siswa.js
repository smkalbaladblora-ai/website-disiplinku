// Data Siswa Module
function renderSiswaPage() {
    const content = `<div class="page-header"><h1 class="page-title">Data Siswa</h1><button class="btn btn-primary" onclick="openSiswaModal()"><i class="fas fa-plus"></i> Tambah Siswa</button></div><div class="card"><div class="card-header"><div class="search-box"><i class="fas fa-search"></i><input type="text" id="searchSiswa" placeholder="Cari siswa..." onkeyup="filterSiswa()"></div><select id="filterKelas" class="form-select" onchange="filterSiswa()"><option value="">Semua Kelas</option>${AppData.kelas.map(k => `<option value="${k.nama}">${k.nama}</option>`).join('')}</select></div><div class="table-responsive"><table class="table"><thead><tr><th>NIS</th><th>Nama</th><th>Kelas</th><th>Total Poin</th><th>Status</th><th>Aksi</th></tr></thead><tbody id="siswaTableBody">${renderSiswaTable()}</tbody></table></div></div>`;
    document.getElementById('contentArea').innerHTML = content;
}

function renderSiswaTable(filtered = null) {
    const siswaList = filtered || AppData.siswa;
    if (siswaList.length === 0) return '<tr><td colspan="6" class="text-center">Tidak ada data</td></tr>';
    return siswaList.map(s => `<tr><td>${s.nis}</td><td>${s.nama}</td><td>${s.kelas}</td><td><span class="badge ${s.totalPoin > 50 ? 'badge-danger' : s.totalPoin > 20 ? 'badge-warning' : 'badge-success'}">${s.totalPoin}</span></td><td><span class="badge badge-${getStatusBadge(s.status)}">${s.status}</span></td><td><button class="btn btn-sm btn-primary" onclick="editSiswa(${s.id})"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger" onclick="deleteSiswa(${s.id})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function filterSiswa() {
    const search = document.getElementById('searchSiswa').value.toLowerCase();
    const kelasFilter = document.getElementById('filterKelas').value;
    let filtered = AppData.siswa;
    if (search) filtered = filtered.filter(s => s.nama.toLowerCase().includes(search) || s.nis.includes(search));
    if (kelasFilter) filtered = filtered.filter(s => s.kelas === kelasFilter);
    document.getElementById('siswaTableBody').innerHTML = renderSiswaTable(filtered);
}

function openSiswaModal(id = null) {
    const siswa = id ? AppData.siswa.find(s => s.id === id) : null;
    const isEdit = !!siswa;
    const modal = `<div class="modal active" id="siswaModal"><div class="modal-content"><div class="modal-header"><h2>${isEdit ? 'Edit' : 'Tambah'} Siswa</h2><button class="close-modal" onclick="closeModal('siswaModal')">&times;</button></div><form onsubmit="saveSiswa(event, ${id})"><div style="padding: 24px;"><div class="form-grid"><div class="form-group"><label>NIS *</label><input type="text" class="form-control" name="nis" value="${siswa?.nis || ''}" required></div><div class="form-group"><label>Nama Lengkap *</label><input type="text" class="form-control" name="nama" value="${siswa?.nama || ''}" required></div><div class="form-group"><label>Kelas *</label><select class="form-control" name="kelasId" required><option value="">Pilih Kelas</option>${AppData.kelas.map(k => `<option value="${k.id}" ${siswa?.kelasId === k.id ? 'selected' : ''}>${k.nama}</option>`).join('')}</select></div><div class="form-group"><label>Jenis Kelamin *</label><select class="form-control" name="jenisKelamin" required><option value="">Pilih</option><option value="L" ${siswa?.jenisKelamin === 'L' ? 'selected' : ''}>Laki-laki</option><option value="P" ${siswa?.jenisKelamin === 'P' ? 'selected' : ''}>Perempuan</option></select></div><div class="form-group"><label>Tanggal Lahir</label><input type="date" class="form-control" name="tanggalLahir" value="${siswa?.tanggalLahir || ''}"></div><div class="form-group"><label>Alamat</label><textarea class="form-control" name="alamat" rows="2">${siswa?.alamat || ''}</textarea></div><div class="form-group"><label>No. Telepon Orang Tua</label><input type="tel" class="form-control" name="noTelepon" value="${siswa?.noTelepon || ''}"></div><div class="form-group"><label>Status</label><select class="form-control" name="status"><option value="aktif" ${siswa?.status === 'aktif' ? 'selected' : ''}>Aktif</option><option value="nonaktif" ${siswa?.status === 'nonaktif' ? 'selected' : ''}>Non-Aktif</option></select></div></div></div><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('siswaModal')">Batal</button><button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>`;
    document.getElementById('modalsContainer').innerHTML = modal;
}

function saveSiswa(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const kelas = AppData.kelas.find(k => k.id == formData.get('kelasId'));
    const siswa = {id: id || generateId(), nis: formData.get('nis'), nama: formData.get('nama'), kelasId: parseInt(formData.get('kelasId')), kelas: kelas.nama, jenisKelamin: formData.get('jenisKelamin'), tanggalLahir: formData.get('tanggalLahir'), alamat: formData.get('alamat'), noTelepon: formData.get('noTelepon'), status: formData.get('status'), totalPoin: id ? AppData.siswa.find(s => s.id === id).totalPoin : 0};
    if (id) {const index = AppData.siswa.findIndex(s => s.id === id); AppData.siswa[index] = siswa;} else {AppData.siswa.push(siswa);}
    saveData(); closeModal('siswaModal'); renderSiswaPage(); showNotification('Data siswa berhasil disimpan!', 'success');
}

function editSiswa(id) {openSiswaModal(id);}
function deleteSiswa(id) {if (confirm('Yakin ingin menghapus data siswa ini?')) {AppData.siswa = AppData.siswa.filter(s => s.id !== id); saveData(); renderSiswaPage(); showNotification('Data siswa berhasil dihapus!', 'success');}}
