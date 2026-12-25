
## Anggota Kelompok

| **No.** | **Nama Lengkap** | **NIM** | 
| 1 | Salma Al Farizi | 25670047 | 
| 2 | Mukhammad Bagas Sidqi | 25670042 | 

# RuangKelas · Sistem E-Learning

Aplikasi web e-learning terpadu berbasis antarmuka *client-side* untuk membantu pengelolaan data akademik (Mahasiswa, Dosen, Mata Kuliah, Kelas, KRS, Materi, dan Tugas), pemantauan laporan akademik, serta pendaftaran akun Mahasiswa dan Dosen secara terpusat dan responsif.

## Deskripsi Singkat Website

**RuangKelas** dirancang menggunakan **HTML5**, **CSS3 (`style.css`)**, **JavaScript (`app.js`)**, dan framework **Bootstrap v5.3.3** (`bootstrap.min.css` dan `bootstrap.bundle.min.js`). Seluruh data saat ini dikelola secara *in-memory* di sisi klien sehingga langsung berjalan di browser tanpa memerlukan instalasi server database.

Website ini terdiri dari lima bagian utama dalam satu halaman (*single-page layout*):

1. **Beranda (`#beranda`)**: Hero interaktif dengan *carousel* slide otomatis dan manual.

2. **Data (`#data`)**: Pemilih 2 kategori data utama dan 5 kategori data pendukung lengkap dengan tabel dinamis, pencarian, dan CRUD.

3. **Pendaftaran (`#pendaftaran`)**: Pilihan peran cepat untuk Mahasiswa dan Dosen.

4. **Laporan (`#laporan`)**: Rekapan data Mahasiswa (status KRS & pengumpulan tugas) dan Dosen (mata kuliah yang diampu).

5. **Formulir (`#formulir`)**: Formulir pendaftaran dengan validasi *client-side* dan sinkronisasi kolom otomatis berdasarkan peran.

## Pembagian Tugas

| Anggota | NIM | Tanggung Jawab | 
| ----- | ----- | ----- | 
| **Salma Al Farizi** | 25670047 | Perancangan struktur `index.html`, integrasi layout & komponen **Bootstrap v5.3.3** (navbar, *carousel* beranda, *modal*, dan *toast*), serta penyesuaian tema visual, warna, dan responsivitas pada `css/style.css`. | 
| **Mukhammad Bagas Sidqi** | 25670042 | Pengembangan logika aplikasi di `js/app.js`, mencakup struktur data *in-memory*, *rendering* kartu/tabel/laporan, fitur pencarian data, CRUD berbasis *modal* pada tabel pendukung, sinkronisasi peran form, dan validasi input. | 

*(Pembagian tugas di atas dapat disesuaikan kembali dengan kontribusi masing-masing anggota saat pengerjaan proyek.)*

## Daftar Fitur

* **Beranda Interaktif (*Carousel*)**: Menampilkan 3 slide informasi (Data, Pendaftaran, Laporan) dengan perpindahan otomatis (interval 5 detik), indikator titik, dan tombol *prev/next*.

* **Manajemen 7 Kategori Data Akademik**:

  * 2 data utama: **Data Mahasiswa** dan **Data Dosen** (terkunci dari CRUD langsung).

  * 5 data pendukung: **Mata Kuliah**, **Kelas / Rombel**, **KRS / Peserta**, **Materi**, dan **Tugas & Ujian**.

* **Pencarian Data (*Filter Modal*)**: Menyaring baris pada tabel aktif secara *case-insensitive*, menampilkan jumlah hasil pada badge, dan melakukan *reset* otomatis saat berpindah kategori data.

* **CRUD Dinamis via Modal**: Tambah, edit, dan hapus baris data (satuan atau seluruh baris) pada 5 tabel pendukung.

* **Notifikasi Toast**: Umpan balik status singkat di pojok kanan bawah setiap kali aksi berhasil atau validasi gagal.

* **Laporan Akademik Terpadu**: Tabel rekapan **KRS & Pengumpulan Tugas Mahasiswa** serta **Dosen Pengampu Mata Kuliah** yang otomatis ikut terbarui saat pendaftaran baru dikirim.

* **Formulir Pendaftaran & Validasi Cerdas**:

  * Seluruh kolom wajib diisi (`required`) termasuk persetujuan S&K.

  * **No. Telp** otomatis memfilter dan hanya menerima input angka.

  * **Email** divalidasi agar wajib mengandung karakter `@`.

  * Kolom **Pendidikan Terakhir** otomatis muncul dan menjadi wajib diisi khusus ketika peran **Dosen** dipilih.

## Struktur File Proyek

```
ProyekDesainWeb_25670047,25670042/
├── index.html                  # Kerangka utama halaman web & formulir
├── css/
│   └── style.css               # Tema warna khusus, layout hero, & efek transisi
├── js/
│   └── app.js                  # Data in-memory, render tabel, CRUD, & validasi form
├── vendor/
│   ├── bootstrap.min.css       # Bootstrap v5.3.3 CSS
│   └── bootstrap.bundle.min.js # Bootstrap v5.3.3 JS (termasuk Popper)
├── assets/
│   ├── logo.svg                # Logo RuangKelas
│   ├── kampusku.jpg            # Latar belakang hero
│   ├── mahasiswa.webp          # Ilustrasi Mahasiswa
│   └── dosen.png               # Ilustrasi Dosen
└── README.md                   # Dokumentasi proyek

```

## Langkah Menjalankan Website

### Cara 1: Membuka Langsung di Browser

1. Pastikan seluruh file proyek (`index.html`, folder `css/`, `js/`, `vendor/`, dan `assets/`) berada dalam satu folder utama dengan struktur di atas.

2. Buka folder proyek di File Explorer / Finder.

3. Klik dua kali file **`index.html`** atau klik kanan → **Open with** → pilih browser modern (Google Chrome, Microsoft Edge, atau Mozilla Firefox).