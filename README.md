# OrthoSalt (v1.0): 18 bab ortopedi dalam satu aplikasi

Web app statis (PWA), tanpa server dan tanpa akun. Daftar 18 bab → daftar subbab → isi ringkasan, plus kartu hafalan (Leitner), latihan soal, simulasi berwaktu, dan pencarian di semua bab. Setelah dibuka sekali dengan internet, semua bab tersimpan di HP dan bisa dipakai offline.

Total: 497 subbab, 2871 kartu, 90 soal pilihan ganda, 54 soal isian, 25 skema gambar (di 21 subbab).

Nama aplikasi: OrthoSalt. Warna aplikasi + ikon amber/emas, dan 25 skema ilustrasi buatan sendiri.

| Bab | Judul | Hlm. | Subbab | Kartu | Soal (PG + isian) |
|---|---|---|---|---|---|
| 1 | Introduction: The Past and the Present | hlm. 1–5 | 5 | 46 | 5 + 3 |
| 2 | Normal Structure and Function of Musculoskeletal Tissues | hlm. 7–27 | 13 | 139 | 5 + 3 |
| 3 | Reactions of Musculoskeletal Tissues to Disorders and Injuries | hlm. 29–48 | 15 | 154 | 5 + 3 |
| 4 | Some Important Pairs of Clinical Terms | hlm. 51–59 | 4 | 51 | 5 + 3 |
| 5 | Diagnosis of Musculoskeletal Disorders and Injuries | hlm. 61–90 | 21 | 151 | 5 + 3 |
| 6 | General Principles and Specific Methods of Musculoskeletal Treatment | hlm. 91–115 | 22 | 172 | 5 + 3 |
| 7 | Common Normal Variations | hlm. 117–129 | 12 | 88 | 5 + 3 |
| 8 | Congenital Abnormalities | hlm. 131–180 | 33 | 139 | 5 + 3 |
| 9 | Generalized and Disseminated Disorders of Bone | hlm. 183–205 | 20 | 110 | 5 + 3 |
| 10 | Inflammatory Disorders of Bones and Joints | hlm. 207–253 | 44 | 110 | 5 + 3 |
| 11 | Degenerative Disorders of Joints and Related Tissues | hlm. 257–300 | 41 | 197 | 5 + 3 |
| 12 | Neuromuscular Disorders | hlm. 303–335 | 43 | 240 | 5 + 3 |
| 13 | Disorders of Epiphyses and Epiphyseal Growth | hlm. 339–375 | 33 | 193 | 5 + 3 |
| 14 | Neoplasms of Musculoskeletal Tissues | hlm. 379–415 | 35 | 207 | 5 + 3 |
| 15 | Fractures and Joint Injuries: General Features | hlm. 417–495 | 62 | 317 | 5 + 3 |
| 16 | Specific Fractures and Joint Injuries in Children | hlm. 499–558 | 37 | 148 | 5 + 3 |
| 17 | Specific Fractures and Joint Injuries in Adults | hlm. 561–652 | 43 | 291 | 5 + 3 |
| 18 | The Philosophy and Nature of Medical Research with One Example | hlm. 657–670 | 14 | 118 | 5 + 3 |

## Isi folder
- `index.html` — aplikasi (tampilan + daftar bab)
- `data/b01.json … b18.json` — isi per bab (dimuat saat bab dibuka, semuanya disimpan untuk offline)
- `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` — agar bisa dipasang di layar utama dan jalan offline

## Coba di komputer
`python3 -m http.server 8000` di dalam folder ini, lalu buka http://localhost:8000 (jangan buka `index.html` langsung dari folder: data bab dimuat lewat alamat web).

## Pasang di GitHub Pages (versi web)
1. Buat repo (mis. `orthosalt`), unggah semua isi folder ini ke root repo (termasuk folder `data`).
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Buka `https://<username>.github.io/orthosalt/` di Safari/Chrome HP, lalu “Tambahkan ke Layar Utama”.

Catatan versi web: folder sudah berisi `.nojekyll` dan `404.html`, dan semua alamat relatif, jadi jalan di subfolder GitHub Pages maupun hosting statis lain (Netlify, Cloudflare Pages). Halaman diberi tag `noindex` supaya tidak muncul di Google; hapus baris `<meta name="robots" ...>` di `index.html` bila ingin bisa dicari. Tampilan menyesuaikan layar HP maupun laptop.

## Setelah mengubah isi
Naikkan nama cache di `sw.js` (`orthosalt-v1` → `orthosalt-v2`) supaya HP mengambil versi baru.

## Profil publik (penting bila repo/halamannya publik)
- Tanpa gambar buku dan tanpa foto klinis. Skema bergambar (25 buah) digambar sendiri sebagai SVG, berlabel “Skema buatan sendiri”; label di dalamnya hanya istilah dan fakta dari teks bab (tanpa orang, wajah, atau foto). 
- Tidak ada kutipan Inggris panjang dari buku: yang ≥ 5 kata diparafrase ke bahasa Indonesia atau dibuang. Istilah, nama klasifikasi, eponim, dan singkatan tetap dalam bahasa aslinya.
- Teks hijau-tosca bertanda [Di luar teks] = tambahan penyusun (mnemonik dan sejenisnya), bukan isi buku.
- Bagian kosakata (vocabulary) dan galeri/daftar gambar sengaja tidak dimasukkan.
- Ini alat belajar pribadi nonkomersial dengan sumber lengkap di menu Info. Pertimbangkan konsultasi hak cipta sebelum dibagikan luas; bukan nasihat hukum.
- Edisi/penerbit/tahun buku belum tercantum. Tambahkan di menu Info: cari teks `Musculoskeletal System</i>` di `index.html` (fungsi `viewInfo`) dan sisipkan, mis. `, edisi ke-3, penerbit, tahun`.

## Catatan teknis
- Bab 1–4, 6, 7 dibangun dari PDF panduan belajar visual (ekstraksi teks, divalidasi kata-per-kata terhadap PDF). Bab 5 dan 8–18 dibangun dari sumber isi yang sama dengan PDF-nya.
- Skema: Bab 2 (pertumbuhan tulang), 3 (plate, degenerasi kartilago), 4 (varus/valgus, coxa), 10 (sequestrum/involucrum/cloaca), 11 (herniasi diskus), 12 (Seddon), 13 (osteochondrosis, SCFE, skoliosis), 14 (reaksi periosteum, Enneking), 15 (konfigurasi, displacement, penyembuhan), 16 (plate, Salter-Harris I–VI), 17 (Garden, lokasi fraktur proksimal femur), 18 (siklus riset).
- Soal 5 di Bab 4 memang hanya punya 4 opsi (sama seperti di PDF sumbernya).
- Bank soal masih kecil (5 pilihan ganda + 3 isian per bab); strukturnya siap diperbanyak.
