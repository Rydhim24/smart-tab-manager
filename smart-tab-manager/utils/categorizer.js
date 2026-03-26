export function categorizeTab(tab) {
    const url = tab.url.toLowerCase();
    const title = tab.title.toLowerCase();

    // Development
    if (
        url.includes("github") ||
        url.includes("stackoverflow") ||
        url.includes("leetcode")
    ) {
        return "Development";
    }

    // Entertainment
    if (
        url.includes("youtube") ||
        url.includes("netflix") ||
        url.includes("spotify")
    ) {
        return "Entertainment";
    }

    // Social
    if (
        url.includes("instagram") ||
        url.includes("facebook") ||
        url.includes("twitter")
    ) {
        return "Social";
    }

    // Shopping
    if (
        url.includes("amazon") ||
        url.includes("flipkart")
    ) {
        return "Shopping";
    }

    // Study
    if (
        url.includes("wikipedia") ||
        url.includes("coursera") ||
        url.includes("udemy")
    ) {
        return "Study";
    }

    return "Other";
}