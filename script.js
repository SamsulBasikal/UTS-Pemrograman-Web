// Data Dummy
const dummyData = [
    {
        id: 1,
        author: "Adam",
        kategori: "Matematika Dasar",
        judul: "Matematika Dasar",
        isi: "1+1 = 2",
        gambar: "https://substackcdn.com/image/fetch/$s_!tlR2!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F3586ad3c-6847-457a-ba75-b3f5d4e6d46a_1920x1080.png"
    },
    {
        id: 2,
        author: "Dev",
        kategori: "test",
        judul: "test123",
        isi: "test123",
        gambar: ""
    }
];

// Inisialisasi Data dari Local Storage
let dbMateri = JSON.parse(localStorage.getItem('materiApp')) || dummyData;
const namaUser = "Zulvikar"; 

// Jalankan fungsi ini pertama kali halaman diload
document.addEventListener('DOMContentLoaded', () => {
    renderBeranda();
});

// NAVIGASI HALAMAN
function pindahHalaman(idHalamanTarget) {
    document.querySelectorAll('.halaman').forEach(sec => sec.classList.add('d-none'));
    document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
    
    // STRUKTUR KONTROL: Percabangan (If/Else)
    if(idHalamanTarget === 'beranda') {
        document.getElementById('halaman-beranda').classList.remove('d-none');
        document.getElementById('nav-beranda').classList.add('active');
        renderBeranda();
    } 
    else if(idHalamanTarget === 'upload') {
        document.getElementById('halaman-upload').classList.remove('d-none');
        document.getElementById('nav-upload').classList.add('active');
    } 
    else if(idHalamanTarget === 'profil') {
        document.getElementById('halaman-profil').classList.remove('d-none');
        document.getElementById('nav-profil').classList.add('active');
        renderProfil();
    }
    else if(idHalamanTarget === 'detail') {
        document.getElementById('halaman-detail').classList.remove('d-none');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// DETAIL MATERI
function bukaDetail(id) {
    const materi = dbMateri.find(m => m.id === id);
    if (materi) {
        // Manipulasi DOM untuk mengisi konten halaman detail
        document.getElementById('detailGambar').src = materi.gambar;
        document.getElementById('detailKategori').innerText = materi.kategori;
        document.getElementById('detailAuthor').innerText = materi.author;
        document.getElementById('detailJudul').innerText = materi.judul;
        document.getElementById('detailIsi').innerText = materi.isi;
        
        pindahHalaman('detail');
    }
}

// CRUD

// CREATE & UPDATE
document.getElementById('formMateri').addEventListener('submit', function(e) {
    e.preventDefault();

    // KONTROL Runtutan
    const idEdit = document.getElementById('inputIdMateri').value;
    const kategori = document.getElementById('inputKategori').value;
    const judul = document.getElementById('inputJudul').value.trim();
    const isi = document.getElementById('inputIsi').value.trim();
    let gambar = document.getElementById('inputGambar').value.trim();

    // Gambar default jika dikosongkan
    if(gambar === "") gambar = "https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?w=500";

    // Validasi
    if (kategori === '' || judul === '' || isi === '') {
        alert('Gagal! Kategori, Judul, dan Isi tidak boleh kosong.');
        return; 
    }

    if (idEdit === '') {
        // TAMBAH DATA
        const materiBaru = {
            id: Date.now(),
            author: namaUser,
            kategori: kategori,
            judul: judul,
            isi: isi,
            gambar: gambar
        };
        dbMateri.push(materiBaru);
        alert('Mantap! Materi baru berhasil di-upload.');
    } else {
        // EDIT DATA
        const index = dbMateri.findIndex(m => m.id == idEdit);
        if (index !== -1) {
            dbMateri[index].kategori = kategori;
            dbMateri[index].judul = judul;
            dbMateri[index].isi = isi;
            dbMateri[index].gambar = gambar;
            alert('Materi berhasil diperbarui!');
        }
    }

    simpanKeStorage();
    batalEdit();
    pindahHalaman('profil');
});

// READ
function renderBeranda() {
    const wadah = document.getElementById('containerBeranda');
    wadah.innerHTML = ''; 
    
    // KONTROL Looping
    dbMateri.forEach(materi => {
        wadah.innerHTML += buatKartuHTML(materi, false); 
    });
}

// READ
function renderProfil() {
    const wadah = document.getElementById('containerProfil');
    wadah.innerHTML = '';
    let jumlahMateriUser = 0;

    dbMateri.forEach(materi => {
        if(materi.author === namaUser) {
            wadah.innerHTML += buatKartuHTML(materi, true);
            jumlahMateriUser++;
        }
    });

    if(jumlahMateriUser === 0) {
        wadah.innerHTML = '<div class="alert alert-info text-center w-100">Kamu belum mengupload materi apapun.</div>';
    }
    document.getElementById('profilTotalMateri').innerText = jumlahMateriUser + " Materi Diupload";
}

// DELETE
function hapusMateri(id) {
    if (confirm('Yakin ingin menghapus materi ini secara permanen?')) {
        dbMateri = dbMateri.filter(m => m.id !== id);
        simpanKeStorage();
        renderProfil();
    }
}

// UPDATE
function siapkanEdit(id) {
    const materi = dbMateri.find(m => m.id === id);
    if (materi) {
        document.getElementById('inputIdMateri').value = materi.id;
        document.getElementById('inputKategori').value = materi.kategori;
        document.getElementById('inputJudul').value = materi.judul;
        document.getElementById('inputIsi').value = materi.isi;
        document.getElementById('inputGambar').value = materi.gambar;
        
        document.getElementById('formTitle').innerText = "Edit Materi";
        document.getElementById('btnSubmit').innerText = "💾 Simpan Perubahan";
        document.getElementById('btnSubmit').classList.replace('btn-primary', 'btn-success');
        document.getElementById('btnBatal').classList.remove('d-none');
        
        pindahHalaman('upload');
    }
}

// Helper Functions
function simpanKeStorage() {
    localStorage.setItem('materiApp', JSON.stringify(dbMateri));
    renderBeranda();
}

function batalEdit() {
    document.getElementById('formMateri').reset();
    document.getElementById('inputIdMateri').value = '';
    document.getElementById('formTitle').innerText = "Buat Materi Baru";
    document.getElementById('btnSubmit').innerText = "Upload Materi";
    document.getElementById('btnSubmit').classList.replace('btn-success', 'btn-primary');
    document.getElementById('btnBatal').classList.add('d-none');
}

function buatKartuHTML(materi, modeProfil) {
    let tombolAksi = `
        <div class="card-footer bg-white border-0 pb-3">
            <button onclick="bukaDetail(${materi.id})" class="btn btn-primary w-100 fw-bold">Baca Materi</button>
        </div>
    `;

    // Jika mode profil, ganti tombol Baca dengan tombol Kelola
    if(modeProfil) {
        tombolAksi = `
            <div class="card-footer bg-white border-0 d-flex justify-content-between gap-2 pb-3">
                <button onclick="bukaDetail(${materi.id})" class="btn btn-sm btn-outline-secondary w-100 fw-bold">Lihat</button>
                <button onclick="siapkanEdit(${materi.id})" class="btn btn-sm btn-outline-primary w-100 fw-bold">Edit</button>
                <button onclick="hapusMateri(${materi.id})" class="btn btn-sm btn-outline-danger w-100 fw-bold">Hapus</button>
            </div>
        `;
    }

    return `
        <div class="col-md-6 mb-4">
            <div class="card card-materi shadow-sm border-0 h-100">
                <img src="${materi.gambar}" class="card-img-top materi-img" alt="Cover Materi">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-primary">${materi.kategori}</span>
                    </div>
                    <h5 class="card-title fw-bold">${materi.judul}</h5>
                    <p class="card-text text-secondary" style="font-size: 0.9em;">
                        ${materi.isi.substring(0, 100)}...
                    </p>
                </div>
                ${tombolAksi}
            </div>
        </div>
    `;
}