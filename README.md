# 🚫 No YouTube Shorts — Chrome Extension (Manifest V3) 🎬

[![Chrome Extension](https://img.shields.io/badge/Manifest_V3-Chrome_Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/Ravizikrillah/yt-no-shorts)

> **Chrome/Edge/Brave Browser Extension** designed to automatically hide YouTube Shorts recommendations and redirect Shorts playback to the standard YouTube video player.

---

## 🌟 Key Features

- 🛑 **Block & Hide YouTube Shorts:** Removes Shorts tabs, shelves, and recommendations from the YouTube homepage and search results.
- 🔄 **Auto-Redirect to Standard Player:** Automatically redirects `/shorts/VIDEO_ID` URLs to the standard YouTube video player `/watch?v=VIDEO_ID`.
- ⚡ **Lightweight & Fast:** Built using Google Chrome's official **Manifest V3** standard without affecting browsing speed.
- 🛡️ **Privacy Focused:** Zero user tracking or data collection.

---

## 💻 How to Install in Chrome / Edge / Brave

1. **Clone or Download this Repository:**
   ```bash
   git clone https://github.com/Ravizikrillah/yt-no-shorts.git
   ```
2. **Open Extensions Page:**
   - Google Chrome: Go to `chrome://extensions/`
   - Microsoft Edge: Go to `edge://extensions/`
   - Brave Browser: Go to `brave://extensions/`
3. **Enable Developer Mode:**
   - Toggle **"Developer mode"** in the top right corner to **ON**.
4. **Load Extension:**
   - Click **"Load unpacked"**.
   - Select the `yt-no-shorts` project directory.
5. **Done!** The extension is active and YouTube Shorts will be automatically hidden and redirected.

---

## 🛠️ Project Structure

- `manifest.json` — Chrome Extension Manifest V3 configuration.
- `background.js` — Background Service Worker handling web navigation and URL redirection.
- `content.js` — DOM Script for removing YouTube Shorts UI elements.
- `no_short.png` — Extension icon.

---

## 📄 License
MIT License © [Ravizikrillah](https://github.com/Ravizikrillah)
