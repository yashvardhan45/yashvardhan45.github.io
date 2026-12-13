const root = document.documentElement;
const gameEntries = document.querySelectorAll(
  ".game-card, .quiz-card, [data-milestone-arena]",
);
const gateButtons = [];

for (const entry of gameEntries) {
  const button = document.createElement("button");
  button.className = "game-gate-trigger";
  button.type = "button";
  button.setAttribute(
    "aria-label",
    "Unlock all mini-games across the portfolio",
  );
  const title = document.createElement("span");
  title.className = "game-gate-title";
  title.textContent = "Unlock all games";
  const fireflies = Array.from({ length: 7 }, () => {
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
  });
  button.append(title, ...fireflies);
  entry.prepend(button);
  gateButtons.push(button);
}

function unlockEveryGame() {
  if (root.classList.contains("games-unlocked")) return;
  root.classList.remove("games-locked");
  root.classList.add("games-unlocked");
}

gateButtons.forEach((button) =>
  button.addEventListener("click", unlockEveryGame),
);

root.classList.add("games-locked");
