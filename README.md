# LUNIX Hospital Suite — Portal Edukasi, Simulasi & Akses RSUD BLUD

Repositori ini berisi situs web publik **LUNIX Hospital Suite** (siap tayang langsung melalui **GitHub Pages**) yang menyatukan dua ekosistem RSUD Pemerintah BLUD: **LUNIX COST** (Akuntansi Biaya Satuan) dan **LUNIX PATHWAY** (Clinical Pathway & Kendali Mutu STARKES).

1. **LUNIX COST — Halaman Utama (`index.html`)** — Pengantar eksekutif 1-Screen-per-Section arsitektur perhitungan *unit cost* dua lapis, simulator ringkas, dan tautan langsung ke aplikasi **LUNIX COST**.
2. **LUNIX COST — Monograf & Panduan Praktik (`materi.html`)** — Panduan lengkap **Bab I–VIII**: fondasi biaya vs tarif BLUD, pusat biaya 3-Tier & Dual-View, 6 pagar audit + studi kasus Split FTE & KSO, rumus 2-lapis (*Step-Down KMK 346/2025, Double Dist., Reciprocal, RVU, TDABC*), peta 10 bagian sumber data, peta dasar hukum, panduan 7 tahap kerja & 4 peran RBAC di aplikasi, serta *checklist* kesiapan 10 dokumen interaktif, 16 glosarium, dan 6 FAQ.
3. **LUNIX PATHWAY — Halaman Utama (`clinical-pathway.html`)** — Pengantar eksekutif 1-Screen-per-Section tata kelola *Clinical Pathway* multi-profesi, alur 5 tahap, jembatan *Unit Cost* LUNIX COST, dan simulator paket vs INA-CBG/iDRG.
4. **LUNIX PATHWAY — Monograf & Panduan Praktik (`materi-cp.html`)** — Panduan lengkap **Bab I–VIII**: perbandingan PNPK–PPK–CP–SPO, standar STARKES TKRS/PMKP 7 & skoring 5 prioritas, contoh utuh matriks Hari 1–3 (*Sectio Caesarea*), kalkulasi *Expected vs Worst-Case Cost*, audit varians EPA & pseudonimisasi RM (UU PDP), 9 dasar hukum aktif, panduan 5 tahap & 5 peran RBAC, serta *checklist* kesiapan STARKES, 14 glosarium, dan 6 FAQ.
5. **Laboratorium 6 Simulasi Interaktif (`simulasi.html`)** — Ruang latihan pra-aplikasi berbasis perhitungan eksak RSUD BLUD:
   - **Lab UC 01:** Split FTE 100% & 4 Metode Overhead (Lapis 1)
   - **Lab UC 02:** Kalkulator Aset Tua (*AIC Cap-L* vs Garis Lurus SAP) & Evaluasi 3 Skema KSO
   - **Lab UC 03:** TDABC 80% Praktis, BOR Normatif & Uji Rumus Tarif Permenkes 85/2015
   - **Lab CP 04:** Matriks Skoring 5 Clinical Pathway Prioritas STARKES (Bab TKRS)
   - **Lab CP 05:** Mini-Studio Matriks CP, Kepatuhan Fornas & Margin INA-CBG / iDRG + Varians LOS
   - **Lab CP 06:** Audit Kepatuhan PMKP 7, Rekomendasi PDCA & Pseudonimisasi SHA-256 RM (UU PDP)

---

## Struktur Direktori

```text
lunix-cost/
├── .nojekyll                  # Menonaktifkan pemrosesan Jekyll di GitHub Pages
├── index.html                 # Landing Page LUNIX COST (1-Screen-per-Section)
├── materi.html                # Monograf & Panduan Praktik Unit Cost RSUD BLUD (Bab I–VIII)
├── clinical-pathway.html      # Landing Page LUNIX PATHWAY (1-Screen-per-Section)
├── materi-cp.html             # Monograf & Panduan Praktik Clinical Pathway (Bab I–VIII)
├── simulasi.html              # Laboratorium 6 Simulasi Interaktif Pra-Aplikasi
├── README.md                  # Dokumentasi repositori
└── assets/
    ├── css/
    │   └── styles.css         # Sistem desain Swiss-Editorial, komponen lab & cetak PDF
    ├── js/
    │   └── main.js            # Konfigurasi URL 2 aplikasi GAS, 6 simulator, checklist & scroll-spy
    └── img/
        ├── favicon.svg        # Emblem 'LX' LUNIX Hospital Suite
        └── nkri-outline.svg   # Peta garis kedaulatan kepulauan NKRI (95°BT–141°BT)
```

---

## Cara Menayangkan di GitHub Pages

1. *Commit* dan *push* seluruh isi folder ini ke *branch* `main` pada repositori GitHub Anda.
2. Buka repositori di GitHub → **Settings** → **Pages** → **Source:** `Deploy from a branch` → `main` `/ (root)` → **Save**.
3. Situs aktif di `https://<username-github>.github.io/lunix-cost/` (termasuk `/clinical-pathway.html`, `/materi.html`, `/materi-cp.html`, dan `/simulasi.html`).

---

## Mengubah Tautan Aplikasi Google Apps Script

Apabila di kemudian hari URL `/exec` berubah, cukup perbarui dua konstanta di bagian atas `assets/js/main.js`:

```js
var LUNIX_APP_URL = 'https://script.google.com/macros/s/AKfycbykkz1PVtHNlHadrYf-ifNGJYHnC_OAqMXD625swU4avOIQ37sZK9NsEx2a6QORsk6w/exec';
var LUNIX_CP_URL  = 'https://script.google.com/macros/s/AKfycbyalqwQ2T_TiJzVb2580nSiqaobZoy9eVL9NxR4b8aa2RdayYzZEz7V33Io-cea0Vjt3w/exec';
```

Seluruh tombol `[data-app-link]` dan `[data-cp-link]` pada kelima halaman otomatis mengarah ke URL tersebut.
