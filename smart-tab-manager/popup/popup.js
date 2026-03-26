import { categorizeTab } from "../utils/categorizer.js";

document.getElementById("analyzeBtn").addEventListener("click", () => {
    chrome.tabs.query({}, (tabs) => {

        document.getElementById("tabCount").textContent = tabs.length;

        const container = document.getElementById("tabsContainer");
        container.innerHTML = "";

        const groups = {};

        tabs.forEach(tab => {
            const category = categorizeTab(tab);

            if (!groups[category]) {
                groups[category] = [];
            }

            groups[category].push(tab);
        });

        groupTabs(groups);

        // Render
        Object.keys(groups).forEach(category => {
            const section = document.createElement("div");
            section.className = "tab-group";

            const title = document.createElement("h3");
            title.textContent = `${category} (${groups[category].length})`;

            section.appendChild(title);

            groups[category].forEach(tab => {
                const div = document.createElement("div");
                div.className = "tab";
                div.textContent = tab.title;
                section.appendChild(div);
            });

            container.appendChild(section);
        });

    });
});

function getColor(category) {
    switch (category) {
        case "Development":
            return "blue";
        case "Entertainment":
            return "red";
        case "Study":
            return "green";
        case "Social":
            return "yellow";
        case "Shopping":
            return "pink";
        default:
            return "grey";
    }
}

async function groupTabs(groups = {}) {
    if (!groups || typeof groups !== 'object') {
        console.warn('groupTabs called with invalid groups:', groups);
        return;
    }

    for (let category in groups) {
        const tabIds = groups[category].map(tab => tab.id);

        if (tabIds.length === 0) continue;

        try {
            const groupId = await chrome.tabs.group({ tabIds });

            await chrome.tabGroups.update(groupId, {
                title: category,
                color: getColor(category)
            });

        } catch (err) {
            console.error("Grouping error:", err);
        }
    }
}




