chrome.tabs.onActivated.addListener(async (activeInfo) => {
    console.log("Tab switched:", activeInfo.tabId); // 👈 ADD THIS

    const currentTime = Date.now();

    if (activeTabId !== null && startTime !== null) {
        const timeSpent = currentTime - startTime;

        const data = await chrome.storage.local.get("tabStats");
        const stats = data.tabStats || {};

        if (!stats[activeTabId]) {
            stats[activeTabId] = {
                timeSpent: 0,
                visits: 0,
                lastAccessed: 0
            };
        }

        stats[activeTabId].timeSpent += timeSpent;

        console.log("Saving time:", activeTabId, timeSpent); // 👈 ADD

        await chrome.storage.local.set({ tabStats: stats });
    }

    activeTabId = activeInfo.tabId;
    startTime = currentTime;

    const data = await chrome.storage.local.get("tabStats");
    const stats = data.tabStats || {};

    if (!stats[activeTabId]) {
        stats[activeTabId] = {
            timeSpent: 0,
            visits: 0,
            lastAccessed: 0
        };
    }

    stats[activeTabId].visits += 1;
    stats[activeTabId].lastAccessed = currentTime;

    console.log("Visit recorded:", activeTabId); // 👈 ADD

    await chrome.storage.local.set({ tabStats: stats });
});