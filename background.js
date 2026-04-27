chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    if (
        details.url.includes("/shorts") ||
        details.url.includes("feed/shorts")
    ) {
        chrome.tabs.update(details.tabId, {
            url: "https://www.youtube.com/"
        });
    }
});