# EVORA — Personal Life Dashboard

Aplikasi habit tracker + planner, mode fokus, tujuan hidup, jurnal pribadi, dan laporan mingguan/bulanan.
Berjalan **offline**, data tersimpan **di HP** (localStorage), dan bisa **dipasang seperti aplikasi** (PWA).

## Jalankan di GitHub Pages
1. Buat repository baru di GitHub (mis. `evora`).
2. Upload **semua isi folder ini** (`index.html`, `sw.js`, `manifest.webmanifest`, folder `icons`, `.nojekyll`) ke root repository.
3. Buka **Settings → Pages**. Pada *Build and deployment*, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Aplikasi aktif di `https://<username>.github.io/<nama-repo>/`.

> Harus lewat **HTTPS** (GitHub Pages sudah otomatis) agar instal, offline, dan notifikasi berfungsi.

## Pasang di HP
- **Android (Chrome):** buka link → menu ⋮ → **Instal aplikasi / Tambahkan ke layar utama**. Atau tekan **Pengaturan → Pasang aplikasi** di dalam EVORA.
- **iPhone (Safari):** buka link → tombol **Bagikan** → **Tambah ke Layar Utama**.

Setelah dibuka sekali dengan internet, EVORA bisa dipakai penuh tanpa internet.

## Pengingat harian
Buka **Pengaturan** (ikon slider di Home) → **Pengingat harian → Aktif**, pilih jam, izinkan notifikasi.
EVORA mengingatkan jika kamu belum mencatat aktivitas pada hari itu.

Keterbatasan (tanpa server): notifikasi dikirim saat aplikasi terbuka/berjalan di latar belakang. Di Android (Chrome, aplikasi terpasang) EVORA juga memakai *Periodic Background Sync* sehingga pengingat bisa muncul meski aplikasi ditutup, tetapi waktunya ditentukan Chrome dan tidak selalu tepat jam. iPhone membatasi notifikasi web (perlu iOS 16.4+ dan aplikasi sudah ditambahkan ke Layar Utama). Untuk pengingat tepat waktu 100%, diperlukan server push.

## Data & backup
Semua data ada di perangkatmu. Jika membersihkan data browser, data ikut terhapus. Gunakan **Profile → Export / Import data (JSON)** untuk backup.

## Memperbarui aplikasi
Ganti `index.html` di repository. Jika ada perubahan besar, naikkan nomor `V='evora-v1'` di `sw.js` agar cache lama dibuang. 

## Struktur
```
index.html            # seluruh aplikasi (HTML + CSS + JS)
sw.js                 # service worker: offline + pengingat
manifest.webmanifest  # metadata instal
icons/                # ikon aplikasi
.nojekyll
```
