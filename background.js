chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    // Match URL pattern: youtube.com/shorts/VIDEO_ID
    const shortsMatch = details.url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);

    if (shortsMatch) {
        const videoId = shortsMatch[1];

        // Cek apakah blocking aktif
        chrome.storage.sync.get("shortsBlockEnabled", (data) => {
            const isEnabled = data.shortsBlockEnabled !== false; // default: true
            if (isEnabled) {
                // Redirect ke format video biasa (/watch?v=ID)
                chrome.tabs.update(details.tabId, {
                    url: `https://www.youtube.com/watch?v=${videoId}`
                });
            }
        });
    }
});