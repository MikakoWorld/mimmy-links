const jumpMenu = document.querySelector(".home-jump-menu");
const jumpToggle = jumpMenu.querySelector("summary");
const homesHeading = document.querySelector("#homes-title");

let menuFrame = 0;

function updateJumpMenu() {
  menuFrame = 0;
  const reachedHomes = homesHeading.getBoundingClientRect().top < window.innerHeight - 120;
  if (jumpMenu.hidden === reachedHomes) {
    jumpMenu.hidden = !reachedHomes;
    if (!reachedHomes) {
      jumpMenu.open = false;
    }
  }
}

function queueJumpMenuUpdate() {
  if (!menuFrame) {
    menuFrame = requestAnimationFrame(updateJumpMenu);
  }
}

window.addEventListener("scroll", queueJumpMenuUpdate, { passive: true });
window.addEventListener("resize", queueJumpMenuUpdate);
window.addEventListener("pageshow", updateJumpMenu);
updateJumpMenu();

jumpMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => { jumpMenu.open = false; });
});

document.addEventListener("click", (event) => {
  if (jumpMenu.open && !jumpMenu.contains(event.target)) {
    jumpMenu.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && jumpMenu.open) {
    jumpMenu.open = false;
    jumpToggle.focus();
  }
});
