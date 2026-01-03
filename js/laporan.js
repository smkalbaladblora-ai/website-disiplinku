// Laporan Module
function renderLaporanPage() {
    const content = `
        <div class="page active" id="laporanPage">
            <h2 class="page-title"><i class="fas fa-file-alt"></i> Laporan & Rekap</h2>
            
            <div class="card">
                <div class="card-header">
                    <h3><i class="fas fa-file-download"></i> Generate Laporan</h3>
                </div>
                
                <form id="laporanForm" style="padding: 24px;">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Jenis Laporan *</label>
                            <select id="jenisLaporan" class="form-control" onchange="toggleLaporanFields()">
                                <option value="semua-pelanggaran">Semua Pelanggaran</option>
                                <option value="per-siswa">Pelanggaran Per Siswa</option>
                                <option value="per-kelas">Pelanggaran Per Kelas</option>
                                <option value="per-jenis">Pelanggaran Per Jenis</option>
                                <option value="rekap-siswa">Rekap Poin Siswa</option>
                                <option value="rekap-kelas">Rekap Poin Kelas</option>
                                <option value="pembinaan">Laporan Pembinaan</option>
                            </select>
                        </div>
                        
                        <div class="form-group" id="siswaSelect" style="display: none;">
                            <label>Pilih Siswa</label>
                            <select id="laporanSiswa" class="form-control">
                                <option value="">Pilih Siswa</option>
                                ${AppData.siswa.map(s => `<option value="${s.id}">${s.nama} - ${s.kelas}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div class="form-group" id="kelasSelect" style="display: none;">
                            <label>Pilih Kelas</label>
                            <select id="laporanKelas" class="form-control">
                                <option value="">Pilih Kelas</option>
                                ${AppData.kelas.map(k => `<option value="${k.id}">${k.nama}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div class="form-group" id="jenisSelect" style="display: none;">
                            <label>Pilih Jenis Pelanggaran</label>
                            <select id="laporanJenis" class="form-control">
                                <option value="">Pilih Jenis</option>
                                ${AppData.jenisPelanggaran.map(j => `<option value="${j.id}">${j.nama}</option>`).join('')}
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Dari Tanggal</label>
                            <input type="date" id="dariTanggal" class="form-control">
                        </div>
                        
                        <div class="form-group">
                            <label>Sampai Tanggal</label>
                            <input type="date" id="sampaiTanggal" class="form-control">
                        </div>
                        
                        ${AppData.currentUser?.role === 'admin' ? `
                        <div class="form-group">
                            <label>Guru Penandatangan PDF</label>
                            <select id="guruPenandatangan" class="form-control">
                                <option value="">-- Pilih Guru --</option>
                                ${AppData.guru.map(g => `<option value="${g.id}">${g.nama} - ${g.nip}</option>`).join('')}
                            </select>
                        </div>
                        ` : ''}
                        
                        <div class="form-group">
                            <label>Format Export</label>
                            <select id="formatLaporan" class="form-control">
                                <option value="pdf">PDF</option>
                                <option value="excel">Excel</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-actions" style="margin-top: 24px;">
                        <button type="button" class="btn btn-primary" onclick="generateLaporan()">
                            <i class="fas fa-file-download"></i> Generate Laporan
                        </button>
                        <button type="button" class="btn btn-secondary" onclick="previewLaporan()">
                            <i class="fas fa-eye"></i> Preview
                        </button>
                    </div>
                </form>
            </div>
            
            <div class="card" id="previewCard" style="display: none; margin-top: 24px;">
                <div class="card-header">
                    <h3><i class="fas fa-eye"></i> Preview Laporan</h3>
                </div>
                <div id="previewContent" style="padding: 24px;"></div>
            </div>
        </div>
    `;
    
    document.getElementById('contentArea').innerHTML = content;
}

function toggleLaporanFields() {
    const jenis = document.getElementById('jenisLaporan').value;
    
    document.getElementById('siswaSelect').style.display = jenis === 'per-siswa' ? 'block' : 'none';
    document.getElementById('kelasSelect').style.display = jenis === 'per-kelas' || jenis === 'rekap-kelas' ? 'block' : 'none';
    document.getElementById('jenisSelect').style.display = jenis === 'per-jenis' ? 'block' : 'none';
}

function generateLaporan() {
    const jenis = document.getElementById('jenisLaporan').value;
    const dari = document.getElementById('dariTanggal').value;
    const sampai = document.getElementById('sampaiTanggal').value;
    const format = document.getElementById('formatLaporan').value;
    const siswaId = document.getElementById('laporanSiswa')?.value;
    const kelasId = document.getElementById('laporanKelas')?.value;
    const jenisId = document.getElementById('laporanJenis')?.value;
    const guruId = document.getElementById('guruPenandatangan')?.value;
    
    if (format === 'pdf') {
        generatePDF(jenis, dari, sampai, siswaId, kelasId, jenisId, guruId);
    } else {
        generateExcel(jenis, dari, sampai, siswaId, kelasId, jenisId);
    }
}

function generatePDF(jenis, dari, sampai, siswaId, kelasId, jenisId, guruId) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get settings
    const settings = AppData.settings;
    const namaSekolah = settings.namaSekolah || 'NAMA SEKOLAH';
    const alamatSekolah = settings.alamatSekolah || 'Alamat Sekolah';
    const kota = settings.kota || 'Kota';
    const kepalaSekolah = settings.kepalaSekolah || 'Nama Kepala Sekolah';
    const nipKepalaSekolah = settings.nipKepalaSekolah || 'NIP Kepala Sekolah';
    const tahunAjaran = settings.tahunAjaran || '2024/2025';
    
    // Get guru data dengan prioritas:
    // 1. Guru yang dipilih admin (jika ada dropdown dipilih)
    // 2. Current user profil (admin/guru/wali yang login)
    // 3. Guru pertama dari daftar (fallback)
    let namaGuru = 'Nama Guru';
    let nipGuru = 'NIP Guru';
    let jabatanGuru = 'Guru/Wali Kelas';
    
    if (guruId) {
        // Admin memilih guru tertentu dari dropdown
        const selectedGuru = AppData.guru.find(g => g.id == guruId);
        if (selectedGuru) {
            namaGuru = selectedGuru.nama || 'Nama Guru';
            nipGuru = selectedGuru.nip || 'NIP Guru';
            jabatanGuru = selectedGuru.jabatan || 'Guru/Wali Kelas';
        }
    } else if (AppData.currentUser) {
        // Gunakan data profil pengguna yang login (admin/guru/wali)
        namaGuru = AppData.currentUser.nama || 'Nama Guru';
        nipGuru = AppData.currentUser.nip || 'NIP Guru';
        jabatanGuru = AppData.currentUser.jabatan || 'Guru/Wali Kelas';
        
        // Jika admin tidak punya NIP, coba cari dari guru array
        if (!nipGuru || nipGuru === 'NIP Guru') {
            const guruData = AppData.guru.find(g => g.nama === namaGuru);
            if (guruData) {
                nipGuru = guruData.nip || 'NIP Guru';
                if (!jabatanGuru || jabatanGuru === 'Guru/Wali Kelas') {
                    jabatanGuru = guruData.jabatan || 'Guru/Wali Kelas';
                }
            }
        }
    } else {
        // Fallback: gunakan guru pertama dari daftar
        if (AppData.guru && AppData.guru.length > 0) {
            namaGuru = AppData.guru[0].nama || 'Nama Guru';
            nipGuru = AppData.guru[0].nip || 'NIP Guru';
            jabatanGuru = AppData.guru[0].jabatan || 'Guru/Wali Kelas';
        }
    }
    
    // Header Sekolah
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text(namaSekolah, 105, 15, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(alamatSekolah, 105, 21, { align: 'center' });
    
    // Line separator
    doc.setLineWidth(0.5);
    doc.line(15, 25, 195, 25);
    doc.setLineWidth(0.2);
    doc.line(15, 26, 195, 26);
    
    // Judul Laporan
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('REKAP DISIPLIN SISWA', 105, 35, { align: 'center' });
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text(getJudulLaporan(jenis), 105, 42, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Tahun Ajaran: ${tahunAjaran}`, 105, 48, { align: 'center' });
    doc.text(`Periode: ${dari || 'Semua'} s/d ${sampai || 'Semua'}`, 105, 53, { align: 'center' });
    
    // Get data based on jenis laporan
    const data = getDataLaporan(jenis, dari, sampai, siswaId, kelasId, jenisId);
    
    // Generate table
    let tableEndY = 60;
    if (jenis === 'semua-pelanggaran' || jenis === 'per-siswa' || jenis === 'per-kelas' || jenis === 'per-jenis') {
        tableEndY = generatePelanggaranTable(doc, data, 60);
    } else if (jenis === 'rekap-siswa') {
        tableEndY = generateRekapSiswaTable(doc, data, 60);
    } else if (jenis === 'rekap-kelas') {
        tableEndY = generateRekapKelasTable(doc, data, 60);
    } else if (jenis === 'pembinaan') {
        tableEndY = generatePembinaanTable(doc, data, 60);
    }
    
    // Footer dengan tanda tangan
    const pageCount = doc.internal.getNumberOfPages();
    const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        
        // Hanya tambahkan tanda tangan di halaman terakhir
        if (i === pageCount) {
            let signY = tableEndY + 15;
            
            // Jika terlalu dekat dengan bawah, buat halaman baru
            if (signY > 230) {
                doc.addPage();
                signY = 20;
            }
            
            // Tanggal
            doc.setFontSize(10);
            doc.setFont(undefined, 'normal');
            doc.text(`${kota}, ${today}`, 150, signY);
            
            // Kolom tanda tangan
            signY += 8;
            
            // Kepala Sekolah (Kiri)
            doc.text('Mengetahui,', 30, signY);
            doc.text('Kepala Sekolah', 30, signY + 5);
            
            // Guru (Kanan) - Gunakan jabatan dari profil
            doc.text(jabatanGuru, 150, signY + 5);
            
            // Ruang tanda tangan (30mm)
            signY += 35;
            
            // Nama dan NIP Kepala Sekolah
            doc.setFont(undefined, 'bold');
            doc.text(kepalaSekolah, 30, signY);
            doc.setFont(undefined, 'normal');
            doc.text(`NIP. ${nipKepalaSekolah}`, 30, signY + 5);
            
            // Nama dan NIP Guru
            doc.setFont(undefined, 'bold');
            doc.text(namaGuru, 150, signY);
            doc.setFont(undefined, 'normal');
            doc.text(`NIP. ${nipGuru}`, 150, signY + 5);
        }
        
        // Nomor halaman di setiap halaman
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(`Halaman ${i} dari ${pageCount}`, 105, 290, { align: 'center' });
    }
    
    doc.save(`Rekap-Disiplin-${jenis}-${new Date().getTime()}.pdf`);
    showNotification('Laporan PDF berhasil diunduh!', 'success');
}

function getJudulLaporan(jenis) {
    const judul = {
        'semua-pelanggaran': 'Laporan Semua Pelanggaran',
        'per-siswa': 'Laporan Pelanggaran Per Siswa',
        'per-kelas': 'Laporan Pelanggaran Per Kelas',
        'per-jenis': 'Laporan Pelanggaran Per Jenis',
        'rekap-siswa': 'Rekap Poin Siswa',
        'rekap-kelas': 'Rekap Poin Per Kelas',
        'pembinaan': 'Laporan Pembinaan Siswa'
    };
    return judul[jenis] || 'Laporan';
}

function getDataLaporan(jenis, dari, sampai, siswaId, kelasId, jenisId) {
    let data = [];
    
    if (jenis === 'semua-pelanggaran') {
        data = AppData.pelanggaran.filter(p => {
            let valid = true;
            if (dari) valid = valid && p.tanggal >= dari;
            if (sampai) valid = valid && p.tanggal <= sampai;
            return valid;
        });
    } else if (jenis === 'per-siswa') {
        data = AppData.pelanggaran.filter(p => {
            let valid = siswaId ? p.siswaId == siswaId : true;
            if (dari) valid = valid && p.tanggal >= dari;
            if (sampai) valid = valid && p.tanggal <= sampai;
            return valid;
        });
    } else if (jenis === 'per-kelas') {
        const kelas = AppData.kelas.find(k => k.id == kelasId);
        data = AppData.pelanggaran.filter(p => {
            let valid = kelas ? p.kelas === kelas.nama : true;
            if (dari) valid = valid && p.tanggal >= dari;
            if (sampai) valid = valid && p.tanggal <= sampai;
            return valid;
        });
    } else if (jenis === 'per-jenis') {
        const jenisPel = AppData.jenisPelanggaran.find(j => j.id == jenisId);
        data = AppData.pelanggaran.filter(p => {
            let valid = jenisPel ? p.jenisPelanggaran === jenisPel.nama : true;
            if (dari) valid = valid && p.tanggal >= dari;
            if (sampai) valid = valid && p.tanggal <= sampai;
            return valid;
        });
    } else if (jenis === 'rekap-siswa') {
        data = getRekapSiswa(dari, sampai);
    } else if (jenis === 'rekap-kelas') {
        data = getRekapKelas(dari, sampai, kelasId);
    } else if (jenis === 'pembinaan') {
        data = AppData.pembinaan.filter(p => {
            let valid = true;
            if (dari) valid = valid && p.tanggal >= dari;
            if (sampai) valid = valid && p.tanggal <= sampai;
            return valid;
        });
    }
    
    return data;
}

function generatePelanggaranTable(doc, data, startY) {
    const headers = ['No', 'Tanggal', 'Nama Siswa', 'Kelas', 'Jenis Pelanggaran', 'Poin'];
    const columnWidths = [10, 25, 50, 25, 55, 15];
    let y = startY;
    
    // Table header
    doc.setFillColor(102, 126, 234);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    
    let x = 15;
    headers.forEach((header, i) => {
        doc.rect(x, y, columnWidths[i], 8, 'F');
        doc.text(header, x + columnWidths[i]/2, y + 5.5, { align: 'center' });
        x += columnWidths[i];
    });
    
    y += 8;
    
    // Table body
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    
    data.forEach((item, index) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
            // Repeat header
            doc.setFillColor(102, 126, 234);
            doc.setTextColor(255, 255, 255);
            doc.setFont(undefined, 'bold');
            x = 15;
            headers.forEach((header, i) => {
                doc.rect(x, y, columnWidths[i], 8, 'F');
                doc.text(header, x + columnWidths[i]/2, y + 5.5, { align: 'center' });
                x += columnWidths[i];
            });
            y += 8;
            doc.setTextColor(0, 0, 0);
            doc.setFont(undefined, 'normal');
        }
        
        // Alternating row colors
        if (index % 2 === 0) {
            doc.setFillColor(245, 247, 250);
            doc.rect(15, y, 180, 7, 'F');
        }
        
        x = 15;
        const rowData = [
            (index + 1).toString(),
            item.tanggal || '-',
            item.siswa || '-',
            item.kelas || '-',
            item.jenisPelanggaran || '-',
            item.poin?.toString() || '0'
        ];
        
        rowData.forEach((text, i) => {
            if (i === 0 || i === 5) {
                doc.text(text, x + columnWidths[i]/2, y + 5, { align: 'center' });
            } else {
                doc.text(text, x + 2, y + 5);
            }
            x += columnWidths[i];
        });
        
        y += 7;
    });
    
    // Summary
    y += 5;
    doc.setFont(undefined, 'bold');
    doc.text(`Total Pelanggaran: ${data.length}`, 15, y);
    doc.text(`Total Poin: ${data.reduce((sum, p) => sum + (p.poin || 0), 0)}`, 120, y);
    
    return y;
}

function generateRekapSiswaTable(doc, data, startY) {
    const headers = ['No', 'NIS', 'Nama Siswa', 'Kelas', 'Jumlah Pelanggaran', 'Total Poin', 'Status'];
    const columnWidths = [10, 25, 50, 25, 30, 20, 20];
    let y = startY;
    
    // Table header
    doc.setFillColor(102, 126, 234);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    
    let x = 15;
    headers.forEach((header, i) => {
        doc.rect(x, y, columnWidths[i], 8, 'F');
        doc.text(header, x + columnWidths[i]/2, y + 5.5, { align: 'center' });
        x += columnWidths[i];
    });
    
    y += 8;
    
    // Table body
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    
    data.forEach((item, index) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        
        if (index % 2 === 0) {
            doc.setFillColor(245, 247, 250);
            doc.rect(15, y, 180, 7, 'F');
        }
        
        x = 15;
        const status = item.totalPoin >= 50 ? 'Kritis' : item.totalPoin >= 30 ? 'Waspada' : 'Baik';
        const rowData = [
            (index + 1).toString(),
            item.nis || '-',
            item.nama || '-',
            item.kelas || '-',
            item.jumlahPelanggaran?.toString() || '0',
            item.totalPoin?.toString() || '0',
            status
        ];
        
        rowData.forEach((text, i) => {
            if (i === 0 || i === 4 || i === 5) {
                doc.text(text, x + columnWidths[i]/2, y + 5, { align: 'center' });
            } else {
                doc.text(text, x + 2, y + 5);
            }
            x += columnWidths[i];
        });
        
        y += 7;
    });
    
    return y;
}

function generateRekapKelasTable(doc, data, startY) {
    const headers = ['No', 'Kelas', 'Wali Kelas', 'Jumlah Siswa', 'Total Pelanggaran', 'Total Poin'];
    const columnWidths = [10, 35, 50, 30, 35, 20];
    let y = startY;
    
    doc.setFillColor(102, 126, 234);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    
    let x = 15;
    headers.forEach((header, i) => {
        doc.rect(x, y, columnWidths[i], 8, 'F');
        doc.text(header, x + columnWidths[i]/2, y + 5.5, { align: 'center' });
        x += columnWidths[i];
    });
    
    y += 8;
    
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    
    data.forEach((item, index) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        
        if (index % 2 === 0) {
            doc.setFillColor(245, 247, 250);
            doc.rect(15, y, 180, 7, 'F');
        }
        
        x = 15;
        const rowData = [
            (index + 1).toString(),
            item.namaKelas || '-',
            item.waliKelas || '-',
            item.jumlahSiswa?.toString() || '0',
            item.totalPelanggaran?.toString() || '0',
            item.totalPoin?.toString() || '0'
        ];
        
        rowData.forEach((text, i) => {
            if (i === 0 || i === 3 || i === 4 || i === 5) {
                doc.text(text, x + columnWidths[i]/2, y + 5, { align: 'center' });
            } else {
                doc.text(text, x + 2, y + 5);
            }
            x += columnWidths[i];
        });
        
        y += 7;
    });
    
    return y;
}

function generatePembinaanTable(doc, data, startY) {
    const headers = ['No', 'Tanggal', 'Nama Siswa', 'Jenis Pembinaan', 'Pembina', 'Hasil'];
    const columnWidths = [10, 25, 45, 45, 35, 20];
    let y = startY;
    
    doc.setFillColor(102, 126, 234);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    
    let x = 15;
    headers.forEach((header, i) => {
        doc.rect(x, y, columnWidths[i], 8, 'F');
        doc.text(header, x + columnWidths[i]/2, y + 5.5, { align: 'center' });
        x += columnWidths[i];
    });
    
    y += 8;
    
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    
    data.forEach((item, index) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        
        if (index % 2 === 0) {
            doc.setFillColor(245, 247, 250);
            doc.rect(15, y, 180, 7, 'F');
        }
        
        x = 15;
        const rowData = [
            (index + 1).toString(),
            item.tanggal || '-',
            item.siswa || '-',
            item.jenis || '-',
            item.pembina || '-',
            item.hasil || '-'
        ];
        
        rowData.forEach((text, i) => {
            if (i === 0) {
                doc.text(text, x + columnWidths[i]/2, y + 5, { align: 'center' });
            } else {
                doc.text(text, x + 2, y + 5);
            }
            x += columnWidths[i];
        });
        
        y += 7;
    });
    
    return y;
}

function getRekapSiswa(dari, sampai) {
    return AppData.siswa.map(siswa => {
        const pelanggaran = AppData.pelanggaran.filter(p => {
            let valid = p.siswaId == siswa.id || p.siswa === siswa.nama;
            if (dari) valid = valid && p.tanggal >= dari;
            if (sampai) valid = valid && p.tanggal <= sampai;
            return valid;
        });
        
        return {
            nis: siswa.nis,
            nama: siswa.nama,
            kelas: siswa.kelas,
            jumlahPelanggaran: pelanggaran.length,
            totalPoin: pelanggaran.reduce((sum, p) => sum + (p.poin || 0), 0)
        };
    }).sort((a, b) => b.totalPoin - a.totalPoin);
}

function getRekapKelas(dari, sampai, kelasId) {
    let kelasList = kelasId ? AppData.kelas.filter(k => k.id == kelasId) : AppData.kelas;
    
    return kelasList.map(kelas => {
        const pelanggaran = AppData.pelanggaran.filter(p => {
            let valid = p.kelas === kelas.nama;
            if (dari) valid = valid && p.tanggal >= dari;
            if (sampai) valid = valid && p.tanggal <= sampai;
            return valid;
        });
        
        return {
            namaKelas: kelas.nama,
            waliKelas: kelas.waliKelas,
            jumlahSiswa: kelas.jumlahSiswa,
            totalPelanggaran: pelanggaran.length,
            totalPoin: pelanggaran.reduce((sum, p) => sum + (p.poin || 0), 0)
        };
    }).sort((a, b) => b.totalPoin - a.totalPoin);
}

function previewLaporan() {
    const jenis = document.getElementById('jenisLaporan').value;
    const dari = document.getElementById('dariTanggal').value;
    const sampai = document.getElementById('sampaiTanggal').value;
    const siswaId = document.getElementById('laporanSiswa')?.value;
    const kelasId = document.getElementById('laporanKelas')?.value;
    const jenisId = document.getElementById('laporanJenis')?.value;
    
    const data = getDataLaporan(jenis, dari, sampai, siswaId, kelasId, jenisId);
    const previewCard = document.getElementById('previewCard');
    const previewContent = document.getElementById('previewContent');
    
    if (data.length === 0) {
        previewCard.style.display = 'block';
        previewContent.innerHTML = `
            <div class="alert alert-warning">
                <i class="fas fa-exclamation-triangle"></i>
                Tidak ada data untuk ditampilkan dengan filter yang dipilih.
            </div>
        `;
        showNotification('Tidak ada data untuk ditampilkan', 'warning');
        return;
    }
    
    let html = `
        <div style="margin-bottom: 20px;">
            <h4 style="margin-bottom: 10px;">${getJudulLaporan(jenis)}</h4>
            <div style="display: flex; gap: 20px; margin-bottom: 15px;">
                <p><strong>Periode:</strong> ${dari || 'Semua'} - ${sampai || 'Semua'}</p>
                <p><strong>Total Data:</strong> ${data.length}</p>
            </div>
        </div>
    `;
    
    // Generate table based on jenis laporan
    if (jenis === 'semua-pelanggaran' || jenis === 'per-siswa' || jenis === 'per-kelas' || jenis === 'per-jenis') {
        html += generatePreviewPelanggaranTable(data);
    } else if (jenis === 'rekap-siswa') {
        html += generatePreviewRekapSiswaTable(data);
    } else if (jenis === 'rekap-kelas') {
        html += generatePreviewRekapKelasTable(data);
    } else if (jenis === 'pembinaan') {
        html += generatePreviewPembinaanTable(data);
    }
    
    previewCard.style.display = 'block';
    previewContent.innerHTML = html;
    
    // Scroll to preview
    previewCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    showNotification('Preview laporan ditampilkan', 'success');
}

function generatePreviewPelanggaranTable(data) {
    const limitedData = data.slice(0, 50); // Limit to 50 rows for preview
    const totalPoin = data.reduce((sum, p) => sum + (p.poin || 0), 0);
    
    let html = `
        <div style="overflow-x: auto;">
            <table class="table">
                <thead>
                    <tr>
                        <th style="text-align: center;">No</th>
                        <th>Tanggal</th>
                        <th>Nama Siswa</th>
                        <th>Kelas</th>
                        <th>Jenis Pelanggaran</th>
                        <th style="text-align: center;">Poin</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    limitedData.forEach((item, index) => {
        html += `
            <tr>
                <td style="text-align: center;">${index + 1}</td>
                <td>${item.tanggal || '-'}</td>
                <td>${item.siswa || '-'}</td>
                <td>${item.kelas || '-'}</td>
                <td>${item.jenisPelanggaran || '-'}</td>
                <td style="text-align: center;"><span class="badge badge-danger">${item.poin || 0}</span></td>
            </tr>
        `;
    });
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    if (data.length > 50) {
        html += `<p class="text-muted" style="margin-top: 10px;"><i class="fas fa-info-circle"></i> Menampilkan 50 dari ${data.length} data. Download PDF/Excel untuk melihat semua data.</p>`;
    }
    
    html += `
        <div style="margin-top: 20px; padding: 15px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; color: white;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h4 style="margin: 0; color: white;">Total Pelanggaran</h4>
                    <p style="margin: 5px 0 0 0; font-size: 24px; font-weight: bold;">${data.length}</p>
                </div>
                <div style="text-align: right;">
                    <h4 style="margin: 0; color: white;">Total Poin</h4>
                    <p style="margin: 5px 0 0 0; font-size: 24px; font-weight: bold;">${totalPoin}</p>
                </div>
            </div>
        </div>
    `;
    
    return html;
}

function generatePreviewRekapSiswaTable(data) {
    const limitedData = data.slice(0, 50);
    
    let html = `
        <div style="overflow-x: auto;">
            <table class="table">
                <thead>
                    <tr>
                        <th style="text-align: center;">No</th>
                        <th>NIS</th>
                        <th>Nama Siswa</th>
                        <th>Kelas</th>
                        <th style="text-align: center;">Jumlah Pelanggaran</th>
                        <th style="text-align: center;">Total Poin</th>
                        <th style="text-align: center;">Status</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    limitedData.forEach((item, index) => {
        const status = item.totalPoin >= 50 ? 'Kritis' : item.totalPoin >= 30 ? 'Waspada' : 'Baik';
        const statusClass = item.totalPoin >= 50 ? 'badge-danger' : item.totalPoin >= 30 ? 'badge-warning' : 'badge-success';
        
        html += `
            <tr>
                <td style="text-align: center;">${index + 1}</td>
                <td>${item.nis || '-'}</td>
                <td>${item.nama || '-'}</td>
                <td>${item.kelas || '-'}</td>
                <td style="text-align: center;">${item.jumlahPelanggaran || 0}</td>
                <td style="text-align: center;"><span class="badge badge-danger">${item.totalPoin || 0}</span></td>
                <td style="text-align: center;"><span class="badge ${statusClass}">${status}</span></td>
            </tr>
        `;
    });
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    if (data.length > 50) {
        html += `<p class="text-muted" style="margin-top: 10px;"><i class="fas fa-info-circle"></i> Menampilkan 50 dari ${data.length} data. Download PDF/Excel untuk melihat semua data.</p>`;
    }
    
    return html;
}

function generatePreviewRekapKelasTable(data) {
    let html = `
        <div style="overflow-x: auto;">
            <table class="table">
                <thead>
                    <tr>
                        <th style="text-align: center;">No</th>
                        <th>Kelas</th>
                        <th>Wali Kelas</th>
                        <th style="text-align: center;">Jumlah Siswa</th>
                        <th style="text-align: center;">Total Pelanggaran</th>
                        <th style="text-align: center;">Total Poin</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    data.forEach((item, index) => {
        html += `
            <tr>
                <td style="text-align: center;">${index + 1}</td>
                <td><strong>${item.namaKelas || '-'}</strong></td>
                <td>${item.waliKelas || '-'}</td>
                <td style="text-align: center;">${item.jumlahSiswa || 0}</td>
                <td style="text-align: center;">${item.totalPelanggaran || 0}</td>
                <td style="text-align: center;"><span class="badge badge-danger">${item.totalPoin || 0}</span></td>
            </tr>
        `;
    });
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    return html;
}

function generatePreviewPembinaanTable(data) {
    const limitedData = data.slice(0, 50);
    
    let html = `
        <div style="overflow-x: auto;">
            <table class="table">
                <thead>
                    <tr>
                        <th style="text-align: center;">No</th>
                        <th>Tanggal</th>
                        <th>Nama Siswa</th>
                        <th>Jenis Pembinaan</th>
                        <th>Pembina</th>
                        <th style="text-align: center;">Hasil</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    limitedData.forEach((item, index) => {
        const hasilClass = item.hasil === 'Berhasil' ? 'badge-success' : item.hasil === 'Cukup' ? 'badge-warning' : 'badge-secondary';
        
        html += `
            <tr>
                <td style="text-align: center;">${index + 1}</td>
                <td>${item.tanggal || '-'}</td>
                <td>${item.siswa || '-'}</td>
                <td>${item.jenis || '-'}</td>
                <td>${item.pembina || '-'}</td>
                <td style="text-align: center;"><span class="badge ${hasilClass}">${item.hasil || '-'}</span></td>
            </tr>
        `;
    });
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    if (data.length > 50) {
        html += `<p class="text-muted" style="margin-top: 10px;"><i class="fas fa-info-circle"></i> Menampilkan 50 dari ${data.length} data. Download PDF/Excel untuk melihat semua data.</p>`;
    }
    
    return html;
}

function generateExcel(jenis, dari, sampai, siswaId, kelasId, jenisId) {
    const data = getDataLaporan(jenis, dari, sampai, siswaId, kelasId, jenisId);
    
    let excelData = [];
    
    if (jenis === 'rekap-siswa') {
        excelData = data.map(d => ({
            NIS: d.nis,
            'Nama Siswa': d.nama,
            Kelas: d.kelas,
            'Jumlah Pelanggaran': d.jumlahPelanggaran,
            'Total Poin': d.totalPoin,
            Status: d.totalPoin >= 50 ? 'Kritis' : d.totalPoin >= 30 ? 'Waspada' : 'Baik'
        }));
    } else if (jenis === 'rekap-kelas') {
        excelData = data.map(d => ({
            Kelas: d.namaKelas,
            'Wali Kelas': d.waliKelas,
            'Jumlah Siswa': d.jumlahSiswa,
            'Total Pelanggaran': d.totalPelanggaran,
            'Total Poin': d.totalPoin
        }));
    } else if (jenis === 'pembinaan') {
        excelData = data.map(d => ({
            Tanggal: d.tanggal,
            'Nama Siswa': d.siswa,
            'Jenis Pembinaan': d.jenis,
            Pembina: d.pembina,
            Hasil: d.hasil,
            Keterangan: d.keterangan
        }));
    } else {
        excelData = data.map(d => ({
            Tanggal: d.tanggal,
            'Nama Siswa': d.siswa,
            Kelas: d.kelas,
            'Jenis Pelanggaran': d.jenisPelanggaran,
            Poin: d.poin,
            Status: d.status,
            Pelapor: d.pelapor
        }));
    }
    
    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, getJudulLaporan(jenis));
    XLSX.writeFile(wb, `laporan-${jenis}-${new Date().getTime()}.xlsx`);
    showNotification('Laporan Excel berhasil diunduh!', 'success');
}
