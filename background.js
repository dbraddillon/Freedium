chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "open-in-freedium",
    title: "Open in Freedium",
    contexts: ["link"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "open-in-freedium") {
    chrome.tabs.create({ url: `https://freedium-mirror.cfd/${info.linkUrl}` });
  }
});
