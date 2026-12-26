# Hitung Ceria 1–100 🦉🔢

Permainan web interaktif untuk membantu anak belajar mengenal dan melafalkan angka **1 sampai 100** (tanpa operasi hitung) dengan pengecekan suara langsung (**Benar / Salah**) dalam **4 bahasa**:

- 🇮🇩 **Bahasa Indonesia** (`id-ID`)
- 🇬🇧 **English** (`en-US`)
- 🇸🇦 **Bahasa Arab / العربية** (`ar-SA`, mendukung RTL, angka Arab-Timur `١`–`١٠٠`, serta transliterasi)
- 🎭 **Bahasa Jawa Banyumasan / Ngapak** (*siji, loro, telu, papat, lima, ..., selawe, seket, sewidak, ..., satus*)

🔗 **Mainkan langsung (GitHub Pages)**: https://nd1tnt1.github.io/hitung-ceria/

## ✨ Fitur
- **10 Suara AI Neural HD Bawaan** (berjalan mulus meski perangkat/Windows belum memasang paket suara lokal):
  - **Indonesia**: Ibu Gadis (AI Neural) & Kak Ardi (AI Neural)
  - **English**: Ana — Kid Voice (AI Neural), Teacher Jenny (AI Neural), & Guy (AI Neural)
  - **العربية**: Zariyah (AI Neural) & Hamed (AI Neural)
  - **Jawa Banyumasan**: Bu Rina Ngapak (AI Neural), Kang Ardi Ngapak (AI Neural), & Mbok Siti Jawa (AI Neural)
- **5 Karakter Suara Lucu**: *Natural*, *Bubu Lucu*, *Ibu Guru*, *Beruang Ramah*, dan *Robot Lucu* (Web Audio FX), plus akses ke **seluruh suara Browser/OS**.
- **Studio Rekam Suara Sendiri (`🎙️`)**: Orang tua/guru dapat merekam suara asli langsung dari browser (tersimpan di `IndexedDB`) untuk setiap angka 1–100 — cocok untuk logat Jawa Banyumasan atau suara Ayah/Ibu sendiri!
- **Cek Suara Mikrofon (`Web Speech API`)**: Anak mengucapkan angka yang muncul, lalu aplikasi memeriksa benar/salah dengan pujian lembut & konfeti.
- **3 Mode Bermain + Alat Bantu Visual Montessori**: Berhitung Urut, Tebak Acak, Papan 100, manik-manik interaktif (1–20), serta batang puluhan & kubus satuan (21–100).

## 🚀 Cara Menjalankan Lokal
```bash
node server.mjs
```
Buka di Google Chrome atau Microsoft Edge: `http://127.0.0.1:4173`

## 🧪 Pengujian Otomatis
```bash
node --test tests/numbers-data.test.mjs
```
