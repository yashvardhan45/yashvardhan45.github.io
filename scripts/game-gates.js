const root = document.documentElement;
const unlockButton = document.querySelector("#unlock-games");
const buttonLabel = unlockButton?.querySelector(".game-gate-title");
const firstArena = document.querySelector('[data-milestone-arena="forecasting"]');

function createFirefly() {
  const firefly = document.createElement("span");
  firefly.className = "game-gate-firefly";
  firefly.setAttribute("aria-hidden", "true");
  const edge = Math.floor(Math.random() * 4);
  const alongEdge = `${Math.random() * 100}%`;
  const positions = [
    { left: alongEdge, top: "0%" },
    { left: "100%", top: alongEdge },
    { left: alongEdge, top: "100%" },
    { left: "0%", top: alongEdge },
  ];
  const randomOffset = (maximum) =>
    `${Math.round((Math.random() * 2 - 1) * maximum)}px`;
  firefly.style.setProperty("--firefly-left", positions[edge].left);
  firefly.style.setProperty("--firefly-top", positions[edge].top);
  firefly.style.setProperty("--idle-x", randomOffset(28));
  firefly.style.setProperty("--idle-y", randomOffset(22));
  for (let waypoint = 1; waypoint <= 3; waypoint += 1) {
    firefly.style.setProperty(`--drift-x${waypoint}`, randomOffset(10));
    firefly.style.setProperty(`--drift-y${waypoint}`, randomOffset(10));
  }
  firefly.style.setProperty(
    "--firefly-angle",
    `${Math.round(Math.random() * 360)}deg`,
  );
  firefly.style.setProperty(
    "--firefly-size",
    `${(2.5 + Math.random() * 2.5).toFixed(1)}px`,
  );
  firefly.style.setProperty(
    "--firefly-speed",
    `${(8 + Math.random() * 10).toFixed(2)}s`,
  );
  firefly.style.setProperty(
    "--firefly-dim-speed",
    `${(2.5 + Math.random() * 3).toFixed(2)}s`,
  );
  firefly.style.setProperty(
    "--firefly-delay",
    `${(-Math.random() * 2).toFixed(2)}s`,
  );
  return firefly;
}

if (!unlockButton || !buttonLabel || !firstArena) {
  throw new Error("Game unlock button or forecasting arena is missing from the page.");
}

unlockButton.append(...Array.from({ length: 7 }, createFirefly));

function unlockEveryGame() {
  if (root.classList.contains("games-unlocked")) {
    window.location.reload();
    return;
  }

  root.classList.remove("games-locked");
  root.classList.add("games-unlocked");
  buttonLabel.textContent = "Reset score";
  unlockButton.setAttribute(
    "aria-label",
    "Reset all game scores and progress",
  );
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      firstArena.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });
  });
}

unlockButton.addEventListener("click", unlockEveryGame);

root.classList.add("games-locked");
