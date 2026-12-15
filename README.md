# LUNIX Hospital Suite — Portal Unit Cost & Clinical Pathway Rumah Sakit

Repositori ini berisi situs web publik **LUNIX Hospital Suite** (siap tayang langsung melalui **GitHub Pages**) yang mencakup dua ekosistem terintegrasi: **LUNIX COST** (Akuntansi Biaya Satuan) dan **LUNIX PATHWAY** (Clinical Pathway & Kendali Mutu STARKES).

1. **LUNIX COST — Halaman Utama (`index.html`)** — Pengantar eksekutif 1-Screen-per-Section arsitektur perhitungan *unit cost* rumah sakit dua lapis, laboratorium simulasi interaktif (*4 Metode Overhead* & sensitivitas *BOR Aktual vs Normatif*), serta akses langsung menuju aplikasi web **LUNIX COST**.
2. **LUNIX COST — Monograf & Referensi Metodologi (`materi.html`)** — Panduan teknis enam bab mencakup fondasi biaya satuan vs tarif, klasifikasi pusat biaya 3-Tier, enam pagar akuntansi akrual & audit, penurunan rumus matematis (*Step-Down KMK 346/2025, Double Distribution, Reciprocal Matrix, RVU, TDABC*), peta sumber data 10 bagian rumah sakit, serta daftar lengkap regulasi nasional dan literatur ilmiah.
3. **LUNIX PATHWAY — Halaman Utama (`clinical-pathway.html`)** — Pengantar eksekutif 1-Screen-per-Section tata kelola *Clinical Pathway* multi-profesi (*Mode Hari, Fase, & Jam*), alur penyusunan 5 tahap, integrasi jembatan *Unit Cost* dari **LUNIX COST**, arsitektur *Preload 0ms & Batched Save*, serta laboratorium simulasi interaktif biaya paket vs INA-CBG/iDRG dan varians keterlambatan LOS.
4. **LUNIX PATHWAY — Pedoman & Dasar Hukum (`materi-cp.html`)** — Monograf enam bab mencakup konsep PPK vs *Clinical Pathway* & kerangka 7A STARKES, pemilihan 5 prioritas nasional/RS, desain matriks multi-profesi PPA, integrasi kendali biaya *Unit Cost* vs klaim JKN, tata kelola audit kepatuhan & pseudonimisasi RM (UU PDP), serta 9 rujukan hukum aktif Kemenkes RI dan literatur internasional.

---

## Struktur Direktori

```text
lunix-cost/
├── .nojekyll                  # Menonaktifkan pemrosesan Jekyll di GitHub Pages
├── index.html                 # Landing Page LUNIX COST & simulator 4 metode + BOR
├── materi.html                # Monograf Unit Cost RS (Bab I–VI) + peta data & regulasi
├── clinical-pathway.html      # Landing Page LUNIX PATHWAY & simulator paket CP + LOS
├── materi-cp.html             # Pedoman Clinical Pathway & STARKES (Bab I–VI) + dasar hukum
├── README.md                  # Dokumentasi repositori
└── assets/
    ├── css/
    │   └── styles.css         # Sistem desain editorial minimalis & stylesheet cetak PDF
    ├── js/
    │   └── main.js            # Konfigurasi URL 2 aplikasi GAS, simulator, & scroll-spy TOC
    └── img/
        ├── favicon.svg        # Emblem 'LX' LUNIX Hospital Suite
        └── nkri-outline.svg   # Peta garis kedaulatan kepulauan NKRI (95°BT–141°BT)
```

---

## Cara Menayangkan di GitHub Pages

1. *Commit* dan *push* seluruh isi folder ini ke *branch* `main` pada repositori GitHub Anda.
2. Buka repositori di GitHub → **Settings** → **Pages**.
3. Pada bagian **Build and deployment**:
   - **Source:** pilih `Deploy from a branch`.
   - **Branch:** pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Dalam 1–2 menit, situs Anda aktif di:
   - `https://<username-github>.github.io/lunix-cost/` (LUNIX COST)
   - `https://<username-github>.github.io/lunix-cost/clinical-pathway.html` (LUNIX PATHWAY)

---

## Mengubah Tautan Aplikasi Google Apps Script

Apabila di kemudian hari Anda membuat *Deployment* baru (URL `/exec` berubah), cukup perbarui konstanta pada baris atas file `assets/js/main.js`:

```js
var LUNIX_APP_URL = 'https://script.google.com/macros/s/AKfycbykkz1PVtHNlHadrYf-ifNGJYHnC_OAqMXD625swU4avOIQ37sZK9NsEx2a6QORsk6w/exec';
var LUNIX_CP_URL  = 'https://script.google.com/macros/s/AKfycbyalqwQ2T_TiJzVb2580nSiqaobZoy9eVL9NxR4b8aa2RdayYzZEz7V33Io-cea0Vjt3w/exec';
```

Seluruh tombol `[data-app-link]` (LUNIX COST) dan `[data-cp-link]` (LUNIX PATHWAY) di keempat halaman akan otomatis mengarah ke URL terbaru tersebut.
