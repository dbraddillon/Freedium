const checkbox = document.getElementById("openInBackground");

chrome.storage.sync.get({ openInBackground: true }, ({ openInBackground }) => {
  checkbox.checked = openInBackground;
});

checkbox.addEventListener("change", () => {
  chrome.storage.sync.set({ openInBackground: checkbox.checked });
});
