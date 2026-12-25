# Hitung Ceria 1–100 🦉🔢

Permainan web interaktif untuk membantu anak belajar mengenal dan melafalkan angka **1 sampai 100** (tanpa operasi hitung) dengan pengecekan suara langsung (**Benar / Salah**) dalam **4 bahasa**:

- 🇮🇩 **Bahasa Indonesia** (`id-ID`)
- 🇬🇧 **English** (`en-US`)
- 🇸🇦 **Bahasa Arab / العربية** (`ar-SA`, mendukung RTL, angka Arab-Timur `١`–`١٠٠`, serta transliterasi)
- 🎭 **Bahasa Jawa Banyumasan / Ngapak** (*siji, loro, telu, papat, lima, ..., selawe, seket, sewidak, ..., satus*)

## ✨ Fitur
- **Cek Suara Mikrofon (`Web Speech API`)**: Anak mengucapkan angka yang muncul, lalu aplikasi otomatis memeriksa benar atau salah dan memberikan pujian/umpan balik lembut.
- **3 Mode Bermain**:
  1. **Berhitung Urut** (`1–10`, `1–20`, `1–50`, `1–100`)
  2. **Tebak Acak** (kuis 10 angka acak dengan hadiah bintang & piala)
  3. **Papan 100** (eksplorasi 1–100, ketuk untuk mendengar suara & langsung berlatih)
- **Alat Bantu Visual Montessori**: Manik-manik interaktif (1–20) serta batang puluhan & kubus satuan (21–100).
- **Efek Suara & Konfeti**: Efek marimba/fanfare menggunakan Web Audio API (tanpa dependensi audio eksternal).
- **Mode Uji Ketik**: Alternatif mengetik jawaban suara bila perangkat belum memiliki mikrofon.
- **Pengaturan Suara**: Pilih suara TTS per bahasa, atur kecepatan bicara, dan sembunyikan/tampilkan ejaan.

## 🚀 Cara Menjalankan Lokal
Pastikan Node.js terpasang, lalu jalankan:

```bash
node server.mjs
```

Buka di Google Chrome atau Microsoft Edge:
`http://127.0.0.1:4173`

## 🧪 Pengujian Otomatis
Jalankan unit test untuk memverifikasi seluruh 100 angka di 4 bahasa beserta pencocokan variasi ucapan:

```bash
node --test tests/numbers-data.test.mjs
```
