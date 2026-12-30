// Explainer videos: a poster you press, one playing at a time, and back to the
// poster when it ends. The browser's own controls do the rest.
const all = [...document.querySelectorAll<HTMLElement>('[data-cv]')];
for (const cv of all) {
  const video = cv.querySelector('video')!;
  const play = cv.querySelector<HTMLButtonElement>('.cv-play')!;
  const text = cv.querySelector<HTMLElement>('.cv-pill-text')!;
  play.hidden = false;
  video.tabIndex = -1;
  play.addEventListener('click', () => {
    play.hidden = true;
    video.tabIndex = 0;
    video.focus({ preventScroll: true });
    video.play().catch(() => {});
  });
  video.addEventListener('play', () => {
    for (const other of all) if (other !== cv) other.querySelector('video')!.pause();
  });
  video.addEventListener('ended', () => {
    // Leave full screen first, or the poster would sit behind the player.
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    text.textContent = 'Watch again';
    video.tabIndex = -1;
    play.hidden = false;
    video.currentTime = 0;
  });
}
