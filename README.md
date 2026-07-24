# 🚫 No YouTube Shorts — Chrome Extension (Manifest V3) 🎬

[![Chrome Extension](https://img.shields.io/badge/Manifest_V3-Chrome_Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/Ravizikrillah/yt-no-shorts)

> **Ekstensi Browser Chrome/Edge/Brave** untuk menyembunyikan dan memblokir pemutaran otomatis YouTube Shorts secara otomatis.

---

## 🌟 Fitur Utama

- 🛑 **Blokir & Sembunyikan YouTube Shorts:** Menghilangkan tab, rak (*shelf*), dan rekomendasi YouTube Shorts dari beranda serta hasil pencarian YouTube.
- 🔄 **Auto-Redirect to Standard Player:** Otomatis mengalihkan URL `/shorts/VIDEO_ID` menjadi pemutar video standar YouTube `/watch?v=VIDEO_ID`.
- ⚡ **Ringan & Cepat:** Dibangun menggunakan standar **Manifest V3** resmi Google Chrome tanpa mengganggu kecepatan *browsing*.
- 🛡️ **Privasi Aman:** Tidak ada pengumpulan data pengguna.

---

## 💻 Cara Meng-install Ekstensi di Chrome / Edge / Brave

1. **Download / Clone Repository ini:**
   ```bash
   git clone https://github.com/Ravizikrillah/yt-no-shorts.git
   ```
2. **Buka Halaman Ekstensi Browser:**
   - Di Google Chrome: Buka URL `chrome://extensions/`
   - Di Microsoft Edge: Buka URL `edge://extensions/`
   - Di Brave Browser: Buka URL `brave://extensions/`
3. **Aktifkan Mode Pengembang (Developer Mode):**
   - Geser toggle **"Developer mode" / "Mode pengembang"** di pojok kanan atas menjadi **ON / Aktif**.
4. **Load Ekstensi:**
   - Klik tombol **"Load unpacked" / "Muat yang tidak dikemas"**.
   - Pilih folder project `yt-no-shorts`.
5. **Selesai!** Ekstensi telah aktif dan YouTube Shorts akan otomatis diblokir saat Anda membuka YouTube.

---

## 🛠️ Struktur Project

- `manifest.json` — Konfigurasi standar Chrome Extension Manifest V3.
- `background.js` — Service worker latar belakang untuk navigasi dan redirect URL.
- `content.js` — DOM Script untuk menyembunyikan elemen UI YouTube Shorts di layar.
- `no_short.png` — Ikon ekstensi.

---

## 📄 Lisensi
MIT License © [Ravizikrillah](https://github.com/Ravizikrillah)
