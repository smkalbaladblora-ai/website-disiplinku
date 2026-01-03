// Pembinaan Module
function renderPembinaanPage() {
    const content = `<div class="page-header"><h1 class="page-title">Pembinaan & Tindakan</h1><button class="btn btn-primary" onclick="openPembinaanModal()"><i class="fas fa-plus"></i> Tambah Pembinaan</button></div><div class="card"><div class="table-responsive"><table class="table"><thead><tr><th>Tanggal</th><th>Siswa</th><th>Jenis Tindakan</th><th>Guru Pembina</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${renderPembinaanTable()}</tbody></table></div></div>`;
    document.getElementById('contentArea').innerHTML = content;
}

function renderPembinaanTable() {
    if (AppData.pembinaan.length === 0) return '<tr><td colspan="6" class="text-center">Tidak ada data</td></tr>';
    return AppData.pembinaan.map(p => `<tr><td>${formatDate(p.tanggal)}</td><td>${p.siswa}</td><td>${p.jenisTindakan}</td><td>${p.guruPembina}</td><td><span class="badge badge-${p.status === 'selesai' ? 'success' : 'warning'}">${p.status}</span></td><td><button class="btn btn-sm btn-primary" onclick="viewPembinaan(${p.id})"><i class="fas fa-eye"></i></button> <button class="btn btn-sm btn-danger" onclick="deletePembinaan(${p.id})"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function openPembinaanModal(id = null) {
    const p = id ? AppData.pembinaan.find(pb => pb.id === id) : null;
    const isEdit = !!p;
    const today = new Date().toISOString().split('T')[0];
    const modal = `<div class="modal active" id="pembinaanModal"><div class="modal-content"><div class="modal-header"><h2>${isEdit ? 'Edit' : 'Tambah'} Pembinaan</h2><button class="close-modal" onclick="closeModal('pembinaanModal')">&times;</button></div><form onsubmit="savePembinaan(event, ${id})"><div style="padding: 24px;"><div class="form-grid"><div class="form-group"><label>Tanggal *</label><input type="date" class="form-control" name="tanggal" value="${p?.tanggal || today}" required></div><div class="form-group"><label>Siswa *</label><select class="form-control" name="siswaId" required><option value="">Pilih Siswa</option>${AppData.siswa.map(s => `<option value="${s.id}" ${p?.siswaId === s.id ? 'selected' : ''}>${s.nama} - ${s.kelas}</option>`).join('')}</select></div><div class="form-group"><label>Jenis Tindakan *</label><select class="form-control" name="jenisTindakan" required><option value="">Pilih Tindakan</option><option value="Peringatan Lisan" ${p?.jenisTindakan === 'Peringatan Lisan' ? 'selected' : ''}>Peringatan Lisan</option><option value="Peringatan Tertulis" ${p?.jenisTindakan === 'Peringatan Tertulis' ? 'selected' : ''}>Peringatan Tertulis</option><option value="Panggilan Orang Tua" ${p?.jenisTindakan === 'Panggilan Orang Tua' ? 'selected' : ''}>Panggilan Orang Tua</option><option value="Skorsing" ${p?.jenisTindakan === 'Skorsing' ? 'selected' : ''}>Skorsing</option></select></div><div class="form-group"><label>Catatan</label><textarea class="form-control" name="catatan" rows="3">${p?.catatan || ''}</textarea></div><div class="form-group"><label>Status</label><select class="form-control" name="status"><option value="proses" ${p?.status === 'proses' ? 'selected' : ''}>Proses</option><option value="selesai" ${p?.status === 'selesai' ? 'selected' : ''}>Selesai</option></select></div></div></div><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('pembinaanModal')">Batal</button><button type="submit" class="btn btn-primary">Simpan</button></div></form></div></div>`;
    document.getElementById('modalsContainer').innerHTML = modal;
}

function savePembinaan(e, id) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const siswa = AppData.siswa.find(s => s.id == formData.get('siswaId'));
    const pembinaan = {id: id || generateId(), tanggal: formData.get('tanggal'), siswaId: parseInt(formData.get('siswaId')), siswa: siswa.nama, jenisTindakan: formData.get('jenisTindakan'), guruPembina: AppData.currentUser.nama, catatan: formData.get('catatan'), status: formData.get('status')};
    if (id) {const index = AppData.pembinaan.findIndex(p => p.id === id); AppData.pembinaan[index] = pembinaan;} else {AppData.pembinaan.push(pembinaan); notifyNewGuidance(siswa, pembinaan);}
    saveData(); closeModal('pembinaanModal'); renderPembinaanPage(); showNotification('Data pembinaan berhasil disimpan!', 'success');
}

function viewPembinaan(id) {
    const p = AppData.pembinaan.find(pb => pb.id === id);
    if (!p) return;
    const modal = `<div class="modal active" id="viewPembinaanModal"><div class="modal-content"><div class="modal-header"><h2>Detail Pembinaan</h2><button class="close-modal" onclick="closeModal('viewPembinaanModal')">&times;</button></div><div style="padding: 24px;"><table class="table"><tr><th>Tanggal</th><td>${formatDate(p.tanggal)}</td></tr><tr><th>Siswa</th><td>${p.siswa}</td></tr><tr><th>Jenis Tindakan</th><td>${p.jenisTindakan}</td></tr><tr><th>Guru Pembina</th><td>${p.guruPembina}</td></tr><tr><th>Catatan</th><td>${p.catatan || '-'}</td></tr><tr><th>Status</th><td><span class="badge badge-${p.status === 'selesai' ? 'success' : 'warning'}">${p.status}</span></td></tr></table></div><div class="modal-footer"><button type="button" class="btn btn-secondary" onclick="closeModal('viewPembinaanModal')">Tutup</button></div></div></div>`;
    document.getElementById('modalsContainer').innerHTML = modal;
}

function deletePembinaan(id) {if (confirm('Yakin ingin menghapus data pembinaan ini?')) {AppData.pembinaan = AppData.pembinaan.filter(p => p.id !== id); saveData(); renderPembinaanPage(); showNotification('Data pembinaan berhasil dihapus!', 'success');}}
