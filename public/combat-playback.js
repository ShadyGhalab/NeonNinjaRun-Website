// Keep at most one deliberately started combat clip playing.
(() => {
  const clips = Array.from(document.querySelectorAll(".kira-field-card video"));
  for (const clip of clips) {
    clip.addEventListener("play", () => {
      for (const other of clips) {
        if (other !== clip && !other.paused) other.pause();
      }
    });
  }
})();
