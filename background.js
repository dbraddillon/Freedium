const DEFAULT_SETTINGS = { openInBackground: true };
const FREEDIUM_PREFIX = "https://freedium-mirror.cfd/";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "open-in-freedium",
    title: "Open in Freedium",
    contexts: ["page", "link"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "open-in-freedium") return;

  // Clicked on a link: send the link's target, not the page you're on.
  if (info.linkUrl) {
    chrome.storage.sync.get(DEFAULT_SETTINGS, ({ openInBackground }) => {
      chrome.tabs.create({
        url: FREEDIUM_PREFIX + info.linkUrl,
        active: !openInBackground,
        index: tab.index + 1
      });
    });
    return;
  }

  // Clicked on empty page space: you're already reading this page and hit
  // a paywall, so swap it for the Freedium version in place.
  if (info.pageUrl) {
    chrome.tabs.update(tab.id, { url: FREEDIUM_PREFIX + info.pageUrl });
  }
});
