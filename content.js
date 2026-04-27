// === State management ===
let isEnabled = true;
let styleElement = null;
let observer = null;

// Load saved state
chrome.storage.sync.get("shortsBlockEnabled", (data) => {
    isEnabled = data.shortsBlockEnabled !== false; // default: true (enabled)
    init();
});

// Listen for changes from other tabs
chrome.storage.onChanged.addListener((changes) => {
    if (changes.shortsBlockEnabled) {
        isEnabled = changes.shortsBlockEnabled.newValue;
        applyState();
        updateToggleUI();
    }
});

// === CSS yang akan di-inject/remove ===
const SHORTS_CSS = `
    /* Shorts shelf lama */
    ytd-reel-shelf-renderer {
        display: none !important;
    }
    ytd-reel-video-renderer {
        display: none !important;
    }

    /* Shorts shelf baru di search results */
    grid-shelf-view-model {
        display: none !important;
    }

    /* Individual Shorts lockup items (layout baru) */
    ytm-shorts-lockup-view-model,
    ytm-shorts-lockup-view-model-v2 {
        display: none !important;
    }

    /* Shorts tab di sidebar */
    ytd-guide-entry-renderer a[title="Shorts"],
    ytd-mini-guide-entry-renderer a[title="Shorts"] {
        display: none !important;
    }

    /* Shorts lockup view model */
    ytd-shorts-lockup-view-model {
        display: none !important;
    }

    /* Shorts section di homepage (termasuk header "Shorts" dan icon-nya) */
    ytd-rich-section-renderer:has(ytd-reel-shelf-renderer),
    ytd-rich-section-renderer:has(grid-shelf-view-model),
    ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model),
    ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model-v2),
    ytd-rich-section-renderer:has([is-shorts]) {
        display: none !important;
    }
`;

// === Toggle Button UI ===
function injectToggleButton() {
    // Jangan inject kalau sudah ada
    if (document.getElementById("nys-toggle-btn")) return;

    // Cari container buttons di header YouTube (sebelah kiri profile)
    const buttonsContainer = document.querySelector("ytd-masthead #end #buttons");
    if (!buttonsContainer) return;

    // Buat toggle button
    const btn = document.createElement("button");
    btn.id = "nys-toggle-btn";
    btn.title = isEnabled ? "Shorts Blocked — Click to show" : "Shorts Visible — Click to block";
    btn.innerHTML = getToggleIcon(isEnabled);
    btn.addEventListener("click", toggleShorts);

    // Inject style untuk button
    if (!document.getElementById("nys-toggle-style")) {
        const toggleStyle = document.createElement("style");
        toggleStyle.id = "nys-toggle-style";
        toggleStyle.textContent = `
            #nys-toggle-btn {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                border: none;
                border-radius: 50%;
                background: transparent;
                cursor: pointer;
                position: relative;
                transition: background 0.2s ease;
                margin-right: 4px;
            }
            #nys-toggle-btn:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            #nys-toggle-btn svg {
                width: 24px;
                height: 24px;
                transition: opacity 0.2s ease;
            }
            #nys-toggle-btn.disabled svg {
                opacity: 0.4;
            }

            /* Tooltip */
            #nys-toggle-btn::after {
                content: attr(title);
                position: absolute;
                bottom: -32px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(28, 28, 28, 0.95);
                color: #fff;
                font-size: 12px;
                font-family: "Roboto", Arial, sans-serif;
                padding: 4px 8px;
                border-radius: 4px;
                white-space: nowrap;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.15s ease;
                z-index: 9999;
            }
            #nys-toggle-btn:hover::after {
                opacity: 1;
            }
        `;
        document.head.appendChild(toggleStyle);
    }

    // Insert sebelum button pertama (paling kiri di area buttons)
    buttonsContainer.insertBefore(btn, buttonsContainer.firstChild);
}

function getToggleIcon(enabled) {
    if (enabled) {
        // Icon: Shorts dengan tanda block (merah) — aktif memblokir
        return `
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="3" width="12" height="18" rx="2" fill="#ff4444" opacity="0.9"/>
                <line x1="8" y1="8" x2="16" y2="16" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="16" y1="8" x2="8" y2="16" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
        `;
    } else {
        // Icon: Shorts biasa (abu-abu) — tidak memblokir
        return `
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="3" width="12" height="18" rx="2" fill="#aaa" opacity="0.5"/>
                <polygon points="10,8 16,12 10,16" fill="white" opacity="0.7"/>
            </svg>
        `;
    }
}

function updateToggleUI() {
    const btn = document.getElementById("nys-toggle-btn");
    if (!btn) return;

    btn.innerHTML = getToggleIcon(isEnabled);
    btn.title = isEnabled ? "Shorts Blocked — Click to show" : "Shorts Visible — Click to block";
    btn.classList.toggle("disabled", !isEnabled);
}

function toggleShorts() {
    isEnabled = !isEnabled;
    chrome.storage.sync.set({ shortsBlockEnabled: isEnabled });
    applyState();
    updateToggleUI();
}

// === Apply/remove blocking ===
function applyState() {
    if (isEnabled) {
        enableBlocking();
    } else {
        disableBlocking();
    }
}

function enableBlocking() {
    // Inject CSS
    if (!styleElement) {
        styleElement = document.createElement("style");
        styleElement.id = "nys-shorts-css";
        styleElement.textContent = SHORTS_CSS;
        document.head.appendChild(styleElement);
    }

    // Start observer
    if (!observer) {
        observer = new MutationObserver(removeShorts);
        observer.observe(document.body, { childList: true, subtree: true });
    }

    // Run once
    removeShorts();
}

function disableBlocking() {
    // Remove CSS
    if (styleElement) {
        styleElement.remove();
        styleElement = null;
    }

    // Stop observer
    if (observer) {
        observer.disconnect();
        observer = null;
    }
}

// === DOM Removal ===
function removeShorts() {
    if (!isEnabled) return;

    // 1. Hapus section Shorts di homepage (termasuk header dan icon)
    document.querySelectorAll("ytd-rich-section-renderer").forEach(el => {
        // Cek berdasarkan child element Shorts
        const hasShortChild = el.querySelector(
            "ytd-reel-shelf-renderer, grid-shelf-view-model, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2, [is-shorts]"
        );
        // Cek berdasarkan title "Shorts" (untuk kasus child sudah di-remove tapi header masih ada)
        const titleEl = el.querySelector("#title-text, .title-text, span#title");
        const hasShortTitle = titleEl && titleEl.textContent?.trim().toLowerCase() === "shorts";

        if (hasShortChild || hasShortTitle) {
            el.remove();
        }
    });

    // 2. Hapus Shorts link di sidebar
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

    // 4. Block container Shorts
    document.querySelectorAll("ytd-reel-shelf-renderer").forEach(el => el.remove());
    document.querySelectorAll("ytd-reel-video-renderer").forEach(el => el.remove());

    // 5. Hapus Shorts shelf baru di search
    document.querySelectorAll("grid-shelf-view-model").forEach(el => el.remove());

    // 6. Hapus individual Shorts lockup items
    document.querySelectorAll("ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2").forEach(el => el.remove());

    // 7. Hapus inline Shorts items di search results
    document.querySelectorAll("ytd-video-renderer").forEach(el => {
        const overlay = el.querySelector("ytd-thumbnail-overlay-time-status-renderer");
        const overlayStyle = overlay?.getAttribute("overlay-style");
        if (overlayStyle === "SHORTS") {
            el.remove();
        }
    });

    // 8. Hapus Shorts lockup view model
    document.querySelectorAll("ytd-shorts-lockup-view-model").forEach(el => el.remove());

    // 9. Hapus section renderer yang mengandung Shorts shelf
    document.querySelectorAll("ytd-item-section-renderer").forEach(el => {
        const hasShortShelf = el.querySelector(
            "grid-shelf-view-model, ytd-reel-shelf-renderer, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2"
        );
        if (hasShortShelf) {
            el.remove();
        }
    });

    // 10. Hapus shelf renderer yang berisi Shorts
    document.querySelectorAll("ytd-shelf-renderer").forEach(el => {
        const hasShortContent = el.querySelector(
            "ytd-reel-shelf-renderer, grid-shelf-view-model, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2"
        );
        if (hasShortContent) {
            el.remove();
        }
    });

    // Pastikan toggle button ada di header
    injectToggleButton();
}

// === Init ===
function init() {
    applyState();

    // Coba inject toggle segera, kalau header belum ada, observer akan handle
    injectToggleButton();

    // Observer khusus untuk inject toggle (selalu jalan, terlepas dari state blocking)
    const headerObserver = new MutationObserver(() => {
        injectToggleButton();
    });
    headerObserver.observe(document.body, { childList: true, subtree: true });
}