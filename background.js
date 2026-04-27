chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    if (
        details.url.includes("/shorts") ||
        details.url.includes("feed/shorts")
    ) {
        // Cek apakah blocking aktif
        chrome.storage.sync.get("shortsBlockEnabled", (data) => {
            const isEnabled = data.shortsBlockEnabled !== false; // default: true
            if (isEnabled) {
                chrome.tabs.update(details.tabId, {
                    url: "https://www.youtube.com/"
                });
            }
        });
    }
});