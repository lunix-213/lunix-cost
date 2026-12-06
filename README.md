# LUNIX COST — Portal & Monograf Akuntansi Biaya Satuan Rumah Sakit

Repositori ini berisi situs web publik **LUNIX COST** (siap tayang langsung melalui **GitHub Pages**) yang terdiri atas:

1. **Halaman Utama (`index.html`)** — Pengantar eksekutif arsitektur perhitungan *unit cost* rumah sakit dua lapis, laboratorium simulasi interaktif (*4 Metode Overhead* & sensitivitas *BOR Aktual vs Normatif*), serta akses langsung menuju aplikasi web **LUNIX COST**.
2. **Monograf & Referensi Metodologi (`materi.html`)** — Panduan teknis enam bab mencakup fondasi biaya satuan vs tarif, klasifikasi pusat biaya 3-Tier, enam pagar akuntansi akrual & audit, penurunan rumus matematis (*Step-Down KMK 346/2025, Double Distribution, Reciprocal Matrix, RVU, TDABC*), peta sumber data 10 bagian rumah sakit, serta daftar lengkap regulasi nasional dan literatur ilmiah.

---

## Struktur Direktori

```text
lunix-cost/
├── .nojekyll                  # Menonaktifkan pemrosesan Jekyll di GitHub Pages
├── index.html                 # Landing Page eksekutif & laboratorium simulasi interaktif
├── materi.html                # Buku panduan / monograf Unit Cost RS (Bab I–VI) + daftar sumber
├── README.md                  # Dokumentasi repositori
└── assets/
    ├── css/
    │   └── styles.css         # Sistem desain editorial minimalis & stylesheet cetak PDF
    ├── js/
    │   └── main.js            # Konfigurasi URL aplikasi, simulator matematis, & scroll-spy TOC
    └── img/
        ├── favicon.svg        # Emblem 'LX' LUNIX COST
        └── nkri-outline.svg   # Peta garis kedaulatan kepulauan NKRI (95°BT–141°BT)
```

---

## Cara Menayangkan di GitHub Pages

1. *Commit* dan *push* seluruh isi folder ini ke *branch* `main` pada repositori GitHub Anda.
2. Buka repositori di GitHub → **Settings** → **Pages**.
3. Pada bagian **Build and deployment**:
   - **Source:** pilih `Deploy from a branch`.
   - **Branch:** pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Dalam 1–2 menit, situs Anda aktif di `https://<username-github>.github.io/lunix-cost/`.

---

## Mengubah Tautan Aplikasi Google Apps Script

Apabila di kemudian hari Anda membuat *Deployment* baru (URL `/exec` berubah), cukup perbarui konstanta `LUNIX_APP_URL` pada baris atas file `assets/js/main.js`:

```js
var LUNIX_APP_URL = 'https://script.google.com/macros/s/AKfycbykkz1PVtHNlHadrYf-ifNGJYHnC_OAqMXD625swU4avOIQ37sZK9NsEx2a6QORsk6w/exec';
```

Seluruh tombol **Masuk ke Aplikasi / Buka LUNIX COST** di `index.html` dan `materi.html` akan otomatis mengarah ke URL tersebut.
