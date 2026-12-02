// SPDX-License-Identifier: GPL-3.0-only
for (const screen of document.querySelectorAll(".screen")) {
  const player = screen.querySelector("video");
  const play = screen.querySelector(".play");

  play.addEventListener("click", () => {
    player.focus({ preventScroll: true });
    player.play().catch(() => { play.hidden = true; });
  });
  player.addEventListener("play", () => { play.hidden = true; });
  player.addEventListener("ended", () => { play.hidden = false; });
  player.addEventListener("error", () => { play.hidden = true; });
  play.hidden = false;
}

const copyCitation = document.querySelector(".copy-citation");
const bibtexEntry = document.querySelector("#bibtex-entry");
const copyStatus = document.querySelector("#copy-status");

copyCitation.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(bibtexEntry.textContent);
    copyStatus.textContent = "BibTeX copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(bibtexEntry);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "BibTeX selected for copying.";
  }
});
copyCitation.hidden = false;
