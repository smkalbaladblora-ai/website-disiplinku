// Jenis Pelanggaran & Pelanggaran Module
function renderJenisPelanggaranPage() {
    const content = `<div class="page-header"><h1 class="page-title">Jenis Pelanggaran</h1><button class="btn btn-primary" onclick="openJenisPelanggaranModal()"><i class="fas fa-plus"></i> Tambah Jenis Pelanggaran</button></div><div class="card"><div class="table-responsive"><table class="table"><thead><tr><th>Nama Pelanggaran</th><th>Kategori</th><th>Poin</th><th>Aksi</th></tr></thead><tbody>${renderJenisPelanggaranTable()}</tbody></table></div></div>`;
    document.getElementById('contentArea').innerHTML = content;
}

function renderJenisPelanggaranTable() {
    if (AppData.jenisPelanggaran.length === 0) return '<tr><td colspan="4" class="text-center">Tidak ada data</td></tr>';
    return AppData.jenisPelanggaran.map(jp => `<tr><td>${jp.nama}</td><td><span class="badge badge-${jp.kategori === 'Ringan' ? 'success' : jp.kategori === 'Sedang' ? 'warning' : 'danger'}">${jp.kategori}</span></td><td>${jp.poin}</td><td><button class="btn btn-sm btn-primary" onclick="editJenisPelanggaran(${jp.id})"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-danger" onclick="deleteJenisPelanggaran(${jp.id})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function openJenisPelanggaranModal(id = null) {
    const jp = id ? AppData.jenisPelanggaran.find(j => j.id === id) : null;
    const isEdit = !!jp;
    const modal = `<div class="modal active" id="jenisPelanggaranModal"><div class="modal-content"><div class="modal-header"><h2>${isEdit ? 'Edit' : 'Tambah'} Jenis Pelanggaran</h2><button class="close-modal" onclick="closeModal('jenisPelanggaranModal')">&times;</button></div><form onsubmit="saveJenisPelanggaran(event, ${id})"><div style="padding: 24px;"><div class="form-grid"><div class="form-group"><label>Nama Pelanggaran *</label><input type="text" class="form-control" name="nama" value="${jp?.nama || ''}" required></div><div class="form-group"><label>Kategori *</label><select class="form-control" name="kategori" required><option value="">Pilih Kategori</option><option value="Ringan" ${jp?.kategori === 'Ringan' ? 'selected' : ''}>Ringan</option><option value="Sedang" ${jp?.kategori === 'Sedang' ? 'selected' : ''}>Sedang</option><option value="Berat" ${jp?.kategori === 'Berat' ? 'selected' : ''}>Berat</option></select></div><div class="form-group"><label>Poin *</label><input type="number" class="form-control" name="poin" value="${jp?.poin || ''}" required min="1"></div></div></div><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('jenisPelanggaranModal')">Batal</button><button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>`;
    document.getElementById('modalsContainer').innerHTML = modal;
}

function saveJenisPelanggaran(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const jp = {id: id || generateId(), nama: formData.get('nama'), kategori: formData.get('kategori'), poin: parseInt(formData.get('poin'))};
    if (id) {const index = AppData.jenisPelanggaran.findIndex(j => j.id === id); AppData.jenisPelanggaran[index] = jp;} else {AppData.jenisPelanggaran.push(jp);}
    saveData(); closeModal('jenisPelanggaranModal'); renderJenisPelanggaranPage(); showNotification('Data jenis pelanggaran berhasil disimpan!', 'success');
}

function editJenisPelanggaran(id) {openJenisPelanggaranModal(id);}
function deleteJenisPelanggaran(id) {if (confirm('Yakin ingin menghapus jenis pelanggaran ini?')) {AppData.jenisPelanggaran = AppData.jenisPelanggaran.filter(j => j.id !== id); saveData(); renderJenisPelanggaranPage(); showNotification('Data jenis pelanggaran berhasil dihapus!', 'success');}}

// Input Pelanggaran
function renderPelanggaranPage() {
    const content = `<div class="page-header"><h1 class="page-title">Input Pelanggaran</h1><button class="btn btn-primary" onclick="openPelanggaranModal()"><i class="fas fa-plus"></i> Catat Pelanggaran</button></div><div class="card"><div class="card-header"><div class="search-box"><i class="fas fa-search"></i><input type="text" id="searchPelanggaran" placeholder="Cari pelanggaran..." onkeyup="filterPelanggaran()"></div><select id="filterStatus" class="form-select" onchange="filterPelanggaran()"><option value="">Semua Status</option><option value="tercatat">Tercatat</option><option value="diproses">Diproses</option><option value="selesai">Selesai</option></select></div><div class="table-responsive"><table class="table"><thead><tr><th>Tanggal</th><th>Siswa</th><th>Kelas</th><th>Jenis Pelanggaran</th><th>Poin</th><th>Status</th><th>Aksi</th></tr></thead><tbody id="pelanggaranTableBody">${renderPelanggaranTable()}</tbody></table></div></div>`;
    document.getElementById('contentArea').innerHTML = content;
}

function renderPelanggaranTable(filtered = null) {
    const pelanggaranList = filtered || AppData.pelanggaran;
    if (pelanggaranList.length === 0) return '<tr><td colspan="7" class="text-center">Tidak ada data</td></tr>';
    return pelanggaranList.map(p => `<tr><td>${formatDate(p.tanggal)}</td><td>${p.siswa}</td><td>${p.kelas}</td><td>${p.jenisPelanggaran}</td><td><span class="badge badge-danger">${p.poin}</span></td><td><span class="badge badge-${getStatusBadge(p.status)}">${p.status}</span></td><td><button class="btn btn-sm btn-primary" onclick="viewPelanggaran(${p.id})"><i class="fas fa-eye"></i></button> <button class="btn btn-sm btn-danger" onclick="deletePelanggaran(${p.id})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function filterPelanggaran() {
    const search = document.getElementById('searchPelanggaran').value.toLowerCase();
    const statusFilter = document.getElementById('filterStatus').value;
    let filtered = AppData.pelanggaran;
    if (search) filtered = filtered.filter(p => p.siswa.toLowerCase().includes(search) || p.jenisPelanggaran.toLowerCase().includes(search));
    if (statusFilter) filtered = filtered.filter(p => p.status === statusFilter);
    document.getElementById('pelanggaranTableBody').innerHTML = renderPelanggaranTable(filtered);
}

function openPelanggaranModal(id = null) {
    const p = id ? AppData.pelanggaran.find(pel => pel.id === id) : null;
    const isEdit = !!p;
    const today = new Date().toISOString().split('T')[0];
    const modal = `<div class="modal active" id="pelanggaranModal"><div class="modal-content"><div class="modal-header"><h2>${isEdit ? 'Edit' : 'Catat'} Pelanggaran</h2><button class="close-modal" onclick="closeModal('pelanggaranModal')">&times;</button></div><form onsubmit="savePelanggaran(event, ${id})"><div style="padding: 24px;"><div class="form-grid"><div class="form-group"><label>Tanggal *</label><input type="date" class="form-control" name="tanggal" value="${p?.tanggal || today}" required></div><div class="form-group"><label>Siswa *</label><select class="form-control" name="siswaId" required><option value="">Pilih Siswa</option>${AppData.siswa.map(s => `<option value="${s.id}" ${p?.siswaId === s.id ? 'selected' : ''}>${s.nama} - ${s.kelas}</option>`).join('')}</select></div><div class="form-group"><label>Jenis Pelanggaran *</label><select class="form-control" name="jenisPelanggaranId" required><option value="">Pilih Jenis Pelanggaran</option>${AppData.jenisPelanggaran.map(jp => `<option value="${jp.id}" ${p?.jenisPelanggaranId === jp.id ? 'selected' : ''}>${jp.nama} (${jp.poin} poin)</option>`).join('')}</select></div><div class="form-group"><label>Keterangan</label><textarea class="form-control" name="keterangan" rows="3">${p?.keterangan || ''}</textarea></div><div class="form-group"><label>Status</label><select class="form-control" name="status"><option value="tercatat" ${p?.status === 'tercatat' ? 'selected' : ''}>Tercatat</option><option value="diproses" ${p?.status === 'diproses' ? 'selected' : ''}>Diproses</option><option value="selesai" ${p?.status === 'selesai' ? 'selected' : ''}>Selesai</option></select></div></div></div><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('pelanggaranModal')">Batal</button><button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>`;
    document.getElementById('modalsContainer').innerHTML = modal;
}

function savePelanggaran(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const siswa = AppData.siswa.find(s => s.id == formData.get('siswaId'));
    const jp = AppData.jenisPelanggaran.find(j => j.id == formData.get('jenisPelanggaranId'));
    const pelanggaran = {id: id || generateId(), tanggal: formData.get('tanggal'), siswaId: parseInt(formData.get('siswaId')), siswa: siswa.nama, kelas: siswa.kelas, jenisPelanggaranId: parseInt(formData.get('jenisPelanggaranId')), jenisPelanggaran: jp.nama, poin: jp.poin, keterangan: formData.get('keterangan'), status: formData.get('status'), pelapor: AppData.currentUser.nama};
    if (id) {const index = AppData.pelanggaran.findIndex(p => p.id === id); AppData.pelanggaran[index] = pelanggaran;} else {AppData.pelanggaran.push(pelanggaran); siswa.totalPoin += jp.poin; notifyNewViolation(siswa, jp); notifyHighPoints(siswa);}
    saveData(); closeModal('pelanggaranModal'); renderPelanggaranPage(); updateNotificationCount(); showNotification('Pelanggaran berhasil dicatat!', 'success');
}

function viewPelanggaran(id) {
    const p = AppData.pelanggaran.find(pel => pel.id === id);
    if (!p) return;
    const modal = `<div class="modal active" id="viewPelanggaranModal"><div class="modal-content"><div class="modal-header"><h2>Detail Pelanggaran</h2><button class="close-modal" onclick="closeModal('viewPelanggaranModal')">&times;</button></div><div style="padding: 24px;"><table class="table"><tr><th>Tanggal</th><td>${formatDate(p.tanggal)}</td></tr><tr><th>Siswa</th><td>${p.siswa}</td></tr><tr><th>Kelas</th><td>${p.kelas}</td></tr><tr><th>Jenis Pelanggaran</th><td>${p.jenisPelanggaran}</td></tr><tr><th>Poin</th><td><span class="badge badge-danger">${p.poin}</span></td></tr><tr><th>Keterangan</th><td>${p.keterangan || '-'}</td></tr><tr><th>Status</th><td><span class="badge badge-${getStatusBadge(p.status)}">${p.status}</span></td></tr><tr><th>Pelapor</th><td>${p.pelapor}</td></tr></table></div><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('viewPelanggaranModal')">Tutup</button></div></div></div>`;
    document.getElementById('modalsContainer').innerHTML = modal;
}

function deletePelanggaran(id) {if (confirm('Yakin ingin menghapus data pelanggaran ini?')) {AppData.pelanggaran = AppData.pelanggaran.filter(p => p.id !== id); saveData(); renderPelanggaranPage(); updateNotificationCount(); showNotification('Data pelanggaran berhasil dihapus!', 'success');}}
