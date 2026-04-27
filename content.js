// === CSS Injection: sembunyikan Shorts secara paksa via stylesheet ===
// Hanya target elemen container Shorts yang spesifik, BUKAN berdasarkan teks
const style = document.createElement("style");
style.textContent = `
    /* Sembunyikan reel shelf (Shorts shelf lama di search & homepage) */
    ytd-reel-shelf-renderer {
        display: none !important;
    }

    /* Sembunyikan reel video individual */
    ytd-reel-video-renderer {
        display: none !important;
    }

    /* Sembunyikan Shorts shelf baru di search results */
    grid-shelf-view-model {
        display: none !important;
    }

    /* Sembunyikan individual Shorts lockup items (layout baru) */
    ytm-shorts-lockup-view-model,
    ytm-shorts-lockup-view-model-v2 {
        display: none !important;
    }

    /* Sembunyikan Shorts tab di sidebar */
    ytd-guide-entry-renderer a[title="Shorts"],
    ytd-mini-guide-entry-renderer a[title="Shorts"] {
        display: none !important;
    }

    /* Sembunyikan Shorts lockup view model */
    ytd-shorts-lockup-view-model {
        display: none !important;
    }
`;
document.head.appendChild(style);

// === DOM Removal: backup untuk elemen yang CSS tidak bisa tangkap ===
function removeShorts() {
    // 1. Hapus section Shorts di homepage (hanya rich-section yang KHUSUS Shorts)
    document.querySelectorAll("ytd-rich-section-renderer").forEach(el => {
        // Cek apakah section ini mengandung reel shelf (bukan sekadar teks "shorts")
        if (el.querySelector("ytd-reel-shelf-renderer, grid-shelf-view-model")) {
            el.remove();
        }
    });

    // 2. Hapus Shorts link di sidebar (hanya link navigasi, bukan video biasa)
    document.querySelectorAll("ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer").forEach(el => {
        const link = el.querySelector("a");
        if (link && link.href && link.href.includes("/shorts")) {
            el.remove();
        }
    });

    // 3. Hapus tab Shorts di top menu
    document.querySelectorAll("tp-yt-paper-tab").forEach(el => {
        const text = el.innerText?.toLowerCase() || "";
        if (text.includes("shorts")) {
            el.remove();
        }
    });

    // 4. Block container Shorts lama
    document.querySelectorAll("ytd-reel-shelf-renderer").forEach(el => el.remove());
    document.querySelectorAll("ytd-reel-video-renderer").forEach(el => el.remove());

    // 5. Hapus Shorts shelf baru di search (grid-shelf-view-model)
    document.querySelectorAll("grid-shelf-view-model").forEach(el => el.remove());

    // 6. Hapus individual Shorts lockup items (layout baru)
    document.querySelectorAll("ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2").forEach(el => el.remove());

    // 7. Hapus inline Shorts items di search results (berdasarkan overlay style, bukan teks)
    document.querySelectorAll("ytd-video-renderer").forEach(el => {
        const overlay = el.querySelector("ytd-thumbnail-overlay-time-status-renderer");
        const overlayStyle = overlay?.getAttribute("overlay-style");
        if (overlayStyle === "SHORTS") {
            el.remove();
        }
    });

    // 8. Hapus Shorts lockup view model
    document.querySelectorAll("ytd-shorts-lockup-view-model").forEach(el => el.remove());

    // 9. Hapus section renderer di search yang MENGANDUNG Shorts shelf (bukan berdasarkan teks)
    document.querySelectorAll("ytd-item-section-renderer").forEach(el => {
        const hasShortShelf = el.querySelector(
            "grid-shelf-view-model, ytd-reel-shelf-renderer, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2"
        );
        if (hasShortShelf) {
            el.remove();
        }
    });

    // 10. Hapus shelf renderer yang berisi Shorts (berdasarkan child element, bukan teks)
    document.querySelectorAll("ytd-shelf-renderer").forEach(el => {
        const hasShortContent = el.querySelector(
            "ytd-reel-shelf-renderer, grid-shelf-view-model, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2"
        );
        if (hasShortContent) {
            el.remove();
        }
    });
}

// Observer biar real-time (lebih kuat dari setInterval)
const observer = new MutationObserver(removeShorts);
observer.observe(document.body, { childList: true, subtree: true });

// Initial run
removeShorts();