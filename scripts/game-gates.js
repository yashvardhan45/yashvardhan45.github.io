const root = document.documentElement;
const gameEntries = document.querySelectorAll(
  ".game-card, .quiz-card, [data-milestone-arena]",
);
const gateButtons = [];
let sparkFrame = 0;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
      `${(1.8 + Math.random() * 2).toFixed(2)}s`,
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

function visibleButtons() {
  return gateButtons.filter((button) => {
    const bounds = button.getBoundingClientRect();
    return (
      bounds.width > 0 &&
      bounds.height > 0 &&
      bounds.bottom > 0 &&
      bounds.top < window.innerHeight &&
      bounds.right > 0 &&
      bounds.left < window.innerWidth
    );
  });
}

const spark = document.createElement("span");
spark.className = "game-golden-spark";
spark.setAttribute("aria-hidden", "true");
document.body.append(spark);

function animateSpark(time) {
  if (root.classList.contains("games-unlocked") || reducedMotion.matches) {
    sparkFrame = 0;
    return;
  }

  const buttons = visibleButtons();
  if (buttons.length) {
    const travelDuration = 1500;
    const cyclePosition = time / travelDuration;
    const buttonIndex = Math.floor(cyclePosition) % buttons.length;
    const progress = cyclePosition - Math.floor(cyclePosition);
    const bounds = buttons[buttonIndex].getBoundingClientRect();
    const inset = 4;
    const width = Math.max(1, bounds.width - inset * 2);
    const height = Math.max(1, bounds.height - inset * 2);
    const perimeter = (width + height) * 2;
    let distance = progress * perimeter;
    let x = bounds.left + inset;
    let y = bounds.top + inset;
    let angle = 0;

    if (distance <= width) {
      x += distance;
    } else if ((distance -= width) <= height) {
      x += width;
      y += distance;
      angle = 90;
    } else if ((distance -= height) <= width) {
      x += width - distance;
      y += height;
      angle = 180;
    } else {
      distance -= width;
      y += height - distance;
      angle = 270;
    }

    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--spark-angle", `${angle}deg`);
    spark.classList.add("is-active");
  } else {
    spark.classList.remove("is-active");
  }

  sparkFrame = window.requestAnimationFrame(animateSpark);
}

function startSpark() {
  if (
    !sparkFrame &&
    !reducedMotion.matches &&
    !root.classList.contains("games-unlocked")
  ) {
    sparkFrame = window.requestAnimationFrame(animateSpark);
  }
}

function unlockEveryGame() {
  if (root.classList.contains("games-unlocked")) return;
  root.classList.remove("games-locked");
  root.classList.add("games-unlocked");
  spark.classList.remove("is-active");
  if (sparkFrame) {
    window.cancelAnimationFrame(sparkFrame);
    sparkFrame = 0;
  }
}

gateButtons.forEach((button) =>
  button.addEventListener("click", unlockEveryGame),
);
reducedMotion.addEventListener("change", (event) => {
  if (event.matches && sparkFrame) {
    window.cancelAnimationFrame(sparkFrame);
    sparkFrame = 0;
    spark.classList.remove("is-active");
  } else {
    startSpark();
  }
});

root.classList.add("games-locked");
startSpark();
