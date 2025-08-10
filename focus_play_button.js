function focusPlayButton() {
  const playBtn = document.querySelector('.ytp-play-button');
  if (playBtn) {
    playBtn.focus();
  }
}

// YouTube is a single-page app, so listen for navigation changes
function onUrlChange() {
  // Wait a bit for the player to render
  setTimeout(focusPlayButton, 500);
}

// Run on first load
focusPlayButton();

// Also re-run when history changes (SPA navigation)
let lastUrl = location.href;
new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    onUrlChange();
  }
}).observe(document, {subtree: true, childList: true});

