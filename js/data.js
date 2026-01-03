// Data Storage & Management
const AppData = {
    currentUser: null,
    siswa: [],
    guru: [],
    kelas: [],
    jurusan: [],
    jenisPelanggaran: [],
    pelanggaran: [],
    pembinaan: [],
    notifications: [],
    users: [
        { 
            username: 'admin', 
            password: 'admin123', 
            role: 'admin', 
            nama: 'Administrator', 
            email: 'admin@sekolah.com' 
        },
        { 
            username: 'guru', 
            password: 'guru123', 
            role: 'guru', 
            nama: 'Budi Santoso, S.Pd', 
            nip: '198001012005',
            email: 'budi.santoso@sekolah.com',
            telepon: '081234567890',
            mataPelajaran: 'Matematika',
            jabatan: 'Guru Mata Pelajaran',
            alamat: 'Jl. Pendidikan No. 45, Kota'
        },
        { 
            username: 'wali', 
            password: 'wali123', 
            role: 'wali', 
            nama: 'Siti Nurhaliza, S.Pd', 
            nip: '198505152008',
            email: 'siti.nurhaliza@sekolah.com',
            telepon: '082345678901',
            mataPelajaran: 'Bahasa Indonesia',
            jabatan: 'Wali Kelas',
            alamat: 'Jl. Guru No. 12, Kota'
        },
        { 
            username: 'siswa', 
            password: 'siswa123', 
            role: 'siswa', 
            nama: 'Siswa Demo', 
            email: 'siswa@sekolah.com' 
        }
    ],
    settings: {
        darkMode: false,
        notifications: true,
        batasPoin: 50,
        namaSekolah: 'SMA NEGERI 1 KOTA',
        alamatSekolah: 'Jl. Pendidikan No. 123, Kota',
        kota: 'Kota',
        kepalaSekolah: 'Dr. H. Ahmad Suryadi, M.Pd',
        nipKepalaSekolah: '196505121990031007',
        tahunAjaran: '2024/2025'
    }
};

// Load data from localStorage
function loadData() {
    const saved = localStorage.getItem('disiplinTrackData');
    if (saved) {
        const data = JSON.parse(saved);
        Object.assign(AppData, data);
    } else {
        initDemoData();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('disiplinTrackData', JSON.stringify(AppData));
}

// Initialize demo data
function initDemoData() {
    // Demo Jurusan
    AppData.jurusan = [
        { id: 1, kode: 'IPA', nama: 'Ilmu Pengetahuan Alam', deskripsi: 'Program studi yang fokus pada mata pelajaran sains seperti Matematika, Fisika, Kimia, dan Biologi', jumlahKelas: 4 },
        { id: 2, kode: 'IPS', nama: 'Ilmu Pengetahuan Sosial', deskripsi: 'Program studi yang fokus pada mata pelajaran sosial seperti Ekonomi, Geografi, Sosiologi, dan Sejarah', jumlahKelas: 3 },
        { id: 3, kode: 'BHS', nama: 'Bahasa', deskripsi: 'Program studi yang fokus pada pembelajaran bahasa asing dan sastra', jumlahKelas: 2 }
    ];

    // Demo Kelas
    AppData.kelas = [
        { id: 1, nama: 'X IPA 1', jurusan: 'IPA', jurusanId: 1, waliKelas: 'Budi Santoso', jumlahSiswa: 32 },
        { id: 2, nama: 'X IPA 2', jurusan: 'IPA', jurusanId: 1, waliKelas: 'Siti Aminah', jumlahSiswa: 30 },
        { id: 3, nama: 'X IPS 1', jurusan: 'IPS', jurusanId: 2, waliKelas: 'Ahmad Fauzi', jumlahSiswa: 28 },
        { id: 4, nama: 'XI IPA 1', jurusan: 'IPA', jurusanId: 1, waliKelas: 'Dewi Lestari', jumlahSiswa: 31 },
        { id: 5, nama: 'XI IPS 1', jurusan: 'IPS', jurusanId: 2, waliKelas: 'Rudi Hartono', jumlahSiswa: 29 }
    ];

    // Demo Guru
    AppData.guru = [
        { 
            id: 1, 
            nip: '198001012005', 
            nama: 'Budi Santoso, S.Pd', 
            jabatan: 'Guru Mata Pelajaran', 
            mataPelajaran: 'Matematika',
            email: 'budi.santoso@sekolah.com',
            telepon: '081234567890',
            alamat: 'Jl. Pendidikan No. 45, Kota'
        },
        { 
            id: 2, 
            nip: '198505152008', 
            nama: 'Siti Nurhaliza, S.Pd', 
            jabatan: 'Wali Kelas', 
            mataPelajaran: 'Bahasa Indonesia',
            email: 'siti.nurhaliza@sekolah.com',
            telepon: '082345678901',
            alamat: 'Jl. Guru No. 12, Kota'
        },
        { 
            id: 3, 
            nip: '198702152011', 
            nama: 'Ahmad Fauzi, S.Pd', 
            jabatan: 'Guru BK', 
            mataPelajaran: 'Bimbingan Konseling',
            email: 'ahmad.fauzi@sekolah.com',
            telepon: '083456789012',
            alamat: 'Jl. Pahlawan No. 8, Kota'
        },
        { 
            id: 4, 
            nip: '199001102013', 
            nama: 'Dewi Lestari, S.Pd', 
            jabatan: 'Wali Kelas', 
            mataPelajaran: 'Bahasa Inggris',
            email: 'dewi.lestari@sekolah.com',
            telepon: '084567890123',
            alamat: 'Jl. Merdeka No. 20, Kota'
        },
        { 
            id: 5, 
            nip: '199105252014', 
            nama: 'Rudi Hartono, S.Pd', 
            jabatan: 'Guru Piket', 
            mataPelajaran: 'Fisika',
            email: 'rudi.hartono@sekolah.com',
            telepon: '085678901234',
            alamat: 'Jl. Sudirman No. 15, Kota'
        }
    ];

    // Demo Jenis Pelanggaran
    AppData.jenisPelanggaran = [
        { id: 1, nama: 'Terlambat Masuk Sekolah', kategori: 'Ringan', poin: 5 },
        { id: 2, nama: 'Tidak Mengerjakan PR', kategori: 'Ringan', poin: 10 },
        { id: 3, nama: 'Tidak Memakai Seragam Lengkap', kategori: 'Ringan', poin: 15 },
        { id: 4, nama: 'Bolos Pelajaran', kategori: 'Sedang', poin: 25 },
        { id: 5, nama: 'Merokok di Area Sekolah', kategori: 'Sedang', poin: 35 },
        { id: 6, nama: 'Berkelahi', kategori: 'Berat', poin: 50 },
        { id: 7, nama: 'Membawa Senjata Tajam', kategori: 'Berat', poin: 75 },
        { id: 8, nama: 'Narkoba', kategori: 'Berat', poin: 100 }
    ];

    // Demo Siswa
    AppData.siswa = [
        { id: 1, nis: '2023001', nama: 'Andi Pratama', kelas: 'X IPA 1', kelasId: 1, jenisKelamin: 'L', tanggalLahir: '2008-05-15', alamat: 'Jl. Merdeka No. 10', noTelepon: '081234567890', status: 'aktif', totalPoin: 15 },
        { id: 2, nis: '2023002', nama: 'Budi Setiawan', kelas: 'X IPA 1', kelasId: 1, jenisKelamin: 'L', tanggalLahir: '2008-03-20', alamat: 'Jl. Sudirman No. 25', noTelepon: '081234567891', status: 'aktif', totalPoin: 45 },
        { id: 3, nis: '2023003', nama: 'Citra Dewi', kelas: 'X IPA 2', kelasId: 2, jenisKelamin: 'P', tanggalLahir: '2008-07-10', alamat: 'Jl. Ahmad Yani No. 5', noTelepon: '081234567892', status: 'aktif', totalPoin: 0 },
        { id: 4, nis: '2023004', nama: 'Doni Firmansyah', kelas: 'X IPS 1', kelasId: 3, jenisKelamin: 'L', tanggalLahir: '2008-01-25', alamat: 'Jl. Gatot Subroto No. 15', noTelepon: '081234567893', status: 'aktif', totalPoin: 60 },
        { id: 5, nis: '2023005', nama: 'Eka Putri', kelas: 'X IPS 1', kelasId: 3, jenisKelamin: 'P', tanggalLahir: '2008-09-05', alamat: 'Jl. Diponegoro No. 30', noTelepon: '081234567894', status: 'aktif', totalPoin: 10 },
        { id: 6, nis: '2023006', nama: 'Fajar Ramadhan', kelas: 'XI IPA 1', kelasId: 4, jenisKelamin: 'L', tanggalLahir: '2007-11-12', alamat: 'Jl. Pahlawan No. 8', noTelepon: '081234567895', status: 'aktif', totalPoin: 25 },
        { id: 7, nis: '2023007', nama: 'Gita Sari', kelas: 'XI IPA 1', kelasId: 4, jenisKelamin: 'P', tanggalLahir: '2007-04-18', alamat: 'Jl. Veteran No. 12', noTelepon: '081234567896', status: 'aktif', totalPoin: 5 },
        { id: 8, nis: '2023008', nama: 'Hadi Wijaya', kelas: 'XI IPS 1', kelasId: 5, jenisKelamin: 'L', tanggalLahir: '2007-08-22', alamat: 'Jl. Kartini No. 20', noTelepon: '081234567897', status: 'aktif', totalPoin: 35 }
    ];

    // Demo Pelanggaran
    const today = new Date();
    AppData.pelanggaran = [
        { id: 1, tanggal: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2).toISOString().split('T')[0], siswaId: 1, siswa: 'Andi Pratama', kelas: 'X IPA 1', jenisPelanggaranId: 1, jenisPelanggaran: 'Terlambat Masuk Sekolah', poin: 5, keterangan: 'Terlambat 15 menit', status: 'selesai', pelapor: 'Ahmad Fauzi' },
        { id: 2, tanggal: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1).toISOString().split('T')[0], siswaId: 2, siswa: 'Budi Setiawan', kelas: 'X IPA 1', jenisPelanggaranId: 4, jenisPelanggaran: 'Bolos Pelajaran', poin: 25, keterangan: 'Tidak masuk pelajaran matematika', status: 'diproses', pelapor: 'Budi Santoso' },
        { id: 3, tanggal: today.toISOString().split('T')[0], siswaId: 4, siswa: 'Doni Firmansyah', kelas: 'X IPS 1', jenisPelanggaranId: 5, jenisPelanggaran: 'Merokok di Area Sekolah', poin: 35, keterangan: 'Merokok di belakang kantin', status: 'tercatat', pelapor: 'Rudi Hartono' },
        { id: 4, tanggal: today.toISOString().split('T')[0], siswaId: 1, siswa: 'Andi Pratama', kelas: 'X IPA 1', jenisPelanggaranId: 2, jenisPelanggaran: 'Tidak Mengerjakan PR', poin: 10, keterangan: 'PR Bahasa Indonesia', status: 'tercatat', pelapor: 'Siti Aminah' }
    ];

    // Demo Pembinaan
    AppData.pembinaan = [
        { id: 1, tanggal: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1).toISOString().split('T')[0], siswaId: 2, siswa: 'Budi Setiawan', jenisTindakan: 'Peringatan Lisan', guruPembina: 'Siti Aminah', catatan: 'Diberikan peringatan untuk tidak mengulangi', status: 'selesai' },
        { id: 2, tanggal: today.toISOString().split('T')[0], siswaId: 4, siswa: 'Doni Firmansyah', jenisTindakan: 'Panggilan Orang Tua', guruPembina: 'Rudi Hartono', catatan: 'Orang tua akan dipanggil besok', status: 'proses' }
    ];

    saveData();
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getStatusBadge(status) {
    const badges = {
        'tercatat': 'warning',
        'diproses': 'info',
        'selesai': 'success',
        'proses': 'info',
        'aktif': 'success',
        'nonaktif': 'danger'
    };
    return badges[status] || 'info';
}

function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}
