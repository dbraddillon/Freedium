const DEFAULT_SETTINGS = { openInBackground: true };

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "open-in-freedium",
    title: "Open in Freedium",
    contexts: ["link"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "open-in-freedium") return;

  chrome.storage.sync.get(DEFAULT_SETTINGS, ({ openInBackground }) => {
    chrome.tabs.create({
      url: `https://freedium-mirror.cfd/${info.linkUrl}`,
      active: !openInBackground,
      index: tab.index + 1
    });
  });
});
